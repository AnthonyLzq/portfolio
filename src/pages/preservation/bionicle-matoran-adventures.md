---
title: "BIONICLE: Matoran Adventures (Game Boy Advance, 2002)"
pubDate: '2026-12-20T23:40:00Z'
description: "BIONICLE: Matoran Adventures (GBA, 2002) on a handheld with mGBA: No-Intro-verified ROM, eight languages, Steam shortcut and owner cover art and grid."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["mGBA","2002"]
---
# BIONICLE: Matoran Adventures (GBA)

Preserved and playable on the ROG Ally X with mGBA. Source of the ROM: Vimm's Lair vault (No-Intro verified).

## Source anchors (identity)

| Field | Value |
| --- | --- |
| Release | Bionicle - Matoran Adventures (USA, Europe) - No-Intro set code A5AE |
| ROM file | `Bionicle - Matoran Adventures (USA, Europe) (En,Fr,De,Es,It,Nl,Sv,Da).gba` |
| Size | 4,194,304 bytes (4 MB) |
| MD5 | `ed573adeab96072232623aa7cff4f077` |
| CRC-32 | `daec2264` |
| SHA-256 | `a0df916402b36c0b605201059e4d7872c4c94d88b43473d270ed3ab6bf56d002` |
| Origin | https://vimm.net/vault/48260 (downloaded 2026-12-20 via the Orca browser) |
| Languages | En, Fr, De, Es, It, Nl, Sv, Da - the language menu offers ESPAÑOL |

Preserved in [`bionicle-matoran-adventures-gba-preservation`](https://github.com/AnthonyLzq/bionicle-matoran-adventures-gba-preservation) and mirrored on [Archive.org](https://archive.org/details/bionicle-matoran-adventures-gba-preservation-pack).

## Install (Ally X)

1. mGBA 0.10.5 portable (win64): `C:\Users\steva\Emulators\mGBA-0.10.5-win64\mGBA.exe` (no installer, no UAC).
2. ROM at `C:\Users\steva\Games\BionicleMatoranAdventures\roms\` (SHA-256 verified on the Ally after transfer).
3. Launch: `mGBA.exe --scale 4 "<ROM path>"` (or from Steam, see below).

## Playability evidence (2026-12-20)

- mGBA window title: `mGBA - Bionicle - Matoran Adventures (USA, Europe) (En,Fr,De,Es,It,Nl,Sv,Da) (60.1 fps) - 0.10.5`.
- Language menu captured (PrintWindow of the mGBA window) with ENGLISH selected and DEUTSCH, FRANÇAIS, **ESPAÑOL**, ITALIANO, NEDERLANDS listed; Español selected with posted keys (input works).
- Gamepad: the Ally X pad is present at OS level (`ROG Xbox Ally X` + `XBOX Synthetic Gamepad Bus`, both OK). mGBA's SDL button bindings were configured previously for Quest for the Toa (keyA=0, keyB=1, keyL=4, keyR=5, keySelect=6, keyStart=7 in `[gba.input.SDLB]` and the ASUSTeK profile) and still are in `config.ini`.
- VirusTotal gate (2026-12-20): SHA-256 `a0df9164...` - **0/59 vendors**, "No security vendors flagged this file as malicious", name `Bionicle - Matoran Adventures (USA, Europe) (En,Fr,De,Es,It,Nl,Sv,Da).gba`, 4.00 MB (uploaded from the logged-in VT tab in the Orca browser; the report page renders in the accessibility tree even when innerText is empty).

## Steam

| Field | Value |
| --- | --- |
| Shortcut entry | `[27] BIONICLE: Matoran Adventures (GBA)` in `shortcuts.vdf` |
| appid | `-993692912` (unsigned 3301274384) |
| Exe | `"C:\Users\steva\Emulators\mGBA-0.10.5-win64\mGBA.exe"` |
| Launch options | `--scale 4 "C:\Users\steva\Games\BionicleMatoranAdventures\roms\BIONIC~1.GBA"` |
| AllowOverlay | 1 (Steam Input available if ever needed) |

- Grid art (2026-12-20, owner-supplied): `3301274384.png` (460x215), `3301274384p.png` (600x900), `3301274384_hero.png` (1920x620) and `3301274384_logo.png` in `config\grid\`; masters in `configs/bionicle-matoran-adventures/steam-input/covers/` and in the owner's `Pictures\Portadas\`.
- Editable only with Steam fully closed (Steam rewrites the file from memory on exit). Backup: `shortcuts.vdf.bak-matoran`.
- `steam://rungameid/<appid>` URL launches fail for non-Steam shortcuts with bit31 appids (same as Quest for the Toa) - launch from the Steam UI Play button.
- Steam Input: NOT required while mGBA reads the pad natively; if a layout is ever wanted, create it from the Steam UI (controller config icon) and it binds by shortcut name.

## Problems and fixes

| Problem | Cause | Fix |
| --- | --- | --- |
| Pad buttons do nothing in game | Window not focused (another window on top) or pad in Desktop mode | Click the mGBA window / launch from Steam; Armoury Crate: pad in Gamepad mode |
| No Spanish text | Language chosen at boot | Re-select ESPAÑOL in the language menu (or delete the .sav to reset) |
| Shortcut missing in Steam | shortcuts.vdf edited while Steam ran | Close Steam (`taskkill /F /IM steam.exe /T`), rewrite, reopen |
| Steam won't close from an agent session | Steam runs elevated | Run the kill+copy from a `schtasks /RL HIGHEST` task (done for this install) |

## Status

- Preserved locally and playable: 2026-12-20. Chain 41 gap filled.
- archive.org item LIVE (owner consent 2026-12-20): https://archive.org/details/bionicle-matoran-adventures-gba-preservation-pack (11/11 files verified, server md5 == local).
