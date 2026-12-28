---
title: "Crazy Taxi (PC/Windows, 2002)"
pubDate: '2026-12-20T16:00:00Z'
description: "Crazy Taxi (PC 2002 port) playable on a handheld: InstallShield install, mounted ISO for the disc check, Windows XP compatibility and a Steam Input layout."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["Sega NAOMI","2002"]
---
# Crazy Taxi (PC/Windows, 2002) — working configuration

**Engine:** Sega NAOMI arcade original (1999), Windows port by Strangelite (2002) · **Tested on:** ROG Ally X, Windows 11 26H2, 1920x1080 @ 120 Hz (desktop at 150% scaling) · **Playable: yes** (owner-confirmed, launched from Steam with the Steam Input layout)

Crazy Taxi is Sega's 1999 arcade driving game (Hitmaker), ported to the Dreamcast in 2000 and to PS2/GameCube in 2001; the Windows port by Strangelite was published by Activision Value (North America) and Empire Interactive (Europe) on June 28, 2002. The PC release carries the Dreamcast version's Arcade and Original maps plus the Crazy Box minigames, and it is the first game of the Crazy Taxi series. It lacks the licensed Offspring/Bad Religion soundtrack of the console versions (PCGamingWiki notes a community music restoration).

## Source used

**Verified primary source:** MyAbandonware [`crazy-taxi-cko`](https://www.myabandonware.com/game/crazy-taxi-cko) — `Crazy-Taxi_Win_EN-FR-DE-ES-IT_ISO-Version-Rerelease.zip`, 203,178,954 bytes, SHA-256 `6c65595f30a69ac4b581d280aecb1ec668124097e8371a86bc569367253489cf` → `Crazy Taxi (Italy) (En,Fr,De,Es,It) (Rerelease).iso` (211,243,008 bytes, SHA-256 `4091c374a20e8202bc334fb49f8513abacae825fcf11f6752afa226a1a89bac6`).

The ISO is the multi-language European re-release: InstallShield 6 installer (`Setup.exe`, `data1.cab`/`data1.hdr`, `data2.cab`, `Setup.ini` with `EnableLangDlg=Y` for EN/FR/DE/IT/ES), per-language manuals (`CT_PC_MG_{UK,SP,FR,GE,IT}.pdf`), `Readme.txt`, the language `CTCONFIG.exe` tools and the game payload (`Program Executable Files\Crazy_Taxi_PC.exe`, 1,650,688 bytes; `Data\`, `Sound\`, language DLLs).

The same MyAbandonware page also hosts an English-only "Game file" ISO version (104 MB), the Nestlé promo version (121 MB) and the arcade ROM (63 MB, `crzytaxi`, "does not run in MAME yet") — none of them used.

Preserved in [`crazy-taxi-pc-preservation`](https://github.com/AnthonyLzq/crazy-taxi-pc-preservation) and mirrored on [Archive.org](https://archive.org/details/crazy-taxi-pc-preservation-pack).

## Install (ROG Ally X)

1. Mount the ISO (the collection's disc-mount task keeps it at `F:`; see Disc requirement) and run `F:\Setup.exe` in the interactive desktop session.
2. InstallShield 6 wizard: language dialog (Español selected), license agreement, destination folder `C:\Games\Crazy Taxi`, then Next → copy → Finish. The installer is interactive (no silent switch used). It asks for the CD key printed on the MyAbandonware page: `LX4A-CRNW-CWYX-BGQ8-DDXE-WHPS`.
3. Result: `C:\Games\Crazy Taxi\` — 915 files, 152.2 MB:
   - `Crazy_Taxi_PC.exe` (1,650,688 bytes, SHA-256 `dbbc81f0cc3fc26fe73d3284ca54840c23da8b5be3c9458d5ffe144cd4c8efde`)
   - `CTConfig.EXE` (Spanish configuration tool, 372,736 bytes, SHA-256 `c918fbf720425194a02117aa5d8ca6556eaeff200045038a0b122f44576a9b2e`)
   - `Taxi.cfg` (152 bytes, binary settings), `ZBiasConfig.txt`, data/sound files, `lang\*.dll`
   - Start Menu shortcuts under `Sega\Crazy Taxi` (`Crazy Taxi`, `Crazy Taxi Configuration`, `UnInstall Crazy Taxi`) and an uninstall entry in the registry.

The installer sets the `HIGHDPIAWARE` compatibility flag for the exe; the playable setup adds Windows XP SP3 (see Problems and fixes): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` → `C:\Games\Crazy Taxi\Crazy_Taxi_PC.exe` = `~ HIGHDPIAWARE WINXPSP3`.

## Disc requirement

The retail PC release has a disc check (PCGamingWiki: "Disc check (requires the CD/DVD in the drive to play)"): the game needs the CD available at launch. The image lives at `C:\Games\Discs\Crazy Taxi (Italy) (En,Fr,De,Es,It) (Rerelease).iso` and is registered in the collection's `disc-mount/discs.json` (entry **Crazy Taxi**, letter `F:`, method `iso`, label `Crazy Taxi`); the `Mount Game Discs` task mounts it at logon and every 5 minutes.

## Display and configuration

- `CTConfig.EXE` (Spanish) configures graphics, resolution and controls; settings are stored in `Taxi.cfg` (binary, game folder).
- Frame rate is capped at 50 FPS (PCGamingWiki).
- The game is 4:3 by default (limited 4:3 resolutions). Widescreen needs AlphaYellow's Widescreen & FOV Fix or a hex edit — not applied.
- Save data: single file `CRAZYTAXI_DC` in the game folder.

## Controls

Default keyboard controls (from the Spanish manual, page 6):

| Action | Keyboard | Standard gamepad |
| --- | --- | --- |
| Menus — move cursor | Arrow keys | D-pad |
| Accept / Confirm | A | A |
| Cancel / Back | S | B |
| Start game / Pause | Enter | START |
| Character select | ← / → | D-pad |
| Steering | ← / → | D-pad |
| Accelerate | ↑ | Right trigger |
| Brake | ↓ | Left trigger |
| Forward gear | S | B |
| Reverse gear | A | A |
| Destination reminder | Tab | — |

Alt+F2 returns to the main menu; Alt+F4 exits to Windows.

## Steam

> **External controller (PS3):** layouts are saved per controller, so select this one for the PS3 pad as well. Setup and button names: [Playing with a PS3 controller](/preservation/external-controller-ps3/).

- Non-Steam shortcut: **"Crazy Taxi (1999)"**, appid `3320440772` (signed `-974526524`; `crc32('"C:\Games\Crazy Taxi\Crazy_Taxi_PC.exe"' + 'Crazy Taxi (1999)') | 0x80000000`), target `"C:\Games\Crazy Taxi\Crazy_Taxi_PC.exe"`, start dir `C:\Games\Crazy Taxi\`, Steam Overlay disabled (`AllowOverlay` 0, `OverlayAppEnable` 0), Steam Input forced on (`UseSteamControllerConfig` 2).
- Steam Input layout: **"Crazy Taxi (1999) - Xbox Rog Ally X"**, published by the owner as workshop **3859986350** — `steam://controllerconfig/3320440772/3859986350`. File: [crazy taxi (1999) - xbox rog ally x_0.vdf](/steam-layouts/crazy%20taxi%20(1999)%20-%20xbox%20rog%20ally%20x_0.vdf) (Steam export, verbatim); live file `Steam Controller Configs\183995317\config\crazy taxi (1999)\b05-1b4c-af78bb5.vdf`; `configset_b05-1b4c-af78bb5.vdf` → `"crazy taxi (1999)"` `"workshop" "3859986350"`.

| Ally control | Key / action |
| --- | --- |
| Left stick | Arrow keys |
| D-pad | Arrow keys |
| RT | ↑ (accelerate) |
| LT | ↓ (brake) |
| A | A (accept / reverse gear) |
| B | S (cancel / forward gear) |
| X | Enter (start / pause) |
| Y | Tab (destination reminder) |
| LB / RB | A / S (reverse / forward gear) |
| L3 / R3 | Tab (destination reminder) |
| Menu (Start) | Enter (start / pause) |
| View | Tab (destination reminder) |

The game reads DirectInput and the Ally pad is XInput, so the raw pad is invisible to it: launch from Steam, where the Steam Input layout translates the pad to the game's keyboard keys.

## Community layout (shared)

The complete layout is shared with the Steam community through the same flow as the rest of the collection: in Steam, open the game's **Controller Settings → Load new Layout → Community Layouts** and pick **"Crazy Taxi (1999) - Xbox Rog Ally X"** (direct link: `steam://controllerconfig/3320440772/3859986350`; workshop id **3859986350**).

![Steam Input layout for Crazy Taxi (1999)](/layouts/crazy-taxi.png)

Keyboard outputs only:

| Ally X control | Output | Action |
|---|---|---|
| Left stick + D-pad | Arrow keys | Move cursor / steering |
| RT | ↑ | Accelerate |
| LT | ↓ | Brake |
| A | Keyboard A | Accept / confirm · reverse gear |
| B | Keyboard S | Cancel / back · forward gear |
| X | Enter | Start game / pause |
| Y | Tab | Destination reminder |
| LB / RB | Keyboard A / S | Reverse / forward gear |
| L3 / R3 | Tab | Destination reminder |
| Menu (Start) | Enter | Start game / pause |
| View | Tab | Destination reminder |

## Grid art

Built from the owner's art (masters in `configs/crazy-taxi/steam-input/covers/` and in the owner's cover library `Pictures\Portadas\`): portrait 600x900 (`3320440772p.png`), hero 1920x620 (`3320440772_hero.png`), logo 256x256 (`3320440772_logo.png`), a 460x215 header cropped from the hero (`3320440772.png`) and a 64x64 icon cropped from the logo (`3320440772_icon.png`). Installed in `Steam\userdata\183995317\config\grid\`.

## Problems and fixes

| Problem | Cause | Fix |
| --- | --- | --- |
| Pad buttons do nothing | the game reads DirectInput; the Ally pad is XInput | launch from Steam with the Steam Input layout (keyboard translation) |
| Crash when loading into the city | PC port on modern Windows | compatibility mode Windows XP (Service Pack 3) on `Crazy_Taxi_PC.exe` (PCGamingWiki): `~ HIGHDPIAWARE WINXPSP3` |
| Game window invisible when started by a scheduled task | session 0 / hidden `nCmdShow` | launch from the interactive session (Steam) |
| Disc check at launch | retail CD check | keep the ISO mounted (`disc-mount` entry, `F:`) |
| Widescreen not supported | 4:3 only | AlphaYellow's Widescreen & FOV Fix or hex edit (not applied) |
| Soundtrack is not the arcade one | the PC port replaces the licensed Offspring / Bad Religion tracks | documented limitation; a community music restoration exists (PCGamingWiki) |

## Manual

The CD ships the Spanish manual `CT_PC_MG_SP.pdf` (17 pages), plus UK (19 pages), FR, GE and IT PDFs and `Readme.txt`.

## Preservation links

- Archive item: <https://archive.org/details/crazy-taxi-pc-preservation-pack> (live 2026-12-20 — original multi-language Rerelease ISO ZIP, this guide, Steam Input config/VDF/grid/covers, MANIFEST.md, CHECKSUMS.txt; every file verified md5 server == local).
- Portfolio card: <https://www.anthonylzq.dev/preservation/crazy-taxi/>.
- Public mirror: <https://github.com/AnthonyLzq/crazy-taxi-pc-preservation> (this guide, VDF, grid art, covers, configs README, CHECKSUMS, LICENSE).
- Feature doc: `odd/tasks/crazy-taxi-pc-preservation.md`.
- Configs: `configs/crazy-taxi/steam-input/` (VDF export, covers, grid, layout screenshot, README).

## Status

Installed at `C:\Games\Crazy Taxi\` (915 files, 152.2 MB) and playable on the Ally X (owner-confirmed: "todo funcionó", controls recognized and city loads). Steam shortcut, grid art, the published Steam Input layout (workshop 3859986350) and the disc-mount entry are wired. Public preservation layer live: Archive.org item [crazy-taxi-pc-preservation-pack](https://archive.org/details/crazy-taxi-pc-preservation-pack), GitHub repo [crazy-taxi-pc-preservation](https://github.com/AnthonyLzq/crazy-taxi-pc-preservation), portfolio card [crazy-taxi](https://www.anthonylzq.dev/preservation/crazy-taxi/).
