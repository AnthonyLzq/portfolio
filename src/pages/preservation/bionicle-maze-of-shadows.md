---
title: "BIONICLE: Maze of Shadows (Game Boy Advance, 2004-2005)"
pubDate: '2026-12-20T23:50:00Z'
description: "BIONICLE: Maze of Shadows (GBA, 2004-2005) on a handheld via mGBA: No-Intro-verified English ROM (no Spanish release exists), Steam shortcut, covers and grid art."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["mGBA","2005"]
---
# BIONICLE: Maze of Shadows (GBA)

Preserved and playable on the ROG Ally X with mGBA. Source of the ROM: Vimm's Lair vault (No-Intro verified).

## Source anchors (identity)

| Field | Value |
| --- | --- |
| Release | Bionicle - Maze of Shadows (USA) - No-Intro set code BILE |
| ROM file | `Bionicle - Maze of Shadows (USA).gba` |
| Size | 8,388,608 bytes (8 MB) |
| MD5 | `f4f51f42af0fcf96a1c33705f7f5ce08` |
| CRC-32 | `3fe09c34` |
| SHA-256 | `392489956f8d64f6d9e8e287e40eb4bbf4c45adf54060d02e7f7fef598f8ccb3` |
| Origin | https://vimm.net/vault/5112 (downloaded 2026-12-20 via the Orca browser) |
| Language | English - **no Spanish version exists**: the EU Rev 1 release is (En,De) only (checked in the vault: `Bionicle - Maze of Shadows (Europe) (En,De) (Rev 1)`), so the Spanish-primary rule has a documented exception here |

Preserved in [`bionicle-maze-of-shadows-gba-preservation`](https://github.com/AnthonyLzq/bionicle-maze-of-shadows-gba-preservation) and mirrored on [Archive.org](https://archive.org/details/bionicle-maze-of-shadows-gba-preservation).

## Install (Ally X)

1. mGBA 0.10.5 portable: `C:\Users\steva\Emulators\mGBA-0.10.5-win64\mGBA.exe`.
2. ROM at `C:\Users\steva\Games\BionicleMazeOfShadows\roms\` (SHA-256 verified on the Ally after transfer).
3. Launch: `mGBA.exe --scale 4 "<ROM path>"` or from Steam.

## Playability evidence (2026-12-20)

- mGBA window title: `mGBA - Bionicle - Maze of Shadows (USA) (59.9 fps) - 0.10.5`.
- Boot screen captured (LEGO logo over BIONICLE art) with PrintWindow flag 2.
- Gamepad bindings: the same mGBA install/config already configured for the Ally X pad (see the Quest for the Toa guide).

## Steam

| Field | Value |
| --- | --- |
| Shortcut entry | `[28] BIONICLE: Maze of Shadows (GBA)` in `shortcuts.vdf` |
| appid | `-393091824` (unsigned 3901875472) |
| Exe | `"C:\Users\steva\Emulators\mGBA-0.10.5-win64\mGBA.exe"` |
| Launch options | `--scale 4 "C:\Users\steva\Games\BionicleMazeOfShadows\roms\BIONIC~1.GBA"` |
| AllowOverlay | 1 |
| Backup | `shortcuts.vdf.bak-maze` |

- Steam runs elevated on the Ally: the vdf swap must run from an elevated scheduled task (same procedure as the Matoran install).
- Grid art (2026-12-20, owner-supplied): `3901875472.png` (460x215), `3901875472p.png` (600x900), `3901875472_hero.png` (1920x620) and `3901875472_logo.png` in `config\grid\`; masters in `configs/bionicle-maze-of-shadows/steam-input/covers/` and `Pictures\Portadas\`.

## Problems and fixes

| Problem | Cause | Fix |
| --- | --- | --- |
| Pad buttons do nothing | Window not focused / pad in Desktop mode | Click the mGBA window or launch from Steam; pad in Gamepad mode |
| Shortcut missing in Steam | vdf edited while Steam ran | Kill Steam from an elevated task, rewrite, reopen |

## Status

- Preserved locally and playable: 2026-12-20. Chain 41 main line complete.
- archive.org item LIVE (owner order 2026-12-20): https://archive.org/details/bionicle-maze-of-shadows-gba-preservation (12/12 files verified, server md5 == local).
