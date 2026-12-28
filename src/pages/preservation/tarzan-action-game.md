---
title: "Disney's Tarzan Action Game (PC, 1999)"
pubDate: '2026-12-11T18:30:00Z'
description: "Full redbook CD-DA restoration through a virtual CD-ROM stack, the recovery-mode screen demystified and a keyboard layout, making the 1999 game fully playable."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["Glide","1999"]
---
# Disney's Tarzan Action Game (PC, 1999): working configuration with CD audio

**Engine:** Eurocom custom engine (Glide / Direct3D 6 / software renderers, MCI
redbook CD audio, DirectSound-era cinematics) · **Tested on:** ROG Ally X,
Windows 11 26H2, 1920x1080 @ 120 Hz · **Playable: yes, Glide fullscreen via
dgVoodoo, full redbook CD-DA music, Steam Input keyboard layout**

Same engine family and developer as Disney's Hercules Action Game, with three
modern-Windows problems stacked on top: the startup screen that looks like a
crash is actually an in-game recovery menu, the game window renders invisibly
when launched through Steam with the overlay on, and the music never plays from
a data-only disc image. All three are solved, and the original soundtrack plays
in full through a virtual CD-ROM stack.

## Source used

**Verified primary source:** [`02_Disneys-Tarzan-Action-Game_Win_EN_ISO-Version.zip`](https://archive.org/download/disney-classics-pc-preservation-pack/02_Disneys-Tarzan-Action-Game_Win_EN_ISO-Version.zip) in the [Disney Classics PC Preservation Pack](https://archive.org/details/disney-classics-pc-preservation-pack), md5 `72ef740d6212c75f4cc2ca1edc136607` verified.

Two artifacts from MyAbandonware (the game is delisted everywhere):

1. **Full CD image** (this is what provides the music): `lxu6` "ISO Version"
   (`/download/lxu6-disney-s-tarzan`), ZIP 692,709,200 bytes →
   `TARZANAG.bin` (777,500,640 bytes, raw 2352-byte sectors) +
   `TARZANAG.cue` (21 tracks: track 1 data MODE1/2352, tracks 2–21 AUDIO).
2. **Cinematic sound fix** `p73f` (`/download/p73f-disney-s-tarzan`),
   ZIP 166,687 bytes → an old `dsound.dll` (367,616 bytes) that goes into the
   game folder.

The verified pack for both Disney games is preserved in the public repository
[disney-classics-pc-preservation](https://github.com/AnthonyLzq/disney-classics-pc-preservation)
and mirrored on
[Archive.org](https://archive.org/details/disney-classics-pc-preservation-pack).

The LGU repack (`mo8m`, 332 MB) ships a pre-installed copy of the game plus a
**data-only** `CD.iso` (306 MB, single track): useful as the file base, but an
image without audio tracks can never provide the music.

Download URLs on that CDN carry expiring tokens: resolve them fresh with the
session-cookie + referer pattern, and verify the byte size of every installer,
a truncated download of this game's auxiliary installer fails later with a
silent `ERROR_BAD_EXE_FORMAT`.

## Install layout

```
C:\Games\Tarzan\
  tarzan.exe            1,171,456 bytes, 32-bit
  tarzan.fsd            50,587,408 bytes, packed game data
  tarzan.cfg            binary config; written at boot and on clean exit
  dsound.dll            the old-DirectSound fix, 367,616 bytes
  Glide.dll, Glide2x.dll, Glide3x.dll, dgVoodoo.conf, dgVoodooCpl.exe
  ISO\
    TARZANAG.bin        the full CD image, 777,500,640 bytes
    TARZANAG.cue        cue sheet, 894 bytes
```

## The startup screen is a menu, not a crash

If the previous run did not exit cleanly (killed process, Alt+F4, power loss),
the game boots into a **RECOVERY MODE** screen:

```
RECOVERY MODE
THE LAST TIME TARZAN RAN ON THIS COMPUTER, IT WAS TERMINATED ABRUPTLY.
IT COULD HAVE BEEN CAUSED BY THE GAME'S GRAPHICS MODE.
  IGNORE THE PROBLEM        ← pick this
  SELECT A NEW START MODE
  PLAY THE GAME IN A WINDOW
```

This is by design, not a bug: the game writes a state flag into `tarzan.cfg`
(binary) at boot and clears it only on a clean exit through the main menu's
EXIT GAME. Restoring a "clean" cfg does not work, the game rewrites the flag
at boot. Navigate with arrows + Enter, pick IGNORE THE PROBLEM, and the game
starts with the last saved mode. Exiting cleanly once clears the flag for
good.

## Restoring the CD audio

The game plays music from **CD-DA (redbook)** through MCI (`mcicda.dll` is
loaded by the process). Each candidate mounting stack fails or succeeds in a
different way:

| Stack | Result |
|---|---|
| Data-only ISO (306 MB) mounted with Windows' native `Mount-DiskImage` | Single-track TOC → no music; the native mount also refuses the raw `.bin` (`ERROR_BAD_FORMAT`) |
| **WinCDEmu 4.1** (open source) | Mounts the CUE but exposes a **1-track TOC** over MCI, audio tracks invisible to the game |
| **Daemon Tools Lite 12.61** | Exposes the full **21-track TOC** and emulates redbook playback through software audio → music works |

Daemon Tools Lite's installer is 46,113,352 bytes; a truncated download fails
silently with `ERROR_BAD_EXE_FORMAT` when launched, so verify the size. The
mounting CLI:

```
DTCommandLine.exe --set_count --type dt --number 1
DTCommandLine.exe --get_letter --type dt --number 0     → prints "Letter: D"
DTCommandLine.exe --mount_to --letter D --path "...\TARZANAG.cue"
DTCommandLine.exe --unmount --letter D
```

Verified over MCI from any context:

```
open D: type cdaudio                    → err=0
status cdaudio number of tracks         → 21
```

With a single virtual drive mounted, the game's generic `open cdaudio` lands
on the right device and the full soundtrack plays. The mount persists across
game sessions; only a reboot loses it.

## Video: Glide through dgVoodoo

Four renderers, switchable at runtime: **F5** = Glide (through dgVoodoo),
**F6** = Direct3D 6, **F8/F9** = software 320x240/640x480, **F10** = software
window. The repack ships the dgVoodoo Glide wrappers
(`Glide.dll`, `Glide2x.dll`, `Glide3x.dll`) and its config, no `ddraw.dll`
wrapper, because the intended path is Glide. With dgVoodoo acting as a virtual
3dfx card the game boots into Glide fullscreen and the main menu confirms
"GLIDE 3D CARD" bottom-right. Frame rate is capped at 31 FPS on Windows 8+
(reason unknown). Switching renderer with F5/F6 **replays the intro**.

## Launching through Steam

Three launch-specific findings, all verified:

- **The Steam Overlay opaques windows of non-Steam games launched from
  Steam.** The process runs, no window is visible anywhere, screen captures
  show only the desktop. Fix: Properties → General → disable the overlay for
  this shortcut.
- **A launcher chain (`bat → ps1 → exe`) breaks Steam's process tracking:**
  the game does not show as running and the Steam Input hook never reaches it.
  Fix: point the shortcut directly at `tarzan.exe`.
- **`steam://run/<appid>` is not the Play button.** The URL handler masks the
  appid to 24 bits (0xC977F556 → 7861590) and fails with AppError_9; the
  library button uses the full appid and works. Steam also writes a
  `steam_appid.txt` with that masked id into the game folder at launch.

## Problems and solutions

| Problem | Cause | Fix |
|---|---|---|
| Boot "crashes"/shows a black screen then closes | It is the RECOVERY MODE menu (see above), or the intro stalled on modern DirectSound | Pass the menu; place the old `dsound.dll` in the game folder |
| Intro/cinematic audio crackling or stalling | The cinematic path uses old DirectSound behavior | The `p73f` fix: old `dsound.dll` next to `tarzan.exe` (the static import resolves to the game folder first) |
| No music with a mounted ISO | Data-only image → single-track TOC | Mount the full BIN/CUE with Daemon Tools Lite (21-track TOC + redbook emulation) |
| Game window invisible while the process runs | Steam Overlay over a non-Steam launch | Disable the overlay for the shortcut |
| Game runs but Steam shows it as not-running, controller dead | Launch chain (`bat → ps1 → exe`) breaks process tracking | Shortcut targets `tarzan.exe` directly |
| Game appears to have almost no DLLs loaded | A 64-bit PowerShell enumerating a WoW64 process sees only the wow64 layer | Inspect with `C:\Windows\SysWOW64\WindowsPowerShell\v1.0\powershell.exe` |
| Keyboard/gamepad dead on the handheld | DirectInput keyboard game vs XInput controller, and no physical keyboard on a handheld | Steam Input keyboard layout (below) |

## Community layout (shared)

The complete layout is shared with the Steam community through the game's
**Controller Settings → Load new Layout → Community Layouts** browser
(non-Steam games have no Workshop page). Steam assigns every shared layout a
Layout ID, so this one also has a direct link that opens it in the Steam
client: [steam://controllerconfig/3380082006/3854604562](steam://controllerconfig/3380082006/3854604562)
(Layout ID `3854604562`, "Tarzan - Xbox Rog Ally X" by xdxdxd). Prefer a file
over the browser? The exported layout is plain text and downloadable:
[tarzan - xbox rog ally x_0.vdf](/steam-layouts/tarzan%20-%20xbox%20rog%20ally%20x_0.vdf).
Place it under `Steam\steamapps\common\Steam Controller Configs\<accountid>\config\<game config folder>\`
or import it from the layout editor, then apply it from Controller Settings.

> **External controller (PS3):** layouts are saved per controller, so select this one for the PS3 pad as well. Setup and button names: [Playing with a PS3 controller](/preservation/external-controller-ps3/).

![Steam Input layout for Disney's Tarzan](/layouts/tarzan.png)

The layout sends the game's default keyboard bindings; the right stick is the mouse.

| Ally X control | Output | Action |
|---|---|---|
| A | Keyboard Left Ctrl | Jump |
| B | Keyboard Space | Pound |
| X | Keyboard X | Stab weapon |
| Y | Keyboard Left Shift | High throw |
| RB | Keyboard Left Alt | Low throw |
| LB | Keyboard S | Next weapon |
| Left stick + D-pad | Arrow Keys | Move / menus |
| Left stick click | Keyboard Left Shift | High throw |
| Right stick | Mouse (click: left button) | Pointer |
| RT | Keyboard Enter | Confirm / recovery |
| LT | Keyboard Backspace | Not listed in the in-game key menu |
| Start | Keyboard Escape | Back / skip cinematics |
| Select | Keyboard F2 | In-game options menu |

Not mapped: swipe weapon (`Z`), previous weapon (`A`) and show status (`Tab`).

## Notes

- The retail disc repeats tracks 8–14 as tracks 15–21 (byte-identical PCM,
  constant 13:19:16 offset). That is a property of the original disc, not of
  the dump.
- The in-game options menu (F2) opens from the main menu only; during the
  intro cinematic it is ignored.
- Two handheld-side operational lessons that cost real time: elevated UAC
  prompts are only visible when the elevation is launched from an interactive
  session (a scheduled task with `/IT`), and `schtasks`-created tasks silently
  refuse to start on battery power unless registered with
  `-AllowStartIfOnBatteries`.
