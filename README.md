<div align="center">

# Classic DK & DK Jr in Donkey Kong Country

**The 1981 arcade Kongs take over Donkey Kong Country.**

<img src="readme/gameplay.gif" width="512" alt="Gameplay: Classic DK swings into the intro, then runs, rolls and jumps through Jungle Hijinxs with DK Jr.">

### [▶ Patch your ROM in the browser](https://gameytheelder.github.io/dkc-classic-dk-patcher/)

<sub>Drop #1 from GameyTheElder · Free fan patch · No ROM included</sub>

</div>

---

## What changes

Donkey Kong becomes the original arcade **Donkey Kong**, and Diddy becomes **Donkey Kong Jr.** Every place the Kongs appear is redrawn:

- **In levels:** both Kongs, in every animation
- **World map and HUD:** the map Kongs and the lives head
- **Extra lives:** the extra-life balloons
- **Full screens:** the title, mode menu, file select and game over
- **Intro:** DK swings in on his vine, just like the original

<table>
  <tr>
    <td align="center"><img src="readme/title.png" width="256" alt="Title screen"><br><sub>Title</sub></td>
    <td align="center"><img src="readme/intro.png" width="256" alt="Intro: Classic DK hanging from his vine above Cranky and the boombox"><br><sub>Intro</sub></td>
    <td align="center"><img src="readme/map.png" width="256" alt="World map"><br><sub>World map</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="readme/modemenu.png" width="256" alt="Mode menu"><br><sub>Mode menu</sub></td>
    <td align="center"><img src="readme/fileselect.png" width="256" alt="File select"><br><sub>File select</sub></td>
  </tr>
</table>

## How to play

**Easiest:** open the [browser patcher](https://gameytheelder.github.io/dkc-classic-dk-patcher/) and drop in your own Donkey Kong Country (USA) ROM. It works out your version, removes a copier header if there is one, and patches on your computer. Your ROM is never uploaded.

**Or** apply a `.bps` patch yourself with Floating IPS, beat or ROM Patcher JS:

| Your ROM | CRC32 before | Patch | CRC32 after |
|---|---|---|---|
| Donkey Kong Country (USA) v1.0 | `C946DCA0` | [`DKC_ClassicDK_DKJr.bps`](DKC_ClassicDK_DKJr.bps) | `4A326E41` |
| Donkey Kong Country (USA) Rev 1 | `3EAA5697` | [`DKC_ClassicDK_DKJr_Rev1.bps`](DKC_ClassicDK_DKJr_Rev1.bps) | `FE46D8BE` |
| Donkey Kong Country (USA) Rev 2 | `762AF827` | [`DKC_ClassicDK_DKJr_Rev2.bps`](DKC_ClassicDK_DKJr_Rev2.bps) | `F77570C2` |

Saves carry over between the three USA versions. European and Japanese ROMs are not supported. Plays in any SNES emulator or on a flash cart.

## Credits

- **Classic DK and DK Jr sprites:** [Michael Ropple (spacepig22)](https://www.spriters-resource.com/custom_edited/donkeykongcustoms/asset/106007/)
- **Title screen, mode menu, world map rock face and file-select head:** adapted from stills of spacepig22's original [After Effects video](https://www.youtube.com/watch?v=X0w2lrn0a4Q)
- **ROM addresses and formats:** [Yoshifanatic1's DKC1 disassembly](https://github.com/Yoshifanatic1/Donkey-Kong-Country-1-Disassembly)
- **Patch:** GameyTheElder

<sub>Donkey Kong Country, Donkey Kong and Donkey Kong Jr. are trademarks of Nintendo. Donkey Kong Country is © Nintendo / Rare. This is a free, unofficial fan patch, not affiliated with or endorsed by Nintendo or Rare. The patches contain no data from the original game: they hold only new graphics and changes, and work only with a ROM you supply yourself. No ROMs are provided or linked.</sub>
