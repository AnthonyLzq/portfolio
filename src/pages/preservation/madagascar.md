---
title: "Madagascar (PC/Windows, 2005)"
pubDate: '2026-12-20T13:30:00Z'
description: "Madagascar (2005) playable again on a handheld: install assembled from the CD media, DSOAL r699 audio fix, display settings and a Steam Input layout."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["RenderWare","2005"]
---
# Madagascar (PC/Windows, 2005) — working configuration

**Engine:** RenderWare (Toys for Bob / Beenox Shift) · **Tested on:** ROG Ally X, Windows 11 26H2, 1920x1080 @ 120 Hz (desktop at 150% scaling) · **Playable: yes** (owner-confirmed, launched from Steam with the Steam Input layout)

Madagascar is the 2005 third-person action-platformer adaptation of the DreamWorks film, developed by Toys for Bob with the Windows port by Beenox Shift and published by Activision. It follows the four zoo animals (Alex, Marty, Gloria, Melman) and the penguins through the film's story. The PC release ships on one CD with an InstallShield/SafeDisc installer and a separate Game Launcher (`Launcher.exe`) for display, mouse and control settings.

## Source used

**Verified primary source:** the Spanish CD release from MyAbandonware ([`madagascar-lo8`](https://www.myabandonware.com/game/madagascar-lo8)) — `Madagascar_Win_ES_CD.zip`, 655,114,286 bytes, SHA-256 `d4316dca0ab31e1df1f5f18d2518c16a4f47f79d203b720a435a33f17e9846d2` → `MADGSCR_1.mdf` (671,164,368 bytes) + `MADGSCR_1.mds` (Alcohol image with `SECDRV.SYS` SafeDisc and `Madagascar.msi`).

The working exe comes from the Spanish repack on Internet Archive, item `madagascar-the-game-pc-2005-espanol-castellano`: `Madagascar - The Game - PC (2005) - (Español Castellano).zip`, 393,184,670 bytes, SHA-256 `c3ebd7bf746539b821662107402bfca89d3771b21f3466e34661465e91dedcfa`. It holds the repacker's launcher `Madagascar by Krimsty.exe` (5,013,504 bytes, SHA-256 `cb8b7d9fdf6dd29389945db70abfea4352489e6751a6641bb989df39f1ce2a2c`; the game's `Launcher.exe` v1.0.0.1, Beenox, renamed) and an already-installed `Game\` tree. That `Game\` tree is a rip (missing `BGM\01..06.krn`, downsampled `Images\SP`) and was not used; only its `Game.exe` was.

Preserved in [`madagascar-pc-preservation`](https://github.com/AnthonyLzq/madagascar-pc-preservation) and mirrored on [Archive.org](https://archive.org/details/madagascar-pc-preservation-pack).

## Install

The official installer never completed on this machine: `msiexec /i Madagascar.msi /qn` and `Setup.exe /s` both hang in the InstallShield action `OnCheckSilentInstall` (ISScript 10 installs fine, exit 0; the wizard in the interactive session fails with error 1628 / `ISMsiServerStartup`). `msiexec /a` (administrative install) produces only a skeleton, and `lessmsi` extraction of the MSI payload yields 101/118 files (733 MB) — media only, no exe/dll.

Working install, assembled by hand at `C:\Games\Madagascar\Game\` (92 files, 737.9 MB):

| File set | Source | Identity |
|---|---|---|
| 88 media files (`Data\`, `Images\`, `Levels\`, `Streams\`, `BGM\`) | CD MSI payload extracted with `lessmsi` | CD `Madagascar.msi` |
| `Game.exe` | repack (NoCD exe) | 2,342,912 bytes, SHA-256 `a67175ae9c020b2b953b3008afbfe081621e8703d69c700f60c5dd20682d4515` (VirusTotal 0/71) |
| `binkw32.dll` | CD `Setup\Data\Game\binkw32.dll` | 338,944 bytes, SHA-256 `c6c06e2d21f2179f0b7fbe829a4b17a7b371440d2c679253ec86b64d421185bd` |
| `dsound.dll` + `dsoal-aldrv.dll` | DSOAL r699 (see Audio) | 520,192 + 1,843,712 bytes |

The CD's own `Game.exe` (`Setup\Data\Game\Game.exe`, 4,019,967 bytes, SafeDisc-wrapped) is not used.

`Game.exe` runs directly. The original launcher (`Launcher.exe`, renamed `Madagascar by Krimsty.exe` in the repack) is only the settings front-end (Jugar / Controles / Ajustes / Salir); it writes its settings to `HKCU\Software\Activision\Madagascar\Settings` (`Display` and `Options` subkeys).

## Audio — DSOAL r699

DirectSound on Windows 11: with DSOAL 1.31a the game crashes at startup (`0xC0000005` in `DSOUND.dll` 5.3.1.904 at offset `0xf357`). DSOAL r699 fixes it (kcat/dsoal, release `latest-master` → `DSOAL_r699.zip`, master `7ce0fbd`, 2026-11-23): `dsound.dll` (520,192 bytes, SHA-256 `1169c9ae048492ea2801769d9c3fb477c40d9c37f463aa821b66eef4a95fae12`) + `dsoal-aldrv.dll` (1,843,712 bytes, SHA-256 `ee52c1c3953c2f594372074e6cbcb2239a7ad3145b24eabb4d4a5be318fd972d`) in the game folder. No Windows XP compatibility layer is needed. With `DSOAL_LOGLEVEL`/`DSOAL_LOGFILE` set, `dsoal.log` confirms DirectSound + EAX2 initialisation.

## Display and settings

Settings live in the registry under `HKCU\Software\Activision\Madagascar\Settings\Display`:

| Value | Working | Meaning |
|---|---|---|
| `Resolution` | `800x600` (REG_SZ) | the game's only built-in resolution (4:3, stretched to the display) |
| `FSAA` | 0 | full-screen antialiasing |
| `DetailedShadows` | 1 | detailed shadows |
| `DistanceClipping` | 0 | distance clipping (fog) toggle |
| `Distance` | 50 | clipping distance |
| `MouseLook` | 0 | "Vista con ratón": 1 = mouse controls the camera, 0 = numpad camera keys |
| `InvMouse` | 0 | invert Y (only changeable when MouseLook = 1) |
| `Sensitivity` | 30 | mouse sensitivity |

The launcher's Salir saves the whole block; it shows `800x600` but writes `640x480` into `Resolution` (observed) — set `Resolution` back to `800x600` if that happens.

## Controls

Default bindings (launcher Controles page; the default binding table inside `Game.exe` stores the same DirectInput scan codes):

| Action | Primary | Secondary |
|---|---|---|
| Move | W / S / A / D | Arrow keys |
| Jump | Space | — |
| Action | Right mouse click | T |
| Fire | Left mouse click | F |
| Alternate attack | C | G |
| Show UI | Left Shift | — |
| Camera up / down | **Numpad 8** / **Numpad 2** | Page Up / Page Down |
| Camera left / right | **Numpad 4** / **Numpad 6** | — |
| Reset camera | X | — |
| Pause | Esc | — |
| Screenshot | F11 | — |

The launcher labels the numpad keys as "Teclado 8/2/4/6": they are the numeric keypad (`DIK_NUMPAD8/2/4/6` in the game's binding table), not the top-row numbers. "Vista con ratón" (MouseLook) switches the camera to the mouse; with MouseLook = 0 the numpad camera keys drive the camera. The PC version supports a gamepad through DirectInput (remappable in the launcher Controles page), but the Ally's XInput pad is not a DirectInput device — Steam Input bridges it.

## Steam

> **External controller (PS3):** layouts are saved per controller, so select this one for the PS3 pad as well. Setup and button names: [Playing with a PS3 controller](/preservation/external-controller-ps3/).

- Non-Steam shortcut: **"Madagascar (2005)"**, appid `2385569207` (= `crc32('"C:\Games\Madagascar\Game\Game.exe"' + 'Madagascar (2005)') | 0x80000000`, stored signed as `-1909398089`), target `"C:\Games\Madagascar\Game\Game.exe"`, start dir `C:\Games\Madagascar\Game\`, Steam Overlay disabled (`AllowOverlay` 0, `OverlayAppEnable` 0), Steam Input forced on (`UseSteamControllerConfig` 2).
- Steam Input layout: **"Madagascar (2005) - Xbox Rog Ally X"**, published by the owner as workshop **3859884877** — `steam://controllerconfig/2385569207/3859884877`. File: [madagascar - xbox rog ally x_0.vdf](/steam-layouts/madagascar%20-%20xbox%20rog%20ally%20x_0.vdf) (Steam's export, verbatim); live copy `Steam Controller Configs\183995317\config\madagascar (2005)\b05-1b4c-af78bb5.vdf`.

| Ally control | Key / action |
| --- | --- |
| Left stick | WASD (move) |
| D-pad | Arrow keys |
| A | Space (jump) |
| B | T (action) |
| X | F (fire / attack) |
| Y | G (alternate attack) |
| LT | Right mouse click (action) |
| RT | Left mouse click (fire) |
| LB | Left Shift (show UI) |
| RB | X (reset camera) |
| Right stick | Numpad camera keys — inverted axes: up `KEYPAD_2`, down `KEYPAD_8`, left `KEYPAD_6`, right `KEYPAD_4` |
| R3 (right stick click) | X (reset camera) |
| View | F11 (screenshot) |
| Menu | Esc (pause) |

![Steam Input layout for Madagascar](/layouts/madagascar.png)

The layout must be used with **"Vista con ratón" OFF** (`Display\MouseLook` = 0): with MouseLook on the game ignores the camera keys. Steam Input's right-stick-as-mouse moves the menu cursor but does not drive the game's DirectInput camera, so the keyboard camera path is the working one.

## Grid art

Built from the owner's art (masters in `configs/madagascar/steam-input/covers/`): portrait 600x900 (`2385569207p.png`), hero 1920x620 (`2385569207_hero.png`), logo 256x256 (`2385569207_logo.png`), a 460x215 header cropped from the hero (`2385569207.png`) and a 64x64 icon cropped from the portrait (`2385569207_icon.png`). Installed in `Steam\userdata\183995317\config\grid\`.

## Problems and fixes

| Problem | Cause | Fix |
| --- | --- | --- |
| Installer hangs / error 1628 | InstallShield `OnCheckSilentInstall` and the broken ISScript/ISMsiServerStartup stack on this machine | assemble the install by hand: MSI media (`lessmsi`) + repack `Game.exe` + CD `binkw32.dll` |
| Crash `0xC0000005` in `DSOUND.dll` 5.3.1.904 at launch | DSOAL 1.31a bug on Windows 11 | replace with DSOAL r699 (`dsound.dll` + `dsoal-aldrv.dll`) |
| Game window invisible when started by a scheduled task | session 0 / hidden `nCmdShow` | launch from the interactive session (Steam) |
| Controller buttons do nothing | the game reads DirectInput; the Ally pad is XInput | launch from Steam with the Steam Input layout |
| Right stick as mouse moves the menu cursor but not the camera | the camera reads DirectInput mouse movement; Steam's virtual mouse does not drive it | use the numpad camera keys (`MouseLook` = 0) |
| Camera keys 8/2/4/6 do nothing | the defaults are the numeric keypad (numpad 8/2/4/6), not the top row; and MouseLook = 1 disables them | map `KEYPAD_8/2/4/6` (Steam Input names) and set `Display\MouseLook` = 0 |
| Launcher saves `Resolution` 640x480 while showing 800x600 | launcher quirk | set `Display\Resolution` = `800x600` |

## Manual

The CD carries the Spanish readme (`Docs\Readme\ESP\Readme.htm`), the license and the support HTML pages; there is no PDF manual. The launcher's Controles page lists every binding.

## Preservation links

- Archive item: <https://archive.org/details/madagascar-pc-preservation-pack> (live 2026-12-20 — original Spanish CD ISO ZIP + Spanish repack ZIP, this guide, Steam Input config/VDF/grid/covers, MANIFEST.md, CHECKSUMS.txt; every file verified md5 server == local).
- Portfolio card: <https://www.anthonylzq.dev/preservation/madagascar/>.
- Public mirror: <https://github.com/AnthonyLzq/madagascar-pc-preservation> (this guide, VDF, grid art, covers, configs README, CHECKSUMS, LICENSE).
- Feature doc: `odd/tasks/madagascar-pc-preservation.md`.
- Configs: `configs/madagascar/steam-input/` (VDF export, covers, grid, README).

## Status

Installed at `C:\Games\Madagascar\Game\` (92 files, 737.9 MB) and playable on the Ally X (owner-confirmed: "Funciona joya"). Steam shortcut, grid art and the published Steam Input layout (workshop 3859884877) are wired. Public preservation layer live: Archive.org item [madagascar-pc-preservation-pack](https://archive.org/details/madagascar-pc-preservation-pack), GitHub repo [madagascar-pc-preservation](https://github.com/AnthonyLzq/madagascar-pc-preservation), portfolio card [madagascar](https://www.anthonylzq.dev/preservation/madagascar/).
