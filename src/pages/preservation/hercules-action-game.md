---
title: "Disney's Hercules Action Game (PC, 1997)"
pubDate: '2026-12-11T18:00:00Z'
description: "DirectDraw-era Eurocom engine with its own wrappers, GOG silent install and a Steam Input keyboard layout, making the 1997 game fully playable on a handheld."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["DirectDraw","1997"]
---
# Disney's Hercules Action Game (PC, 1997): working configuration

**Engine:** custom Disney Interactive engine (DirectDraw era, DirectSound audio)
· **Tested on:** ROG Ally X, Windows 11 26H2, 1920x1080 @ 120 Hz ·
**Playable: yes, with a Steam Input keyboard layout**

Same engine family and developer (Eurocom) as Disney's Tarzan Action Game: a
custom DirectDraw-era renderer with its own `ddraw.dll` / `winmm.dll` wrappers
shipped in the game folder, DirectSound-era audio, DirectInput keyboard input,
and an in-game options menu with a keyboard bindings screen. No CD check and no
redbook audio: the GOG-era build starts directly.

## Source used

**Verified primary source:** [`01_Disneys-Hercules-Action-Game_Win_EN_GOG-Setup.exe`](https://archive.org/download/disney-classics-pc-preservation-pack/01_Disneys-Hercules-Action-Game_Win_EN_GOG-Setup.exe) in the [Disney Classics PC Preservation Pack](https://archive.org/details/disney-classics-pc-preservation-pack), md5 `e900c7da6952006fbac6ba3fcc45e8e0` verified.

Archive.org item `setup_disneys_hercules_action_game_1.0_28646`: the GOG
installer `setup_disneys_hercules_action_game_1.0_(28646).exe`,
380,587,496 bytes, English, malware-checked. MyAbandonware blocks this title
(the game is still sold in some regions), so the download comes from
Archive.org instead.

The verified pack for both Disney games is preserved in the public repository
[disney-classics-pc-preservation](https://github.com/AnthonyLzq/disney-classics-pc-preservation)
and mirrored on
[Archive.org](https://archive.org/details/disney-classics-pc-preservation-pack).

## Install

Inno Setup (GOG build), fully silent:

```
setup_disneys_hercules_action_game_1.0_(28646).exe /VERYSILENT /SUPPRESSMSGBOXES /NORESTART /SP- /CLOSEAPPLICATIONS /DIR="..."
```

Result: 208 files, ~400 MB. Key files: `hercules.exe` (282 KB),
`HERCULES.FS` (46.9 MB packed data) and the game's own `ddraw.dll` /
`winmm.dll` wrappers. The uninstaller is registered under
`HKLM\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\1117508714_is1`.

## Problems and solutions

| Problem | Cause | Fix |
|---|---|---|
| Crash dialog right after the installer finishes (`setup.tmp`, `0xc000041d` / `0xc0000005`) | The installer's post-install step notifies GOG Galaxy (`GALAXYClientService`) | Ignore: the install is already complete and the registry keys are written |
| The gamepad does nothing in menus | The game reads DirectInput keyboard; the ROG Ally X pad is XInput | Steam Input keyboard layout (below) |
| Launching over SSH opens an invisible window | SSH lands in session 0, which has no interactive desktop | Launch from Steam (session 1) |

## Video

No fixes needed: the game ships its own DirectDraw wrappers and reaches the
main menu natively at the desktop resolution. No CD is required and the music
is not redbook, so there is nothing to mount.

## Community layout (shared)

The complete layout is shared with the Steam community through the same flow as
the rest of the collection: in Steam, open the game's **Controller Settings →
Load new Layout → Community Layouts** (non-Steam games have no Workshop page,
so that client-side browser is where these layouts are discoverable). The
shared layout also has a direct link that opens it in the Steam client:
[steam://controllerconfig/3194736918/3854660225](steam://controllerconfig/3194736918/3854660225)
(Layout ID `3854660225`, "Hércules - Xbox Rog Ally X" by xdxdxd). Prefer a file
over the browser? The exported layout is plain text and downloadable:
[hercules - xbox rog ally x_0.vdf](/steam-layouts/hercules%20-%20xbox%20rog%20ally%20x_0.vdf).
Place it under `Steam\steamapps\common\Steam Controller Configs\<accountid>\config\<game config folder>\`
or import it from the layout editor, then apply it from Controller Settings.

**Note:** the shared layout is older than the table below (its left stick sends
`WASD`). Use the `.vdf` file for the current bindings.

![Steam Input layout for Disney's Hercules](/layouts/hercules.png)

Keyboard and mouse outputs only (the game is blind to gamepad devices):

| Ally X control | Output | Action |
|---|---|---|
| A | Keyboard Z | Jump |
| X | Keyboard X | Sword |
| B | Keyboard C | Punch |
| Y | Keyboard D | Power punch |
| LB | Keyboard S | Weapon |
| RB | Mouse wheel up | Not a game key |
| Left stick + D-pad | Arrow Keys | Move / menus |
| Left stick click | Keyboard F3 | Restart level |
| Right stick | Mouse (click: left button) | Pointer |
| RT | Keyboard Enter | Confirm / start |
| LT | Keyboard Escape | Back / skip |
| Start | Keyboard Escape | Back / skip |
| Select | Keyboard F2 | In-game options menu |

## Notes

- The registry `Config` value under
  `HKLM\SOFTWARE\WOW6432Node\Disney Interactive\Hercules\1.00` stores the
  current bindings as VK codes (`0` = unassigned): the arrows, then the action
  keys in the order of the game's keys dialog: **X** (sword), **Z** (jump),
  **C** (punch), **D** (power punch), **S** (weapon). Each title has its own
  action order, so do not reuse Tarzan's.
- The in-game options menu opens with **F2 from the main menu** only, it is
  ignored while an intro cinematic is playing.
