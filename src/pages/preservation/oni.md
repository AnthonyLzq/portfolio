---
title: "Oni (PC/Windows, 2001)"
pubDate: '2026-12-14T19:50:00Z'
description: "Bungie West's 2001 action game running again on a handheld through the Anniversary Edition mod: .NET 3.5 on Windows 11, AEInstaller2 quirks, the fixed 640x480 render buffer and a Steam Input layout."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["Bungie engine","2001"]
---
# Oni (PC/Windows, 2001) — working configuration

**Engine:** Bungie in-house "Oni" engine (OpenGL 1.2, 32-bit) · **Tested on:** ROG Ally X, Windows 11 26H1 (build 26300), 1920x1080 @ 120 Hz · **Playable: yes, via the Anniversary Edition mod** (owner-verified in English and Spanish)

Oni is Bungie West's third-person action game (protagonist Konoko, 14 levels, melee-focused combat plus gunplay), released in January 2001 for Windows and Mac OS, with a PS2 port by Rockstar Canada. It was Bungie West's only title; the IP went to Take-Two after Microsoft acquired Bungie in 2000. The cyberpunk setting draws on Ghost in the Shell and Akira. The Mac ports were done by The Omni Group (Cocoa) and Feral Interactive (x86).

## Source used

Two ISO version ZIPs from the same MyAbandonware page ([oni-c5c](https://www.myabandonware.com/game/oni-c5c)), both verified 2026-12-13:

**Verified primary source:** `Oni_Win_EN_ISO-Version.zip` (the English preservation/guide anchor) — 435,731,410 bytes, SHA-256 `ba5af263d2bd7eafa7bd07685cd85fd0d2fa7397ebcf17f8227fb1498034875a` → `Oni (USA).iso` (437,792,768 bytes, NTSC-U English, v1.0, Bungie's custom installer `ONISETUP.exe` + `ONISETUP.002`).

The Spanish keeper installed on the Ally X for playing: `Oni_Win_EN-ES-IT_ISO-Version.zip` — 648,115,035 bytes, SHA-256 `5a9eb03c371f7c10ac80ee71efff6dbd91faa575d5066cc53c582b89d47ae0e0` → `Oni (Scandinavia) (En,Es,It) (Rerelease).iso` (655,083,520 bytes; Tarantula Studios re-release v1.00.000, classic InstallShield 5 with a Spanish/English/Italian language dialog; the Spanish localization is packed in `Spanish.rtp`).

The same page also hosts the Anniversary Edition mod (21 MB) and a 712 KB extra file. Preserved in [`oni-pc-preservation`](https://github.com/AnthonyLzq/oni-pc-preservation) and mirrored on [Archive.org](https://archive.org/details/oni-pc-preservation-pack).

## Install (ROG Ally X)

- Mount the English ISO (`E:` in this guide) and run `ONISETUP.exe` by double-clicking in the interactive desktop session. A scheduled task cannot launch the freshly staged installer exe: it fails with `0x80070024` (sharing violation).
- Install dir: `C:\Games\Oni\`. The installer writes `HKCU\Software\Bungie\Oni` and an `uninstal.log` for the later uninstall.
- Verify the English install: `Oni.exe` v1.0 is 1,527,808 bytes; about 0.6 GB total (`GameDataFolder` with 15 `.dat` + 15 `.raw`, intro/outro `.bik`, 14 IGMD script dirs; `binkw32.dll` 286,208 bytes).
- Spanish keeper: mount the Spanish ISO (`F:`) and run `OniSetup.exe` (InstallShield 5, language dialog: Spanish/English/Italian). Choose Typical install with destination `C:\Games\Oni\` (it reuses the English install dir). The installed `Oni.exe` is 1,523,712 bytes (GameDataFolder: 33 files), `HKCU\Software\Bungie\Oni` is written and `Uninst.isu` is left for the uninstall.
- Neither disc ships a `setup.iss`, so there is no silent install: both installers are click-through in the interactive session.
- Pending at the time of writing: the Steam wiring and the final config listing (`configs/oni/`).

## Modern-Windows fixes

Vanilla Oni does not run on modern Windows (verified on PCGamingWiki):

- `Oni.exe` crashes or refuses to start → use the community Anniversary Edition mod (AE) or the OniX rebuild. Here the vanilla game crashes a few seconds after launch on Windows 11 26H1 on both the English and the Spanish installs (Windows Error Reporting exception `0xc0000005`, faulting module unknown) — expected.
- Input turns choppy on displays above 60 Hz (the Ally X is 120 Hz) → the AE fix or the Hz patch.
- Config/save files live beside the exe (`persist.dat`, `key_config.txt`); the engine is OpenGL 1.2 and the exe is 32-bit (the LAA flag may help).

## Anniversary Edition (AE)

The AE mod is the community modern-Windows fix. Upstream: ModDB `mods/anniversary-edition` (ModDepot node 79) — link it upstream, never bundle the exe in a preservation item.

- Installer: `Oni_Mod_Win_EN_Anniversary-Edition-Mod.exe`, 21,511,628 bytes, SHA-256 `f5a377751b4f4b8505672ff15ff22c72dc190836916db7c2e8eb91fa2bb35ae9` (Inno Setup bootstrap).
- Silent install works over SSH: `/VERYSILENT /DIR=C:\Games\Oni`. The post-install Java updater hangs the setup: kill `javaw` and Inno exits.

### .NET Framework 3.5

AEInstaller2 applies packages with OniSplit, which is .NET → .NET Framework 3.5 is required. Windows 11 26H1 ships it with the payload removed:

- DISM from a non-interactive SSH session fails (CBS `0x80070005`; same failure via scheduled task, with `wuauserv` running).
- The `dotnetfx35.exe` offline package exits 1603 (no installer log).
- What worked: enable .NET 3.5 from the Windows Features UI in the interactive session, then complete with DISM over SSH (`NetFx3` enabled, no reboot pending).

### AEInstaller2

Two manual fixes before the AE installer GUI runs:

1. Delete/regenerate the corrupt `AEInstaller\PacManCache.xml`.
2. Copy `OniSplit.exe` from `AE\common\Tools` into `AE\Tools` (the installer checks `<EditionBasePath>\Tools\Onisplit.exe`).

The bundled JRE 6 needs an IPv4 stack: start it with `-Djava.net.preferIPv4Stack=true`. In the GUI, dismiss the update dialog, accept "Initialize edition core now?" (`Initialization.log`: 58 s) and apply the core package (`Installation.log`: 9 s; the English test's Vanilla + Widescreen apply took 17 s).

### What the AE ships

The Windows AE release is an Inno bootstrap from `mods/anniversary-edition` upstream. The Oni game app package ships its own `Oni.exe` (the runnable); the Daodan DLL package only ships bink replacements (`binkw32.dll` 1,624,631 bytes + `realbink.dll` 286,208 bytes), not a `daodan.dll`.

Launch the game with `C:\Games\Oni\AE\Oni.exe` (or `run_wind.bat` for windowed). Owner-verified: the AE applies over the Spanish keeper install and the game runs in Spanish.

## Resolution (known limitation)

Oni renders a fixed internal buffer (~640x480) no matter the selected display mode. The Options menu lists 640x480/1280x720/1600x900/1920x1080 (enumerated from display modes), but selecting one only changes the display mode, not the render size. Only 640x480 gives 1:1 fullscreen.

Tested without effect (2026-12-14): the AE exe, the OniX depot rebuild, the FPS Daodan fork, the documented AR hex patch and `-noswitch` (windowed: the Oni window is 1920x1080 but the engine draws its small buffer in a corner).

Practical recommendation: play at 640x480; a desktop helper bat restores the display to 1920x1080@120 afterwards. The Ally panel offers only 16:9 modes (640x480, 1280x720, 1600x900, 1920x1080).

## Steam

> **External controller (PS3):** layouts are saved per controller, so select this one for the PS3 pad as well. Setup and button names: [Playing with a PS3 controller](/preservation/external-controller-ps3/).

- Non-Steam shortcut: target `C:\Games\Oni\AE\Oni.exe`, no launch options.

**Assumption (owner-approved):** the Steam Input setup is identical for both language versions. It is an informed guess, not verified steps. (source: [oni - xbox rog ally x_0.vdf](/steam-layouts/oni%20-%20xbox%20rog%20ally%20x_0.vdf)).

## Problems and fixes

| Problem | Cause | Fix |
|---|---|---|
| Game crashes a few seconds after launch on Windows 11 | vanilla `Oni.exe` is not modern-Windows compatible | Anniversary Edition mod (or OniX rebuild) |
| Input choppy on the 120 Hz display | game is tied to the display rate above 60 Hz | AE fix or the Hz patch |
| Image stays low-res in any display mode | the engine renders a fixed ~640x480 internal buffer | play at 640x480 (1:1) and restore 1920x1080@120 with a desktop helper bat |
| Installer never starts from a scheduled task | `0x80070024` sharing violation on a freshly staged exe | run `ONISETUP.exe` / `OniSetup.exe` by double-click in the interactive session |
| .NET 3.5 enable fails over SSH | payload removed on Win11 26H1; DISM cannot run in a non-interactive session | enable from the Windows Features UI interactively, then finish with DISM over SSH |
| AE setup hangs after install | invisible Java updater waits forever | kill `javaw`; the setup exits |
| AEInstaller2 update check hangs | bundled JRE 6 prefers IPv6 | start it with `-Djava.net.preferIPv4Stack=true`; dismiss the update dialog |
| AEInstaller2 will not run | corrupt `PacManCache.xml`; `OniSplit.exe` missing from `AE\Tools` | delete/regenerate the cache; copy `OniSplit.exe` from `AE\common\Tools` |

## Manual

Both discs ship the game manual (the English v1.0 disc is Bungie's custom installer; the Spanish disc is the Tarantula re-release).

## Status

Spanish keeper installed at `C:\Games\Oni\` with the AE applied; owner-verified running in Spanish (`C:\Games\Oni\AE\Oni.exe`). Steam shortcut points at the AE exe with no launch options. Steam grid art and the Input layout are wired. Public layer live: this portfolio card, the Archive.org item (oni-pc-preservation-pack, md5-verified) and the GitHub mirror oni-pc-preservation.
