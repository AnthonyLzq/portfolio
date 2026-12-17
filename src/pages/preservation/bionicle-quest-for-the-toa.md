---
title: "BIONICLE: Quest for the Toa (Game Boy Advance, 2001)"
pubDate: '2026-12-16T10:00:00Z'
description: "The first BIONICLE game (GBA, 2001) on a handheld: No-Intro-verified EU/USA dumps in mGBA portable, controller bindings in its config and Steam grid art."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["mGBA","2001"]
---
# BIONICLE: Quest for the Toa (Game Boy Advance, 2001) — working configuration

**Engine:** Saffire GBA engine (native ARM7TDMI) · **Tested on:** ROG Ally X, Windows 11 · **Playable: yes** (launch proven from the Steam UI; renders at 59.9 fps with the EU ROM)

BIONICLE: Quest for the Toa is an action-adventure game developed by Saffire and published by LEGO Software for the Game Boy Advance, released 2001-10-02 alongside the BIONICLE launch. It covers the prologue of the 2001 Mata Nui story: the Toa wash up on the shores of Mata Nui and must recover the six Kanohi masks. It is the first BIONICLE game in both story and release order; the earlier-planned PC title *The Legend of Mata Nui* was cancelled and never sold (preserved separately — see `bionicle-lomn.md`).

There is no legal digital sale path today: the game is not in the Nintendo Switch Online GBA library (26 titles, verified 2026-12-15), the Wii Virtual Console is closed, and no remaster or rerelease exists. It is treated as abandonware for preservation.

## Source used

Vimm's Lair (`vimm.net`), GBA ROMs section, downloaded via the Orca browser on 2026-12-15. Both dumps verified against No-Intro.

**Verified primary source (EU — Spanish primary):** `LEGO Bionicle (Europe) (En,Fr,De,Es,It,Nl,Sv,Da).gba` — 8,388,608 bytes, SHA-256 `3c4d7283027f09c8867b40991c482dcb2f138f8f819e01f48304eac8e120ea3c`, MD5 `6decd38b78a1aab5b895c85a1d380bcf`, CRC-32 `121ab9c3` = No-Intro ALBP.

**Verified secondary source (USA):** `LEGO Bionicle (USA) (En,Fr).gba` — 8,388,608 bytes, SHA-256 `881bb19808f7b9bdb81603d3801586d8f8a5b3d5f4d5a13c0b2dd713ec6ee205`, MD5 `0e86c0c284f2ce03ed28359a765a66ce`, CRC-32 `3e5ec871` = No-Intro ALBE.

Both original zips are kept in `~/Downloads` on the Mac.

