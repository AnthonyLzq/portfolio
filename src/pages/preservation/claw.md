---
title: "Claw (PC/Windows, 1997)"
pubDate: '2026-12-13T20:58:21Z'
description: "Monolith's 1997 pirate platformer running again on a handheld: the Nero mdf/mds image converted to a mountable ISO, the 16-bit installer bypassed, Patch 1.3 + No-CD, dgVoodoo 2 for DirectDraw and a Steam Input layout."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["Monolith engine","1997"]
---
# Claw (PC/Windows, 1997) — working configuration

**Engine:** Monolith in-house 2D engine (DirectDraw/DirectX 5-era) · **Tested on:** ROG Ally X, Windows 11 · **Playable: launches on the Ally X** (owner play test pending)

## Source used

**Verified primary source:** `Claw_Win_EN_ISO-Version.zip` from MyAbandonware ([claw-a39](https://www.myabandonware.com/game/claw-a39)), SHA-256 `adeacf7744be8f8cf87b07e506cdcc83d5d2857bbd1aa82b5b8f52276dd57be7`, 518,279,313 bytes. Keep the extracted `CLAW.mdf` + `CLAW.mds` pair as the master. Preserved in [`claw-pc-preservation`](https://github.com/AnthonyLzq/claw-pc-preservation) and mirrored on [Archive.org](https://archive.org/details/claw-pc-preservation-pack) (original distribution as `01_Claw_Win_EN_ISO-Version.zip`).

The "ISO Version" label is a CloneCD/Nero image pair, not a plain ISO: `Claw_ISO/CLAW.mdf` (607,713,552 bytes) + `Claw_ISO/CLAW.mds` (500 bytes). The mdf uses 2448-byte sectors (2352-byte raw Mode 2 sectors + 96-byte subchannel data), so it cannot be mounted directly on macOS or Windows. Convert it to a plain 2048-byte ISO by taking bytes 24..2072 of every 2448-byte sector:

```python
SS = 2448
with open('CLAW.mdf','rb') as fi, open('CLAW.iso','wb') as fo:
    while chunk := fi.read(SS*1024):
        fo.write(b''.join(chunk[o+24:o+24+2048] for o in range(0, len(chunk), SS) if len(chunk[o:o+SS]) == SS))
```

The result (`CLAW.iso`, 508,413,952 bytes) mounts read-only on macOS (`hdiutil attach -readonly -nobrowse`) and Windows 11 (`Mount-DiskImage`), and shows the original v1.0 CD: `CLAW/` (CLAW.EXE, MSS32.DLL, SMACKW32.DLL, CLAW.HLP), `DATA/`, `MOVIES/CLAW.FEC`, `MUSIC/CLAW.SF2` + `CLAW4.SF2`, `REDIST/`, InstallShield `SETUP.EXE`/`AUTORUN.EXE`.

## Install (ROG Ally X)

- Mount the converted ISO (`D:` in this guide).
- The original installer is 16-bit and cannot run on 64-bit Windows. Use the fan installer **ClawSetup** ([captainclaw.net](https://captainclaw.net/en/downloads.html), `ClawSetup.zip` → `ClawSetup.exe`): it copies the CD files, merges `DATA/` into `CLAW.REZ`, and writes the registry values. Its silent mode works over SSH: `ClawSetup.exe /S /D=C:\Games\Claw` (the installer's completion dialog can keep the process alive; the file copy and registry write finish first).
- Install dir: `C:\Games\Claw\`. Registry written: `HKLM\SOFTWARE\WOW6432Node\Monolith Productions\Claw\1.0` (`WorkingDirectory`, `User Name`, `User Location`, `User Email`, `StartMenu`, `Disable DVD Movies`).
- Copy the CD's `MUSIC/CLAW.SF2` + `CLAW4.SF2` to `C:\Games\Claw\MUSIC\` and `MOVIES/CLAW.FEC` to `C:\Games\Claw\MOVIES\` (the original runs them from the CD).
- Keep the mounted ISO available as a fallback for anything the game still reads from the CD.

## Patches and No-CD

1. **Patch 1.3** (Monolith, 1998-04-03): extract `CLAW.EXE`, `CLAWREG.EXE`, `DSETUP.DLL` into the game dir (it fixes the "CD does not get detected" issue and softens the difficulty). Keep the v1.0 exe as `CLAW-ORIGINAL-10.EXE`.
2. **No-CD for v1.3** (`crack.zip` from captainclaw.net): replace `CLAW.EXE` with it (file version 1.3.0.60). It is crack material and is **not distributed** in the preservation item (it is the file most likely to trip archive.org's automated malware curation): get it upstream and never put it in a public repo.

## dgVoodoo 2

Copy the x86 libraries from the dgVoodoo 2 archive `MS\x86\` (`DDraw.dll`, `D3DImm.dll`, `D3D8.dll`, `D3D9.dll`) plus `dgVoodoo.conf` into `C:\Games\Claw\`. It fixes the DirectDraw rendering issues and FPS drops; optional tweaks in `dgVoodooCpl.exe` (integer scaling: DirectX tab Max ISF + General tab Centered; avoid Vsync, it stutters videos). The game must run in the user's desktop session: in a headless/SSH services session the dgVoodoo `DDRAW.dll` crashes on init (`CLAW.EXE` faulting module `DDRAW.dll` in Event Viewer).

## Steam

- Non-Steam shortcut **Claw (1997)** → `C:\Games\Claw\CLAW.EXE`, Start In `C:\Games\Claw\`, appid `2544504285` (written into `userdata\183995317\config\shortcuts.vdf` with a byte-identical VDF round-trip; back up the file first).
- Grid art in `userdata\183995317\config\grid\`: `2544504285p.png` (600x900, vertical), `2544504285.png` (460x215, horizontal), `2544504285_hero.png` (1920x620) — built from the owner's covers (`claw-cover-2.png` vertical, `claw-cover-1.jpg` horizontal; the owner's `claw-logo.png` is not used); the icon points at `Pictures\Portadas\claw-1997-cover-1.png`.
- Steam Input layout: `steamapps\common\Steam Controller Configs\183995317\config\claw (1997)\b05-1b4c-af78bb5.vdf` (source: `preservation-guides/steam-layouts/claw - xbox rog ally x_0.vdf`, derived from the Space Crusade layout and rebind for Claw's moveset). Steam caches layouts: reselect it in the game's Controller settings after replacing the file.

### Recommended layout (Xbox-style, ROG Ally X)

Claw has a wide moveset (sword with fire/ice/light upgrades, pistol, magic, dynamite throw, kick, punch, jump strikes), so the layout keeps attack and shoot on separate buttons, weapon cycling on a bumper, and pause on a face button:

| Button | Action in game | Key |
|---|---|---|
| Left stick / D-pad | Move, climb (both send the same keys) | W A S D |
| A | Jump (also jump-strike combos) | Alt |
| X / right trigger | Attack: sword, punch, kick | Ctrl |
| Y | Shoot: pistol / magic | Shift |
| B / Menu (☰) | Pause / in-game menu | Esc |
| RB | Cycle weapon (sword / pistol / magic) | Tab |
| LB | Throw (dynamite) | Space |
| Left trigger | Duck / climb down | S |
| View | Confirm in menus | Enter |
| Right stick | Mouse pointer (menus) | mouse |

The game has full keyboard remapping (Options → Controls): set each action to the key in the table so the layout matches. The in-game menu (Esc) is the pause: Return to Game / Options / Quit.

## Problems and fixes (end-to-end)

| Problem | Cause | Fix |
|---|---|---|
| "ISO Version" will not mount | it is a Nero mdf/mds with 2448-byte sectors (2352 raw + 96 subchannel), not an ISO | convert to a 2048-byte ISO by slicing bytes 24..2072 per 2448-byte sector |
| Original installer does nothing on Windows 11 | 16-bit InstallShield installer on 64-bit Windows | the ClawSetup fan installer (or a manual file-level install) |
| ClawSetup keeps running after the copy | its completion dialog waits for input even in `/S` | the files and registry are already written; kill the process |
| Game crashes on start over SSH | dgVoodoo's `DDRAW.dll` cannot initialize without a GPU in the services session | run it in the user's desktop session (Steam/desktop shortcut) |
| "CD does not get detected" | disc-check protection | Patch 1.3 + No-CD for v1.3 |
| Very low frame rate | DirectDraw rendering on modern Windows | dgVoodoo 2; optionally disable "direct video access" in Autorun's Advanced options |
| Steam restart after editing `shortcuts.vdf` fails | `steam.exe` launched by a scheduled task exits with `0x80070002` | launch it through a small `start "" "…\steam.exe"` bat in the interactive task |

## Manual

The CD ships `CLAW.HLP` (Windows help, includes the controls and tech support), no PDF manual.

## Status

Installed at `C:\Games\Claw\` on the Ally X (ClawSetup silent install), Patch 1.3 + No-CD 1.3.0.60, dgVoodoo 2.87.6, music/movies on disk. Steam shortcut with grid art and a Steam Input layout are wired. The game launches from the user session; the owner's play test is the definitive check. Public layer live: GitHub mirror claw-pc-preservation, Archive.org item claw-pc-preservation-pack and this portfolio card.
