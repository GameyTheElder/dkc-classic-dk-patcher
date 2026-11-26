import { patchRom, crc32, hex } from "./bps.js";

// CRC32 of the unpatched, headerless ROM -> the patch built for that revision
const PATCHES = {
  C946DCA0: { file: "DKC_ClassicDK_DKJr.bps", name: "USA v1.0" },
  "3EAA5697": { file: "DKC_ClassicDK_DKJr_Rev1.bps", name: "USA Rev 1" },
  "762AF827": { file: "DKC_ClassicDK_DKJr_Rev2.bps", name: "USA Rev 2" },
};
const OUT_NAME = "Donkey Kong Country - Classic DK and DK Jr.sfc";
const $ = (id) => document.getElementById(id);
const crt = $("crt"), start = $("start");
const cache = {};
let output = null;

function screen(say, hint, mode) {
  $("say").textContent = say; $("hint").textContent = hint;
  $("say").classList.toggle("blink", mode === "idle" || mode === "ready");
  crt.dataset.mode = mode;
}

function loadPatch(file) {
  cache[file] ??= fetch(file).then((r) => {
    if (!r.ok) throw new Error("Couldn't load the patch. Reload the page and try again.");
    return r.arrayBuffer();
  }).then((b) => new Uint8Array(b));
  return cache[file];
}

async function patch(file) {
  output = null; start.disabled = true; start.classList.remove("lit");
  $("ver").textContent = "----"; $("crc").textContent = "--------";
  screen("Reading ROM…", file.name, "busy");
  try {
    const rom = new Uint8Array(await file.arrayBuffer());
    const crc = hex(crc32(rom.length % 1024 === 512 ? rom.subarray(512) : rom));
    $("crc").textContent = crc;
    const p = PATCHES[crc];
    if (!p) {
      $("ver").textContent = "????";
      screen("Wrong ROM", `CRC32 ${crc} isn't Donkey Kong Country (USA) v1.0, Rev 1 or Rev 2. Try another dump.`, "error");
      return;
    }
    $("ver").textContent = p.name;
    screen("Patching…", `Donkey Kong Country (${p.name})`, "busy");
    const { output: out, headered } = patchRom(rom, await loadPatch(p.file));
    output = out;
    screen("Ready!", `Press Start to save your patched ROM${headered ? " (copier header removed)" : ""}`, "ready");
    start.disabled = false; start.classList.add("lit");
  } catch (e) {
    screen("Error", e.message || String(e), "error");
  }
}

start.addEventListener("click", () => {
  if (!output) return;
  const url = URL.createObjectURL(new Blob([output], { type: "application/octet-stream" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: OUT_NAME });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  $("hint").textContent = `Saved as ${OUT_NAME}`;
});

$("rom").addEventListener("change", (e) => e.target.files[0] && patch(e.target.files[0]));
for (const t of ["dragenter", "dragover"]) {
  window.addEventListener(t, (e) => { e.preventDefault(); crt.classList.add("over"); });
}
window.addEventListener("dragleave", (e) => { if (!e.relatedTarget) crt.classList.remove("over"); });
window.addEventListener("drop", (e) => {
  e.preventDefault(); crt.classList.remove("over");
  if (e.dataTransfer.files[0]) patch(e.dataTransfer.files[0]);
});