Preserved in [`bionicle-quest-for-the-toa-gba-preservation`](https://github.com/AnthonyLzq/bionicle-quest-for-the-toa-gba-preservation) and mirrored on [Archive.org](https://archive.org/details/bionicle-qftt-gba-preservation-pack).

## Install (ROG Ally X)

mGBA **0.10.5 portable win64** (no installer — extracted on the Mac and `scp`'d, so no UAC prompt is needed in the non-interactive SSH session):

- `C:\Users\steva\Emulators\mGBA-0.10.5-win64\mGBA.exe` — the distribution ships `portable.ini`, so configuration lives next to the exe (`config.ini`), not in `%APPDATA%`.
- ROMs flat in `C:\Users\steva\Games\BionicleQuestForTheToa\roms\`:
  - `LEGO Bionicle (Europe) (En,Fr,De,Es,It,Nl,Sv,Da).gba` (primary, has Español)
  - `LEGO Bionicle (USA) (En,Fr).gba` (secondary)
  - `LEGO Bionicle (Europe) ....gba.sav` — battery save created by play (32,768 bytes).

Launch proof (2026-12-15, direct): mGBA starts in the owner's interactive session 3, `responding=True`, title `mGBA - LEGO BIONICL (60.4 fps) - 0.10.5`; OCR shows `Press Stert` → title screen `LEGO BIONICLE` → language menu (English / Français / Deutsch / Español / …).

## Steam

Done 2026-12-16: non-Steam shortcut appended as entry 23 of `shortcuts.vdf` (backup `shortcuts.vdf.bak-qftt` kept next to it and on the Mac). Byte-exact round-trip verified: 24 entries, all 23 previous ones preserved, file byte-identical after re-pull, and it survives a Steam restart.

| Field | Value |
|---|---|
| AppName | `BIONICLE: Quest for the Toa (GBA)` |
| appid | `2323981500` |
| Exe | `"C:\Users\steva\Emulators\mGBA-0.10.5-win64\mGBA.exe"` |
| StartDir | `"C:\Users\steva\Emulators\mGBA-0.10.5-win64\"` |
| LaunchOptions | `--scale 4 "C:\Users\steva\Games\BionicleQuestForTheToa\roms\LEGO Bionicle (Europe) (En,Fr,De,Es,It,Nl,Sv,Da).gba"` |

The appid follows the non-Steam shortcut formula `crc32(stored_exe_string + AppName) | 0x80000000`, validated against existing entries 19–22. Grid art installed in `userdata\183995317\config\grid\` with Steam's standard names, built from the owner's own art (`bionicle-quest-for-the-toa-cover-1.png` 1920x620, `bionicle-quest-for-the-toa-cover-2.png` 600x900, `bionicle-quest-for-the-toa-logo.png` 1525x357; kept as the repo master in `configs/bionicle-qftt/steam-input/covers/` (with SHA-256), also in the owner's cover library `Pictures\Portadas\` and in `~/Downloads`): `2323981500.png` (460x215, cropped from cover-1), `2323981500p.png` (600x900, cover-2), `2323981500_hero.png` (1920x620, cover-1), `2323981500_logo.png` (1525x357, logo). Copies kept in `configs/bionicle-qftt/steam-input/grid/`.

**Launch: use the Steam UI Play button.** URL launches do not work for these shortcuts (same as LOMN):

- `steam://rungameid/2323981500` → `src\common\steamid.cpp (696) : Unknown GameID type` — shortcut appids have bit 31 set, so Steam parses them as a 64-bit GameID with garbage type bits. The known-good Oni entry fails the same way.
- `steam://run/2323981500` → Steam masks the id to 24 bits and resolves to the wrong app (`AppError_9`), also fails for Oni.

Driving the Steam UI (Library → the entry → green PLAY) is the proven path: the console log shows `GameAction [AppID 2323981500] : LaunchApp …` and mGBA starts in session 3 with the EU ROM at 59.9 fps and the `--scale 4` window (≈957 px wide).

## Language

Spanish primary: the EU ROM carries Español in its language select (verified on screen). The USA ROM (En,Fr) is kept as the secondary/preservation copy. Both installs stay.

## Configuration

`configs/bionicle-qftt/mgba-config.ini` is the live portable `config.ini` from the Ally. Relevant parts:

- `[gba.input.SDLB]` + `[gba.input-profile.*]` — mGBA 0.10.5 reads the Ally X pad as a raw SDL joystick (device profile + the `03001101050b00004c1b000002007200` GUID) and ships **no default gamepad-button bindings**: only the d-pad (`hat0*`) and left stick (`axis*`) work out of the box. The GBA buttons must be bound explicitly — `keyA=0, keyB=1, keyL=4, keyR=5, keySelect=6, keyStart=7` (raw indices from the pad's SDL mapping `a:b0, b:b1, leftshoulder:b4, rightshoulder:b5, back:b6, start:b7`). With those in place **no Steam Input layout is needed**.
- `[ports.qt]` `width=960 height=640 fullscreen=0` — windowed default; the shortcut overrides the scale at launch with `--scale 4`.
- Saves: battery `.sav` next to the ROM; mGBA state saves under its own folder.

## Problems and fixes

| Problem | Cause | Fix |
|---|---|---|
| `steam://rungameid/<appid>` → `Unknown GameID type` | shortcut appids set bit 31; Steam's GameID parser reads garbage type bits | launch from the Steam UI Play button (URL forms do not work for these shortcuts) |
| `steam://run/<appid>` → `AppError_9` | Steam masks the id to 24 bits and resolves a different app | same: use the Steam UI |
| Installer would need UAC over SSH | mGBA ships a Windows installer | use the portable win64 build (extract + `scp`, `portable.ini` present) |
| Steam shows the shortcut with no art | Steam only generates art for store games | drop `<appid>.png` (460x215), `<appid>p.png` (600x900), `<appid>_hero.png` (1920x620) into `userdata\<id>\config\grid\` — sized-suffix names like `_460x215` are not the names Steam reads |
| Scheduled task returns `Last Result 1`, no screenshot | `schtasks /Change` triggers a UAC prompt | recreate with `schtasks /Create … /IT /F` (never `/Change`) |
| Launch from a session-0 SSH task never shows a window | session 0 has no interactive desktop | run UI probes with `/IT` tasks (window in session 3) |
| Pad only navigates menus; face/shoulder buttons dead | mGBA 0.10.5 has no gamepad-button defaults (`keyA/keyB/keyL/keyR/keyStart/keySelect = -1`) | bind `keyA=0 keyB=1 keyL=4 keyR=5 keySelect=6 keyStart=7` in `[gba.input.SDLB]` and the device profile (see Configuration) |

## Preservation links

- Archive item: <https://archive.org/details/bionicle-qftt-gba-preservation-pack> (live 2026-12-16 — EU + USA dumps, notes, config + README, this guide, CHECKSUMS.txt; every file verified md5 server == local).
- Portfolio card: <https://www.anthonylzq.dev/preservation/bionicle-quest-for-the-toa/> (BIONICLE series, 2001-2006).
- Public mirror: <https://github.com/AnthonyLzq/bionicle-quest-for-the-toa-gba-preservation> (this guide, configs, grid art, CHECKSUMS, LICENSE).
- Feature doc: `odd/tasks/bionicle-quest-for-the-toa-gba-preservation.md`.
- Configs: `configs/bionicle-qftt/mgba-config.ini` + `configs/bionicle-qftt/steam-input/grid/` (Steam grid art built from the owner's covers).

## Credits

- **Vimm's Lair** for hosting the No-Intro-verified ROM dumps: <https://vimm.net>
- **mGBA** by endrift — the emulator that keeps GBA preservation playable: <https://mgba.io> · <https://github.com/mgba-emu/mgba>
- **No-Intro** for the dump verification hashes: <https://datomatic.no-intro.org>
