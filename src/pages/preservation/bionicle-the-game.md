---
title: "BIONICLE: The Game (PC/Windows, 2003)"
pubDate: '2026-12-15T22:00:00Z'
description: "Argonaut's 2003 LEGO action game playable again on a handheld: manual install from the InstallShield cabs, the game's own CD check with a disc-mount task, a Steam Input layout and the widescreen limitation."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["Argonaut engine","2003"]
---
# BIONICLE: The Game (PC/Windows, 2003) - working configuration

**Engine:** Argonaut custom engine (DirectX 9, 32-bit) · **Tested on:** ROG Ally X, Windows 11 · **Playable: yes** (owner-confirmed, launched from Steam)

BIONICLE: The Game is the 2003 third-person action game by Argonaut Games / Particle Systems, published by LEGO Interactive and Electronic Arts (macOS by Zonic/Feral). It retells the 2001-2003 Mata Nui story: the six Toa, elemental blasts, mask powers, Makuta. It ships on two CDs: the install disc and the play disc.

## Source used

MyAbandonware [`bionicle-drs`](https://www.myabandonware.com/game/bionicle-drs) (the PC entry of this game), downloaded through the Orca browser:

- `Bionicle_Win_EN_ISO-Version-Disk-1.zip` - 685,450,220 bytes - SHA-256 `c430b3dc66fce11079ce72001077a305453f49862d3eadfe0241349e25700c0d` → `BIONICLE (PC) (DISC1).iso` (703,889,408 bytes)
- `Bionicle_Win_EN_ISO-Version-Disk-2.zip` - 460,577,044 bytes - SHA-256 `60ba6cb042b158b59fef4c5c77214f4e13334bec8f827244ce791c1b0015a7f9` → `BIONICLE (PC) (DISC2).iso` (463,087,616 bytes)

**Verified primary source:** the two ISO ZIPs above; the extracted ISOs are the identity anchors used for the install. Disc 1 holds the InstallShield 7 installer (`setup.exe`, `data1.cab`/`data1.hdr`, `data2.cab`, `engine32.cab`, `general.vol`, `layout.bin`, `setup.ini/inx/boot`), `BIONICLE.exe` (1,019,904 bytes, SHA-256 `506c77511242412eeec3854cfb213998aa935c438933bfe9c9725f7062f2706c`), `CAPS_Detector.exe` (SHA-256 `15873d77e8f107e24e2b2767f50af5a35537311ed6d81871c8b3378fd04dbf62`), the movies, `DirectX9/`, `Acrobat/`, `Support/` and the manual. Disc 2 holds `data3.cab` (459,881,316 bytes) and the same `general.vol` (md5 `f30d7f03012e6d38a89432387c451add`, identical on both discs).

Discarded source: the Internet Archive item `bionicle-europe-en-fr-de-es-it-da-disc-1` (2 BIN/CUE, md5 matching the item) - both "discs" are identical dumps that only contain `data3.cab` + `general.vol`, an incomplete rip.

Preserved in [`bionicle-the-game-pc-preservation`](https://github.com/AnthonyLzq/bionicle-the-game-pc-preservation) and mirrored on [Archive.org](https://archive.org/details/bionicle-the-game-pc-preservation-pack).

## Install

The installer is InstallShield 7 and there is no silent mode without a recorded response file (`setup.exe -s` exits without installing). The UI also cannot be driven headless: at the "Insert CD 2" prompt it rejects API clicks and a live disc swap under its open handles kills it with "the system could not find the file".

Working method (what was done on the Ally X):

1. Extract the payload from the InstallShield cabs with `unshield` (Mac; brew) from `data1.cab` + `data1.hdr` + `data2.cab` + `data3.cab` (all four in one folder).
2. Copy the **High End** volume set (`Bionicle_High_End\*.vol`), the audio set (`Bionicle Audio\*.avl`, already installed) and `Bionicle\*.dll` (+ `Luma_icon.ico`, EULA) to `C:\Games\LEGO Interactive\BIONICLE\` (Data\ for the vols/avls).
3. Copy `BIONICLE.exe` and `CAPS_Detector.exe` from the disc root into the same folder.

Result: `C:\Games\LEGO Interactive\BIONICLE\BIONICLE.exe` + `Data\` (High End vols + all avls) + the runtime DLLs (binkw32, msvcp70, msvcr70, shfolder).

## Disc requirement (the CD check)

At launch the game verifies the play CD: without it a dialog reads "Please insert Disk 1 to play BIONICLE(TM)" ("Por favor, inserte el disco uno...") and it re-shows after Aceptar. The exe is **not** SafeDisc-wrapped; the check is the game's own. From its imports (`GetLogicalDrives`, `GetDriveTypeA`, `GetVolumeInformationA`) and strings (`general.vol`, `%02d.vol`), it scans the CD-ROM drives for the disc contents - it does **not** require a fixed letter (tested: Disc 1 accepted at `E:` while Disc 2 sat at `D:`).

The collection-wide mount mechanism lives in `disc-mount/` of the gaming repo: a JSON config plus an idempotent script, run at logon by one scheduled task. Current layout on the Ally: Tarzan's BIN/CUE at `D:` (Daemon Tools) and BIONICLE's Disc 1 ISO at `E:`. Images are kept in `C:\Games\Discs\`.

## Manual and controls

The manual ships on Disc 1: `Manual/BIONTG pc MAN (E) OEM.pdf` (10 pages, English); a UK English scan is also on Internet Archive.

Default keys: arrows move · SHIFT jump (twice = double jump) · CTRL elemental blast (3x = multi-bolt) · `/` recharge (tap = shield; hold, release and ENTER = Nuva blast) · ENTER special ability · `L` switch target · `,` lock on · numpad camera · SPACE/ESC pause. Menus: arrows, SHIFT/RETURN select, CTRL/ESC back, mouse also works.

The game supports any DirectX 9 (Direct Input) controller, dual analog recommended, and the Options menu configures keyboard and controller.

## Steam

> **External controller (PS3):** layouts are saved per controller, so select this one for the PS3 pad as well. Setup and button names: [Playing with a PS3 controller](/preservation/external-controller-ps3/).

Shortcut "BIONICLE: The Game" (appid `3549091081`), created in `shortcuts.vdf` with Steam closed. Steam Input layout (keyboard/mouse based on the manual; [configset_bionicle_the_game_allyx.vdf](/steam-layouts/configset_bionicle_the_game_allyx.vdf), published by the owner as workshop `3856892820`):

| Ally control | Key |
| --- | --- |
| Left stick / D-pad | Arrow keys |
| A / LT | SHIFT (jump) |
| X / RT | CTRL (blast) |
| B | `/` (shield / recharge) |
| Y | ENTER (special) |
| LB | `,` (lock on) |
| RB | `L` (switch target) |
| View | ESC (pause) |
| Right stick | Mouse |

![Steam Input layout for BIONICLE: The Game](/layouts/bionicle-the-game.png)

## Problems and fixes

| Problem | Cause | Fix |
| --- | --- | --- |
| "Please insert Disk 1" dialog | the game's own CD check | mount Disc 1 (any CD-ROM letter) before launching; `disc-mount/` does it at logon |
| Installer asks for CD 2 and then dies with "file not found" | disc swap under the installer's open handles | complete the payload manually from the cabs (above) |
| `setup.exe -s` does nothing | InstallShield 7 needs a recorded response file | use the manual payload method |
| Controller does nothing | the game was launched outside Steam (no Steam Input) | launch from the Steam shortcut |
| Widescreen not supported | the game only offers 640x480 / 800x600 / 1024x768 | AlphaYellow's Widescreen & FOV Fix (needs a No-CD, not applied); or hex edit per PCGamingWiki |

## Status

Installed, playable and controller-ready on the Ally X (owner-confirmed: "el juego levanta y es jugable"). Steam shortcut and layout wired, grid art installed. Public layer live: this portfolio card, the Archive.org item (bionicle-the-game-pc-preservation-pack, md5-verified) and the GitHub mirror bionicle-the-game-pc-preservation.
