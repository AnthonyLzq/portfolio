---
title: "BIONICLE Heroes (PC/Windows, 2006)"
pubDate: '2026-12-15T23:10:00Z'
description: "Traveller's Tales' 2006 LEGO shooter playable again on a handheld: silent MSI install from the No DRM image, working-directory launch fix, Steam Input layout and grid art."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["Traveller's Tales engine","2006"]
---
# BIONICLE Heroes (PC/Windows, 2006) - working configuration

**Engine:** Traveller's Tales Nu2 engine (DirectX 9, 32-bit) · **Tested on:** ROG Ally X, Windows 11 · **Playable: yes** (owner-confirmed, launched from Steam)

BIONICLE Heroes is the 2006 third-person action shooter by Traveller's Tales (TT Games), published by Eidos Interactive (Noviy Disk in Russia). It follows the Voya Nui story: the six Toa Inika against the Piraka, with mask powers and a canister HUD. It came out on PC, PS2, Xbox 360, GameCube, Wii, DS, GBA and J2ME; the PC build is what this guide covers.

## Source used

MyAbandonware [`bionicle-heroes-cnb`](https://www.myabandonware.com/game/bionicle-heroes-cnb) (the PC entry), downloaded through the Orca browser:

- `Bionicle-Heroes_Win_EN_ISO-Version-No-DRM.zip` - 661,125,456 bytes - SHA-256 `7821fcb3e105710efad55334daaeaf5315bc17995e58926c4cc803c4c4b2f1d7` → `BIONICLE Heroes (PC) (No DRM).iso` (686,489,600 bytes, volume label `BIONICLE`)

**Verified primary source:** the No DRM ISO ZIP above (the extracted ISO is the identity anchor used for the install, kept at `C:\Games\Discs\` on the Ally). The retail release carries SecuROM 7.29 (PCGamingWiki); the No DRM image avoids it. Other download options on the same page: the plain ISO Version, the ElAmigos repack and a NoCD.

Preserved in [`bionicle-heroes-pc-preservation`](https://github.com/AnthonyLzq/bionicle-heroes-pc-preservation) and mirrored on [Archive.org](https://archive.org/details/bionicle-heroes-pc-preservation-pack).

## Install

The disc is a single CD with an **MSI installer** (`BIONICLE Heroes.msi` + `Main.cab`, wrapped by `setup.exe` with language MSTs), so it installs silently:

```
msiexec /i "F:\BIONICLE Heroes.msi" /qn /l*v C:\Users\<user>\AppData\Local\Temp\bh_install.log
```

Result: `C:\Program Files (x86)\Eidos\BIONICLE Heroes` (Bionicle.exe, bionicle.dat, Audio, Movies, MediaCenter, DirectX_9c runtime). No disc swap, no DRM prompt. The install log confirms exit code 0.

If a different destination is wanted, add `INSTALLDIR="<path>"` (check the log for the property name the package uses).

## Running

`Bionicle.exe` needs **its own folder as the working directory** (it loads `bionicle.dat` and the media relative to it). Steam sets the working directory from the shortcut's StartDir, so launching from Steam works; a bare scheduled task does not (`C:\Games\launch-bh.cmd` does `cd /d` first + `start Bionicle.exe` for manual testing).

Config and saves: `%LOCALAPPDATA%\EIDOS\BIONICLE Heroes\`.

## Controls

The game's own controls screen (Options > Controls) documents the defaults:

| Action | Key |
| --- | --- |
| Strafe left / right | Left / Right Arrow |
| Walk forward / backward | Up / Down Arrow |
| Turn / look | Mouse |
| Shoot | Mouse left button |
| Construct / action | Mouse right button |
| Change Toa | Keypad 0 |
| Next / Previous Toa | Mouse wheel up / down |
| Pause | ESC |
| Canister HUD | Right Control |

The disc also ships `program files\Eidos\BIONICLE Heroes\files_<lang>\nuconfig.txt`, the engine's input config: `NUPAD1`/`NUPAD2` sections define native gamepad bindings (sticks, hat, buttons B1-B12), so a DirectInput pad is supported; the keyboard/mouse sections are empty templates.

## Steam

> **External controller (PS3):** layouts are saved per controller, so select this one for the PS3 pad as well. Setup and button names: [Playing with a PS3 controller](/preservation/external-controller-ps3/).

Shortcut "BIONICLE Heroes" (appid `3743943744`, StartDir = the game folder), created in `shortcuts.vdf` with Steam closed. Steam Input: the owner's layout "Bionicle Heros - Xbox Rog Ally X", edited with the default keys above ([bionicle heros - xbox rog ally x_0.vdf](/steam-layouts/bionicle%20heros%20-%20xbox%20rog%20ally%20x_0.vdf)):

| Ally control | Key sent |
| --- | --- |
| Left stick | Arrow keys |
| Right stick | Mouse |
| RT / LT | Mouse left / right (Shoot / Construct) |
| A | Keypad 0 (Change Toa) |
| B | Right Control (Canister HUD) |
| RB / LB | Wheel up / down (Next / Previous Toa) |
| View | ESC (Pause) |

Library art (`configs/bionicle-heroes/steam-input/grid/3743943744*.png`) installed in `config\grid\`.

## Problems and fixes

| Problem | Cause | Fix |
| --- | --- | --- |
| Controller does nothing | the game was launched outside Steam, so there was no Steam Input layer | launch from the Steam shortcut |
| Game closes instantly when launched by a scheduled task | no working directory set, the exe cannot find `bionicle.dat` | set StartDir (Steam) or `cd /d` first (a launcher .cmd) |
| Retail asks for the disc / SecuROM errors | SafeDisc-era DRM on the retail CD | use the No DRM image (this install) |
| `Change Toa` / `Canister HUD` buttons do not register | the layout tokens (`KEYPAD_0`, `RIGHT_CONTROL`) are inferred from Steam's localization | remap those actions in the game's Options if needed |
| Antivirus doubt about `Bionicle.exe` | VirusTotal: 2/68 (Rising `Malware.Undefined!8.C (CLOUD)`, SecureAge `Malicious`), generic heuristic labels; 66 vendors clean | false-positive profile of a 2006 exe; the file is not redistributed here (the item is docs-only) |

## Status

Installed, playable and controller-ready on the Ally X (owner-confirmed: "funciona"). Steam shortcut, layout and grid art wired. Public layer live: this portfolio card, the Archive.org item (bionicle-heroes-pc-preservation-pack) and the GitHub mirror bionicle-heroes-pc-preservation.
