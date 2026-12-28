---
title: "BIONICLE: The Legend of Mata Nui (PC/Windows, 2001)"
pubDate: '2026-12-15T21:00:00Z'
description: "The cancelled 2001 LEGO action game, playable through the community-patched LOMN-Beta build: silent Wise install, 7-Zip SFX path decoding, dgVoodoo window fixes, borderless fullscreen and a Steam Input layout."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["Saffire engine","2001"]
---
# BIONICLE: The Legend of Mata Nui (PC/Windows, 2001) — working configuration

**Engine:** Saffire custom engine (DirectX 8, 32-bit) · **Tested on:** ROG Ally X, Windows 11 · **Playable: yes, via the community-patched LOMN-Beta build** (launch proven in the owner's session; owner play test pending)

BIONICLE: The Legend of Mata Nui is a third-person action game developed by Saffire and published by LEGO Interactive, planned for PC (Fall 2001) and GameCube (Spring 2002). It covers the 2001 Mata Nui story: the six Toa Mata gather Kanohi masks, fight infected Rahi and face Makuta. LEGO cancelled it on 10 October 2001, citing "chip compatibility and timing" among the issues; the announcement went to BIONICLE.com on 10 December 2001. It was never sold.

The only way to play it is the fan preservation of leaked prototype builds:

- v0.006 (compiled 2001-07-21) was streamed and leaked on 2018-02-10. It is buggier but has significantly more story and level content.
- The final build (compiled 2001-10-23) was obtained by Liam Robertson (Game History Secrets) and published by the BioMedia Project on 2018-05-12. It is closer to completion but less complete in content than the alpha.

## Source used

The BioMedia Project page at Mask of Destiny ([legend-of-mata-nui](https://www.maskofdestiny.com/biomediaproject/games/legend-of-mata-nui)), verified via the Orca browser on 2026-12-14. It also hosts a Launcher Installer, the patched/REBUILT versions, packaging art, cinematics, soundtrack and concept art.

**Verified primary source (Final Build):** `LEGO_Bionicle_PC_10_23_01.zip` — 609,044,950 bytes, SHA-256 `ae4d2bc07327d8bdbacfd8486bc1e513d63ff3bc80f7555f7700db5fe86da897`, md5 `0dac682e8061f8f0f2e0c28a0449e4a0` (md5 identical to the independently archived copy in archive.org item [lego-bionicle-pc-10-23-01](https://archive.org/details/lego-bionicle-pc-10-23-01)) → `LEGO_Bionicle_PC_10_23_01/setup.exe` (591,476,210 bytes, Wise Installation Wizard) + DirectX 8 installers + autoplay/autorun.

**Verified secondary source (Alpha 0.006):** `LEGO_Bionicle_PC_A0_006.zip` — 650,256,860 bytes, SHA-256 `6da4e88f5f77e2c3a1ed4e6f669f135f2d994bce7f7b7074c1eb0542504cdd85`, md5 `c63eafd64c57c4099c82e5fe9b0035f4` (matches archive.org item [lego-bionicle-pc-a-0-006_202207](https://archive.org/details/lego-bionicle-pc-a-0-006_202207)) → `LEGO_Bionicle_PC_A0_006/setup.exe` (656,300,128 bytes).

Alternate images of the same final build (not downloaded here): `LEGO_Bionicle_PC_10_23_01_ISO.zip` 609,043,385 bytes (md5 `54996c4764567aeef6a8ebd4cbcf9732`) and `LEGO_Bionicle_PC_10_23_01_CUE.zip` 695,400,146 bytes (BIN+CUE).

Preserved in [`bionicle-lomn-pc-preservation`](https://github.com/AnthonyLzq/bionicle-lomn-pc-preservation) and mirrored on [Archive.org](https://archive.org/details/bionicle-lomn-pc-preservation-pack).

## Install (ROG Ally X)

The Ally X at `steva@xbox-rog-ally-x.local` (mDNS; the IPv4 lease changes, the old 192.168.18.76 did not answer) runs Windows 11, Spanish locale, remote shell cmd.exe.

Vanilla install (preservation copy, kept untouched):

- Extracted the installer ZIP to a staging folder and ran `setup.exe /S` over SSH. The 2001 Wise Installation Wizard honours `/S` silently, even in the non-interactive session.
- It installed to `C:\Program Files (x86)\LEGO Media\LEGO Bionicle`: 520 files, 874,080,541 bytes (`LEGO Bionicle.exe` 6,180,412 bytes, `data\` tree, `ijl15.dll`, `binkw32.dll`, `D3dx8cw.dll`, `Bionicle.ini`, `UNWISE.EXE` uninstaller, `INSTALL.LOG`).
- The vanilla exe is not playable as-is: the final build needs a NoCD (the community note on MyAbandonware: "final build cant be played without a nocd") and the 2001 DirectX 8 renderer.

Playable keeper (community-patched):

- `LOMN-Beta` v1.5 from [TheLegendOfMataNui/LOMN-Beta](https://github.com/TheLegendOfMataNui/LOMN-Beta/releases/) — `SetupBeta.exe`, 556,648,059 bytes, SHA-256 `ba95e710d01b042998335d70b24c8891094cfbed94eac3a5703f793f484d4356`. It is a 7-Zip SFX whose entries carry base64-encoded UTF-16LE names; extracted locally and decoded to `C:\Users\steva\Games\LOMN-Beta`: 550 files, 1,102,325,971 bytes (551 files / 1,102,326,096 bytes after the first run writes `ReleaseInform.log`). It ships the patched `LEGOBionicle.exe`, dgVoodoo2 wrappers (`D3D8.dll`, `D3DImm.dll`, `DDraw.dll`, `dgVoodoo.conf`), `ijl15_native.dll`, `binkw32.dll` and hook mods under `mods\` (`BetterBink.dll`, `BetterSaver.dll`, `FramerateLimiter.dll`, `OSIProject.DebugServer.dll`, `PStCFix.dll`).
- The v1.5 patch notes list Windows 10/11 support, HD upscaling and widescreen support, collision/AI/crash fixes and more ([PatchNotes.txt](https://github.com/TheLegendOfMataNui/LOMN-Beta/releases/)).
- Saves are redirected to `C:\Users\steva\AppData\Roaming\LOMN-Beta\data`.

Launch proof (2026-12-14): started from the owner's interactive session 3 (scheduled task `/IT`), the game process stayed alive and enumerated a visible window `title='Bionicle' class='Bionicle Class'` (rect -8,-8,1288,704). The owner's play test is still pending.

An alternative fan continuation exists: LOMN REBUILT v1.1 ([releases](https://github.com/TheLegendOfMataNui/LOMN-REBUILT/releases/), `SetupRebuilt.exe` 1,351,151,817 bytes) adds original levels, mechanics and restorations. The Launcher ([releases](https://github.com/TheLegendOfMataNui/Launcher/releases/)) can install any version.

Installed 2026-12-15 at `C:\Users\steva\Games\LOMN-Rebuilt` (607 files, 2,408,998,993 bytes; separate folder so the LOMN-Beta keeper is untouched). Its release notes include "Recoded and remade inventory menu; fixed softlock", the known pause/inventory softlock of the Beta build (open issues: "Sometimes entering the help/inventory menu will result in a softlock", "Inventory crashes game"). The SFX carries the same base64/UTF-16LE entry names as the Beta installer; extract with 7z and decode each path component. The same window fix was applied to it: `Windowed=0`, dgVoodoo `AppControlledScreenMode=true` + `CenterAppWindow=true`, and a `HIGHDPIAWARE` layer on its exe (verified borderless 1920x1080, client 1920x1080, no caption).

## Build from source (to generate the .exe yourself)

Executables are never distributed (archive.org flags `.exe`/`.iso`), so the game binary is built from the source repo:

1. Clone the repo for the version you want: `git clone https://github.com/TheLegendOfMataNui/LOMN-REBUILT` (or `LOMN-Beta`).
2. Install Python 3 and put it on `PATH` (needed by the blockfile packager and the FMV downloader; the Microsoft Store stub on the Ally does not count).
3. Open a command prompt in the repo root and run `make` (on Windows, `make.bat` uses the bundled `tools\make\make.exe`).
4. The build lands in `build\`: run `build\LEGOBionicle.exe`. The first build takes a long time and downloads the FMV movies.

Useful targets: `make run` (build + launch), `make clean`, `make rebuild`, `make release` (only files changed vs the vanilla snapshot, into `packaged\patch\`), `make COMPRESSION=compressed` (smaller blockfiles, slower). Deleting or renaming a file inside a blockfile is not detected by `make`: delete the corresponding `.blk` in `build\data\` or run `make clean`.

Script development: `script\*.lss` sources are compiled by `tools\lssc\lssc.exe` into `build\data\Base.osi`, so menu/UI changes (for example adding mouse support to the pause menu) are script-level edits plus a rebuild.

## Credits

- **The Legend of Mata Nui REBUILT / LOMN-Beta / Launcher** by the TheLegendOfMataNui
  project - thanks for keeping this cancelled game playable, for the recoded inventory
  menu and for the build system that lets anyone regenerate the executable:
  <https://github.com/TheLegendOfMataNui/LOMN-REBUILT> ·
  <https://github.com/TheLegendOfMataNui/LOMN-Beta> ·
  <https://github.com/TheLegendOfMataNui/Launcher>
- **BioMedia Project / Mask of Destiny** for preserving and releasing the prototype builds:
  <https://www.maskofdestiny.com/biomediaproject/games/legend-of-mata-nui>
- **dgVoodoo2** by Dege for the DirectX 8 wrappers: <http://dege.freeweb.hu/>

## Language

The game exists only in English (no Spanish localization was ever produced). The owner rule "Spanish primary" cannot apply here; the English build is the only one.

## Configuration

`configs/bionicle-lomn/Bionicle.ini` is the shipped default (`[GraphicsOptions]` 640x480, windowed, 32-bit; `[Misc]` volumes; a `[Cheat]` section). The Beta build scales through dgVoodoo2, so the window can be larger than the ini resolution; adjust inside the game's own options or in the ini.

Window on the Ally X (solved 2026-12-14/15): the game creates a desktop-sized bordered window that overlaps the taskbar and ignores `MoveWindow`/maximize once it owns it. Working configuration in `configs/bionicle-lomn/dgVoodoo.conf`: `AppControlledScreenMode=true` + `CenterAppWindow=true` (window = dgVoodoo backbuffer 1152x864 + borders = 1178x924, centered in the 1920x1044 work area), with a `HIGHDPIAWARE` compatibility layer on `LEGOBionicle.exe` so it runs in real pixels.

Fullscreen (the intended way to play, 2026-12-15): set `Windowed=0` in `Bionicle.ini` → borderless fullscreen window 0,0,1920x1080 with client 1920x1080 and no caption (verified on the Ally X). Launching the Steam shortcut from the Steam UI works; `steam://rungameid/2410718737` and `steam -applaunch 2410718737` do NOT start it from a scheduled-task context.

## Problems and fixes

| Problem | Cause | Fix |
|---|---|---|
| Final build cannot be played without a NoCD | the original exe checks for the CD | use the community-patched LOMN-Beta build (or the Launcher/REBUILT) |
| Renderer fails on modern Windows | 2001 DirectX 8 | dgVoodoo2 wrappers (bundled in LOMN-Beta; upstream Dege's site) |
| 7-Zip SFX extracts entries as base64 text | the archive stores UTF-16LE names base64-encoded | decode every path component after extraction |
| Ally X unreachable | DHCP lease changed | use `xbox-rog-ally-x.local` (mDNS) instead of the old IPv4 |
| Touching the screen hangs the game (it recovers to the main window; WER `AppHangTransient`, no exception) | touch/pointer input hitting the old DirectX 8 window path (dump `hang-20261214-231221.dmp`: inputhost.dll in one thread's stack, D3D8.dll + user32 in the window thread) | avoid touch input; use the controller with a Steam Input keyboard-mouse layout |
| Pause menu: the mouse cursor disappears and clicks do nothing | by design: `script/classes/pausescreen.lss` handles only keyboard (`button` 38 = up, 40 = down, 13 = enter, 251 = pause key) and highlights the selection in yellow; it has no mouse handling | use d-pad (arrow keys) to move and Y (Enter) to select; a mouse-driven menu would be a source-level patch (LOMN-REBUILT repo) |
| No keyboard or mouse on the handheld | the game is keyboard-mouse only (2001) | Steam Input layout (Keyboard WASD + Mouse template) or a controller-to-keyboard mapper |

The final Steam Input layout is published here: [configset_bionicle_lomn_xbox_rog_ally_x.vdf](/steam-layouts/configset_bionicle_lomn_xbox_rog_ally_x.vdf).

![Steam Input layout for BIONICLE: The Legend of Mata Nui](/layouts/bionicle-lomn.png)

## Steam

> **External controller (PS3):** layouts are saved per controller, so select this one for the PS3 pad as well. Setup and button names: [Playing with a PS3 controller](/preservation/external-controller-ps3/).

Done 2026-12-15: the REBUILT shortcut is the active one in Steam (appid `3069983467`; the old
LOMN-Beta shortcut was removed by the owner). Play test: runs well (owner-confirmed). Steam
Input layout v2 published (workshop `3856646231`) and grid art installed
(`config\grid\3069983467*.png`, copies in `configs/bionicle-lomn/steam-input/grid/`).

Steam Input layout (2026-12-15): there is no game-specific community layout - public
requests for a controller mapping for this game have no working answer - so the owner's
layout is based on Valve's "Keyboard (WASD) and Mouse" template (published as workshop
`3856646231`):

1. Launch the game from the Steam UI.
2. Xbox button (Steam overlay) -> Controller Settings -> Browse Configs -> Templates ->
   "Keyboard (WASD) and Mouse" -> Apply.

Left stick becomes WASD, right stick the mouse, RT the left click, LT the right click, and
the rest of the keyboard sits on the buttons. The pause menu is keyboard-only by design
(arrows + Enter = d-pad + Y), so the cursor disappearing there is expected.

### Default keys and recommended mapping

No official manual exists (the game was cancelled before one was printed). The default
controls are documented by a LOMN-Beta v1.4 player in the description of
[The Legend of Mata Nui Beta (v1.4) | Part 1](https://www.youtube.com/watch?v=D9oY5mOGILU):

| Action | Key |
| --- | --- |
| Move | WASD or arrow keys |
| Aim reticle | Mouse |
| Shoot / melee / dig | Left mouse button |
| Jump | Right mouse button |
| Change mask | TAB and Q, or scroll wheel |
| Activate / deactivate mask | SHIFT |
| Use glyph | Left CTRL |

The engine also has a second preset ("Keyboard + Numpad") in its options. Applied Steam
Input mapping on the Ally X (VDF in `configs/bionicle-lomn/steam-input/`):

| Ally control | Key |
| --- | --- |
| Left stick | WASD |
| Right stick | Mouse (low sensitivity) |
| RT | Left click (shoot / melee / dig) |
| LT | Right click (jump) |
| A | Q (change mask) |
| X | TAB (change mask) |
| B | Left CTRL (use glyph) |
| Y | Enter (confirm) |
| Left stick click | SHIFT (activate / deactivate mask) |
| LB / RB | Scroll wheel down / up (change mask) |
| D-pad | Arrow keys |
| View | Esc |
| Menu | TAB |
