---
title: "Space Hulk (PC/DOS, 1993)"
pubDate: '2026-12-13T15:11:19Z'
description: "DOS/4GW-era EA strategy game running again on a handheld: the MAIN.exe argument interface decoded, HULK.bat written by hand, DOSBox Staging configs and a Steam wrapper, with the full problem/fix table."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["DOS/4GW","1993"]
---
# Space Hulk (PC/DOS, 1993) — working configuration

**Engine:** DOS/4GW Watcom 32-bit protected mode (EA) · **Tested on:** ROG Ally X, Windows 11, DOSBox Staging 0.83.1 · **Playable: yes** (owner reached the game; no protection check observed in the tested flow)

## Source used

**Verified primary source:** [`Space-Hulk_DOS_EN_ISO-Version.zip`](https://www.myabandonware.com/game/space-hulk-20g) from MyAbandonware, SHA-256 <code class="hash-plain">efe4f2f082c510023320b26588ac2484ec1610637e803a8d9efa3d2847de00a2</code> (32,370,130 bytes), verified against the original distribution on both the Mac and the Ally X copy. The zip holds `Space_Hulk_ISO/Space Hulk.bin` (51,908,640 bytes) + `Space Hulk.cue` (TRACK 01 MODE1/2352). The EN/DE/FR manuals and the missions book ship as PDFs inside the ISO (`ENGLISH/MANUAL.pdf`, `MISSIONS.pdf`, …); no separate scan is needed. Preserved in [`space-hulk-pc-preservation`](https://github.com/AnthonyLzq/space-hulk-pc-preservation) and mirrored on [Archive.org](https://archive.org/details/space-hulk-pc-preservation-pack-v2).

## Install (ROG Ally X)

- DOSBox Staging 0.83.1 (winget), at `C:\Users\steva\AppData\Local\Programs\DOSBox Staging\dosbox.exe`.
- Game tree at `C:\HULK\`: the ISO's `HULK/` directory copied whole, with `HRD_DIR/` flattened into the root (`MAIN.exe`, `INSTALL.exe`, `DOS4GW.exe`, `AIL3.dig`, `SQUADINF.dat`). File-level install: the bundled `INSTALL.exe` is an interactive wizard (language + sound FX that writes `HULK.bat`) and needs a visible session, so it is bypassed by copying the tree and writing `HULK.bat` by hand.
- `hulk.conf` (see `configs/space-hulk/hulk.conf`): `[webserver]` on (the DOSBox memory API, handy for debugging), `[cpu] cycles = auto`, `[sdl] fullscreen = true`, `aspect = true`, and an `[autoexec]` of `mount c C:\` → `c:` → `cd HULK` → `HULK.bat`.
- `C:\HULK\HULK.bat`: `MAIN.exe SB C E 220 7 1 5` (see the parameters section).
- **No CD mount.** The game runs entirely from disk: the CD letter argument is a path prefix, and the full ISO tree already lives at `C:\HULK`. This removes the imgmount/MSCDEX layer completely.
- Steam: Non-Steam Game shortcut "Space Hulk" → Target `C:\Games\W40K-DOS\HULK-STEAM.exe`, Start In `C:\Games\W40K-DOS` (Steam's picker only accepts `.exe`, hence the compiled wrapper). The wrapper is a WinExe C# program (`configs/space-hulk/HULK-STEAM.cs`, compiled with the OS-bundled `csc.exe`: `csc /target:winexe /out:HULK-STEAM.exe HULK-STEAM.cs`; the compiled exe is intentionally not distributed because unsigned executables trip automated malware heuristics) that launches `dosbox.exe --conf hulk.conf` via ShellExecute and waits on it, so Steam tracks the process cleanly.
- Desktop clipboard helper: `Copiar-Space-Hulk.bat` (copies the wrapper path for pasting into Steam).

## MAIN.exe parameters (the game's own interface)

```
HULK [sound driver] [cd rom drive letter] [language E/F/G] [addr] [irq] [dma] [drq]
```

Working invocation: `MAIN.exe SB C E 220 7 1 5` (SoundBlaster at 220h/IRQ 7/DMA 1, high DMA 5, English, CD letter `C`). The binary itself documents the driver token: *"Bad sound driver argument - use SB for SoundBlaster or see docs"*. Passing `D` with no CD mounted fails with *"Could not load sound driver:- D:\HULK\DRV_DIR\A32SBFM.dll"* — the driver is looked up under `<letter>:\HULK\DRV_DIR\`.

## Steam art

Steam appid `-1556919670` (uint32 `2738047626`) in `userdata\183995317\config\grid\`: `2738047626.png` and `_hero.png` (1920×620 horizontal), `2738047626p.png` (600×900 portrait), `2738047626_logo.png` (the SPACE HULK artwork, cropped to its content and centered on a transparent canvas). Covers staged in `Pictures\Portadas\`.

## Controls (from the manual, p. 24)

- `F1–F10` select Terminator · `F` switch Freeze Time / Real Time · cursor keys scroll the view or drive the Primary Terminator · `P` pause · `SHIFT` (held) link/duplicate orders and multi-select · `T` quit mission · `SHIFT-Q` quit to DOS (pre-mission screens only) · `SPACE` swap squads (two-squad missions).
- Mouse: pointer at the screen edges becomes a directional arrow (move, left-click); center becomes a crosshair (fire, left/right buttons). The scanner shows the Primary Terminator as a green blip.

## Problems and fixes (end-to-end)

| Problem | Cause | Fix |
|---|---|---|
| `Bad parameters - HULK [sound driver] [cd rom drive letter] [language E/F/G] [addr] [irq] [dma] [drq]` | MAIN.exe takes its configuration as arguments; normally `INSTALL.exe` writes `HULK.bat` | write `HULK.bat` by hand: `MAIN.exe SB C E 220 7 1 5` |
| `Could not load sound driver:- D:\HULK\DRV_DIR\A32SBFM.dll` | the CD letter argument is used as a path prefix for the AIL sound driver | pass `C` (full tree on disk) or mount the CD image as `D:` |
| `cd HULK` fails, `Illegal command: MAIN.exe` | `mount c` pointed at a subdirectory (`C:\Games\W40K-DOS`) | `mount c C:\` then `cd HULK` (the game expects `\HULK` at the drive root) |
| Installer is an interactive wizard | `INSTALL.exe` asks language + sound in a visible session | copy the ISO tree and write `HULK.bat` yourself |
| Steam cannot add the `.bat` | Steam's non-Steam picker only accepts `.exe` | compiled WinExe wrapper (`HULK-STEAM.exe`) that ShellExecutes DOSBox and waits |
| DOSBox started over SSH is invisible | it runs in the services session, not the player's | launch from the owner's session (Steam / desktop shortcut) to play |
| Steam logo slot renders a weird crop | the artwork PNG is a wide canvas with large transparent margins | crop to the content bounding box and center it on a square transparent canvas |

## Manual

`ENGLISH/MANUAL.pdf` inside the ISO (also DE/FR) plus `MISSIONS.pdf`. Text is extractable (ASCII85 + LZW); a draft verbatim transcription with preserved line geometry (28 printed pages + tail, from the pdf text layer, no OCR) lives at [`space-hulk-manual-en.md`](https://github.com/AnthonyLzq/space-hulk-pc-preservation/blob/main/preservation-guides/space-hulk-manual-en.md), pending the owner's diff against renders.

## Status

Playable: yes — owner-verified boot into the game through the desktop shortcut. Launch chain: `HULK-STEAM.exe → dosbox --conf hulk.conf → HULK.bat → MAIN.exe SB C E 220 7 1 5`, no CD mount. Protection: no manual check observed in the tested flow; the 1993 release's manual-based protection, if this distribution carries it, was not reached. Steam art wired for appid 2738047626. Public preservation layer live: Archive.org item [space-hulk-pc-preservation-pack-v2](https://archive.org/details/space-hulk-pc-preservation-pack-v2) (md5-verified), GitHub repo space-hulk-pc-preservation, portfolio card space-hulk.
