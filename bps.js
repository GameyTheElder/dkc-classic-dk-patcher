// BPS patching for the browser (also imported by the Node test). No dependencies, no network.

const TABLE = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

export function crc32(buf, start = 0, end = buf.length) {
  let c = 0xFFFFFFFF;
  for (let i = start; i < end; i++) c = TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

export const hex = (n) => n.toString(16).toUpperCase().padStart(8, "0");

export class PatchError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

function reader(patch) {
  let i = 0;
  return {
    get pos() { return i; },
    byte() { return patch[i++]; },
    num() {
      let v = 0, s = 1;
      for (;;) {
        const x = patch[i++];
        v += (x & 0x7F) * s;
        if (x & 0x80) return v;
        s *= 128; v += s;
      }
    },
    skip(n) { i += n; },
  };
}

const u32 = (b, at) => (b[at] | b[at + 1] << 8 | b[at + 2] << 16 | b[at + 3] << 24) >>> 0;

export function bpsInfo(patch) {
  if (String.fromCharCode(...patch.subarray(0, 4)) !== "BPS1") throw new PatchError("patch", "Not a BPS patch.");
  const r = reader(patch); r.skip(4);
  const sourceSize = r.num(), targetSize = r.num();
  const n = patch.length;
  return { sourceSize, targetSize, sourceCrc: u32(patch, n - 12), targetCrc: u32(patch, n - 8), patchCrc: u32(patch, n - 4) };
}

export function applyBps(source, patch) {
  const info = bpsInfo(patch);
  if (crc32(patch, 0, patch.length - 4) !== info.patchCrc) throw new PatchError("patch", "The patch file is damaged.");
  if (source.length !== info.sourceSize || crc32(source) !== info.sourceCrc) {
    throw new PatchError("rom", `Wrong ROM: CRC32 ${hex(crc32(source))}, expected ${hex(info.sourceCrc)}.`);
  }
  const target = new Uint8Array(info.targetSize);
  const r = reader(patch); r.skip(4); r.num(); r.num(); r.skip(r.num());
  let out = 0, srel = 0, trel = 0;
  const end = patch.length - 12;
  while (r.pos < end) {
    const a = r.num(), mode = a & 3, len = Math.floor(a / 4) + 1;
    if (out + len > target.length) throw new PatchError("patch", "The patch file is damaged.");
    if (mode === 0) {
      target.set(source.subarray(out, out + len), out); out += len;
    } else if (mode === 1) {
      target.set(patch.subarray(r.pos, r.pos + len), out); r.skip(len); out += len;
    } else {
      const d = r.num(), rel = (d & 1 ? -1 : 1) * Math.floor(d / 2);
      if (mode === 2) {
        srel += rel;
        target.set(source.subarray(srel, srel + len), out); srel += len; out += len;
      } else {
        trel += rel;
        for (let k = 0; k < len; k++) target[out++] = target[trel++];
      }
    }
  }
  if (out !== target.length || crc32(target) !== info.targetCrc) throw new PatchError("patch", "Patching failed: the result does not match.");
  return target;
}

// A dump may carry a 512-byte copier header (.smc). Strip it, then patch.
export function patchRom(rom, patch) {
  const headered = rom.length % 1024 === 512;
  const source = headered ? rom.subarray(512) : rom;
  return { output: applyBps(source, patch), headered };
}
