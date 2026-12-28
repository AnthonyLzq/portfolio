---
title: "LEGO BIONICLE Challenge (J2ME, 2007)"
pubDate: '2026-12-24T12:00:00Z'
description: "LEGO BIONICLE Challenge (J2ME, 2007) on a handheld: KEmulator nnmod + JRE 8, borderless fullscreen, keyboard remap and a Steam Input layout."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["J2ME","2007"]
---
# LEGO BIONICLE Challenge (J2ME)

Preserved and playable on the ROG Ally X with KEmulator nnmod (J2ME emulator). Source: Internet Archive copies of the original mobile JAR (MyAbandonware hosts 12 versioned JARs v1.0.2-v1.0.6).

## Source anchors (identity)

| Field | Value |
| --- | --- |
| Release | LEGO BIONICLE Challenge (J2ME, 2007) - MIDlet v1.0.2 |
| JAR file | `BIONICLE Challenge (Mobile).jar` |
| Size | 276,644 bytes |
| SHA-256 | `a1bfaec4ed375115f3bcb9a68408ec36022b65f7e1696baf1c18436c5bd8c62a` (verified identical on macOS and on the Ally X) |
| Manifest | `MIDlet-Vendor: Kiloo/BiNPDA`, `Created-By: Living Mobile`, `MIDP-2.0` / `CLDC-1.0` |
| Origin | https://archive.org/details/bionicle-challenge-mobile (2026-12-23, `ia download`); duplicates: `LEGOBIONICLEChallenge` item (`LEGOBIONICLEChallenge.zip`, SHA-256 `97ecbd20aed24cf6e81a01636d9c30eacdd0f95e1306f6ef76b7a1b8caad28ca`) and `bionicle-challenge-rus` (Russian translation) |
| Other versions | MyAbandonware ficha `lego-bionicle-challenge-w66`: 12 JARs v1.0.2-v1.0.6 (155 KB - 811 KB) - not downloaded yet (Orca browser pending) |
| Languages | en, de, fr, it (`res/lan__*.txt` in the JAR) - no Spanish build exists |

## Install (Ally X)

1. KEmulator nnmod 2.22.1 x64: `C:\Games\BIONICLE-Challenge\emulator\kemnnx64\kemnnx64\KEmulator.jar` (bundled JRE? NO - the x64 zip ships without a JRE).
2. JRE 8 (Temurin 8u514): `C:\Games\BIONICLE-Challenge\emulator\jre8\jdk8u514-b01-jre` (KEmulator nnmod requires JRE 8).
3. JAR at `C:\Games\BIONICLE-Challenge\roms\BIONICLE Challenge (Mobile).jar` (SHA-256 verified on the Ally after transfer).
4. Launch: `C:\Games\BIONICLE-Challenge\play-bionicle.bat` (java.exe with `-Djava.library.path` pointing at the KEmulator dir).
5. KEmulator state (keep it this way; it is what makes the Steam launch open borderless full screen with a scaled game): `kemnnx64\kemnnx64\property.txt` with `FullscreenWindow=true` (borderless: no title bar, no menu bar, no FPS/status label), `ResizeMode=2` (Fit), `CanvasScale=100`, `SizeW=1920`, `SizeH=1080`, `Maximized=true` (`LocationX=0`, `LocationY=-18`; KEmulator saves these on close). `midlets.ini` with `DevicePreset=240x320 (COMMON - full screen)`, `ScreenWidth=240`, `ScreenHeight=320`, `MIDPPlatform=Nokia6700c-1/13.10`. The emulator is launched with working directory `kemnnx64\kemnnx64`, so that is the `property.txt` it reads. On the Ally X display (1920x1080 at 150% Windows scaling) the borderless window covers the whole screen and the startup Fit computes 337.5% -> 810x1080 game canvas centered (black pillarbox), taskbar auto-hides while the game is foreground. Exit with Alt+F4 (or F11 to leave fullscreen).

## Playability evidence (2026-12-23)

- Game running in the owner session (schtasks `/IT` task): KEmulator window `KEmnnx64 2.22.1 - LEGO BIONICLE Challenge` showing the game world (beach/jungle tiles, water, player, HUD) - owner confirmed playable and asked to leave it maximized (full screen = maximized window).
- KEmulator detects the Ally pads (`log.txt`: `ROG Xbox Ally Device Gamepad`); keyboard arrows + `5` confirmed by the owner.
- First-run dialogs: "KEmulator Update" (answer **No**) and the per-JAR "Application Settings" (press **OK**; preset `240x320 (COMMON - full screen)`, platform `Nokia6700c-1/13.10`).

## Controls (keyboard)

KEmulator nnmod 2.22.1 ships no separate manual; the keymap lives in `kemnnx64\kemnnx64\property.txt` (`MAP_KEY_*`) and in the emulator UI under `View → Options… → KeyMap` (in borderless fullscreen the menu bar is hidden: press `F11` to toggle fullscreen or `Esc` to leave it; `Alt+F4` closes).

On the Ally the keyboard map was remapped on 2026-12-24 to a PC-friendly layout (the emulator defaults were arrows / `F1` / `F2`, which felt alien; verified by injecting keys: `Q` picks the ✓ on "Sound?", `D` moves the menu, `E` goes back, `Enter` confirms):

| Phone key | Shipped default | Current on Ally | Use |
| --- | --- | --- | --- |
| D-pad up/down/left/right | Arrow keys `↑ ↓ ← →` | `W` / `S` / `A` / `D` | Move / menu navigation |
| Middle / action (`5`, canvas FIRE) | `Enter` (numpad Enter too) — and `5` | `Enter` — and `5` | Confirm / action / jump |
| Left soft key | `F1` | `Q` | ✓ / OK / select |
| Right soft key | `F2` | `E` | ✗ / back / exit |
| Phone digits `0`-`9` | Number keys `0`-`9` (with `CanvasKeyboardMode=true` they send the same phone digit) | same | Keypad |
| `*` / `#` | Numpad `*` / `/` | same | Keypad |

- Current `property.txt` values: `MAP_KEY_UP=W`, `MAP_KEY_DOWN=S`, `MAP_KEY_LEFT=A`, `MAP_KEY_RIGHT=D`, `MAP_KEY_MIDDLE=Enter`, `MAP_KEY_LSOFT=Q`, `MAP_KEY_RSOFT=E`.
- The `MAP_KEY_NUM_*` entries keep a phone-keypad layout (`MAP_KEY_NUM_1=NUM_7` ... = numpad `7 8 9` act as phone `1 2 3`); with `CanvasKeyboardMode=true` (default) plain digit keys bypass it and send their own digit.
- To remap: close KEmulator, edit the `MAP_KEY_*` values in `property.txt` (then launch again), or use `View → Options… → KeyMap` with the emulator open (it writes `property.txt` on exit). Accepted values: single letters (`W`, `A`, `S`, `D`, `Q`, `E`, `J`…), `UP`, `DOWN`, `LEFT`, `RIGHT`, `Enter`, `F1`-`F12`, `NUM_0`-`NUM_9`, `Key *`, `Key /`, `PageUp`, `PageDown`, `Home`, `End`, `Insert`. Space is not a valid value in `property.txt` (trimmed by the properties loader).
- Same remap keys: `MAP_KEY_UP`, `MAP_KEY_DOWN`, `MAP_KEY_LEFT`, `MAP_KEY_RIGHT`, `MAP_KEY_MIDDLE` (action), `MAP_KEY_LSOFT` (✓), `MAP_KEY_RSOFT` (✗), `MAP_KEY_NUM_0`-`MAP_KEY_NUM_9`, `MAP_KEY_STAR`, `MAP_KEY_POUND`.

### Steam Input (gamepad)

The shortcut is launched through Steam (direct to `javaw.exe`), so Steam Input drives the gamepad as keyboard keys on top of the remapped KEmulator keys. Custom config for appid `2358210490` (`controller_xbox360`, Xbox Rog Ally X internal pad):

| Controller input | Sends key | Emulator action |
| --- | --- | --- |
| Left stick | `W` / `A` / `S` / `D` | D-pad (move) |
| D-pad | `W` / `A` / `S` / `D` | D-pad (move) |
| `A` | `Enter` | Middle / action (`5`, confirm; also answers the "Sound?" prompt) |
| `B` | `E` | Right soft key (✗ / back) |
| `LB` / `RB` | `Q` / `E` | Left / right soft key (✓ / ✗) |
| `X`, `Y` | - | unmapped (`controller_action empty_binding`) |
| `Start`, `Back` (view), `LT`, `RT`, stick click, right stick, paddles | - | unmapped |

- Everything not listed above is unbound with `controller_action empty_binding, , ` (owner request 2026-12-24: back is only `B`; X/Y left unmapped; LB/RB restored as soft keys after owner feedback). `Enter`/`A` also passes the "Sound?" prompt (verified with key injection: prompt -> loading bar -> main menu); `Q` left soft key is on `LB` (and keyboard `Q`).
- Config file on the Ally: `C:\Program Files (x86)\Steam\steamapps\common\Steam Controller Configs\183995317\config\bionicle challenge\b05-1b4c-af78bb5.vdf` (copy in `configs/bionicle-challenge/steam-input/controller/`; VDF: [bionicle challenge - xbox rog ally x_0.vdf](/steam-layouts/bionicle%20challenge%20-%20xbox%20rog%20ally%20x_0.vdf)), `autosave` entry in `configset_b05-1b4c-af78bb5.vdf` under `"bionicle challenge"`, and `"UseSteamControllerConfig" "2"` for appid `2358210490` in `userdata\183995317\config\localconfig.vdf`. Edit with Steam closed (it rewrites both files on exit); backups `*.bak-preinput`.
- Native KEmulator pad reading (jinput, `log.txt`: `ROG Xbox Ally Device Gamepad`) still sees the pad; Steam Input intercepts it while the game runs from Steam.
- Verification (2026-12-24): console log on launch showed `Loaded Config for Local Selection Path for App ID 2358210490, Controller 0: ...\config\bionicle challenge\b05-1b4c-af78bb5.vdf` with no KeyValues errors (a first draft missing a closing brace failed with `KeyValues Error: ReadSectionFromBuffer: got EOF instead of keyname` and fell back to `controller_xbox360_gamepad_joystick.vdf`).
- Mouse/wheel/flickstick groups are not referenced by `group_source_bindings` (right stick and trackpads disabled).

## Community layout (shared)

> **External controller (PS3):** layouts are saved per controller, so select this one for the PS3 pad as well. Setup and button names: [Playing with a PS3 controller](/preservation/external-controller-ps3/).

The complete layout is shared with the Steam community through the same flow as the rest of the collection: in Steam, open the game's **Controller Settings → Load new Layout → Community Layouts** and pick **"BIONICLE Challenge - Xbox Rog Ally X"** (direct link: `steam://controllerconfig/2358210490/3862415457`; workshop id **3862415457**, author `xdxdxd`).

![Steam Input layout for BIONICLE Challenge](/layouts/bionicle-challenge.png)

## Steam

| Field | Value |
| --- | --- |
| Shortcut entry | `[29] BIONICLE Challenge` in `shortcuts.vdf` |
| appid | `0x8c8f6fba` (unsigned 2358210490) |
| Exe | `"C:\Games\BIONICLE-Challenge\emulator\jre8\jdk8u514-b01-jre\bin\javaw.exe"` |
| StartDir | `C:\Games\BIONICLE-Challenge\emulator\kemnnx64\kemnnx64` |
| Launch options | `-Djava.library.path="C:\Games\BIONICLE-Challenge\emulator\kemnnx64\kemnnx64" -Xmx512M -Dfile.encoding=UTF-8 -jar "C:\Games\BIONICLE-Challenge\emulator\kemnnx64\kemnnx64\KEmulator.jar" -jar "C:\Games\BIONICLE-Challenge\roms\BIONICLE Challenge (Mobile).jar"` |
| AllowOverlay | 1 |

- Shortcut points straight at the exe (never a bat chain) so Steam Input can hook it - same lesson as Tarzan.
- Shortcut name is `BIONICLE Challenge` (owner request, 2026-12-24; came from `LEGO BIONICLE Challenge`). appid = `crc32(Exe + AppName) | 0x80000000` is name-derived, so every rename re-derives the appid and the grid art filenames; StartDir is stored unquoted.
- Grid art (2026-12-24, from the owner's masters): built from `bionicle-challenge-cover-1.png` / `-cover-2.png` / `-logo.png` (masters at `configs/bionicle-challenge/steam-input/covers/`) into `configs/bionicle-challenge/steam-input/grid/`: `2358210490.png` (460x215, header), `2358210490p.png` (600x900, poster), `2358210490_hero.png` (1920x620, hero), `2358210490_logo.png` (1024x1024, opaque square), `2358210490_icon.png` (64x64). Installed in `config\grid\`; masters also in `Pictures\Portadas\` on the Ally. First-pass art (2026-12-23) used the Internet Archive cover.
- `shortcuts.vdf` edited while Steam was fully closed, with a byte-exact round-trip check; backup `C:\Games\BIONICLE-Challenge\shortcuts.vdf.orig`.
- Steam Input layout: configured (2026-12-24) - custom `controller_xbox360` layout for appid `2358210490` (left stick + D-pad -> WASD, A -> Enter, B -> E, LB/RB -> Q/E; see "Steam Input (gamepad)" under Controls). Published to the Steam community by the owner as **"BIONICLE Challenge - Xbox Rog Ally X"**, workshop id **3862415457** — `steam://controllerconfig/2358210490/3862415457`; layout details screenshot `configs/bionicle-challenge/steam-input/layout-screenshot.png`. KEmulator still reads the pad natively (jinput) when launched outside Steam.
- Steam rewrites `shortcuts.vdf` from memory on exit: re-edit only with Steam closed.

## Problems and fixes

| Problem | Cause | Fix |
| --- | --- | --- |
| Game opens as a small 240x320 (or 800x480) box in the top-left of a maximized window, e.g. at the "Sound?" prompt, when launched from Steam (owner capture 2026-12-24) | KEmulator 2.22.1 starts with `Maximized=true` and `SizeW=-1` / `SizeH=-1`: the startup Fit zoom (`ResizeMode=2`) runs in its `forceWindowReset` path before the window is maximized and is never recalculated, so the canvas stays at zoom 1. With `SizeW/SizeH=1280/720` the window is full screen but the startup Fit is computed on the un-clamped window under 150% display scaling (188% -> 452x602, too small) | Write `SizeW=1920`, `SizeH=1080`, `Maximized=false` (keep `ResizeMode=2`, `CanvasScale=100`; `LocationX`/`LocationY` may be `0`/`0` or the `-11`/`-11` KEmulator saves) into `kemnnx64\kemnnx64\property.txt`. The window clamps to the full 1920x1080 screen and the startup Fit computes 300% for the 240x320 preset: 720x960 canvas centered (highest Fit for this screen). Verified: direct launch and relaunch after closing window saved the same values |
| Emulator window shows the KEmnnx64 title bar, menu bar and FPS/status bar around the game; owner wants only the game (2026-12-24) | Normal windowed shell (`SWT.CLOSE|TITLE|RESIZE|MAX|MIN`) with menu bar and softkey/status labels | `FullscreenWindow=true` in `property.txt`: KEmulator creates the shell with `SWT.NONE` (borderless), removes the menu bar and excludes the status/softkey labels, and maximizes the borderless window to the full 1920x1080 screen. Startup Fit then computes 337.5% -> 810x1080 canvas centered, black pillarbox, taskbar hidden while foreground. Verified: launch, close (saves `FullscreenWindow=true`, `Maximized=true`, `SizeW=1920`, `SizeH=1080`), relaunch identical 810x1080 centered |
| KEmulator window never appears after relaunch | First-run update check / hidden main frame | Wait for the first-run "KEmulator Update" dialog and answer No; if the frame stays hidden, `ShowWindow(h, 9)` + `SetWindowPos` on `MainWindowHandle` of the java process |
| "java is not recognized" | No system Java | Use the bundled JRE 8 path (`jre8\jdk8u514-b01-jre\bin`) in the launcher |
| KEmulator exits instantly under a scheduled task | `start javaw` inside the stock `KEmulator.bat` | Launcher calls `java.exe` directly (no `start`) |
| Screen capture shows only the console, not the emulator | DWM/Direct3D window not composited into GDI captures in some frames | Capture repeatedly; the window is visible for the owner even when the capture misses it |
| Closing the black console kills the game | java.exe is a child of that console | Leave the console open (minimized); the Steam shortcut has no console at all |

## Preservation links

- Archive item: <https://archive.org/details/bionicle-challenge-j2me-preservation-pack> (live 2026-12-24 - original MIDlet JAR v1.0.2, this guide, KEmulator/Steam Input configs, covers/grid art, CHECKSUMS.txt; every file verified md5 server == local).
- Portfolio card: <https://www.anthonylzq.dev/preservation/bionicle-challenge/> (BIONICLE series 2001-2007, 7th entry after Heroes).
- Public mirror: <https://github.com/AnthonyLzq/bionicle-challenge-j2me-preservation> (this guide, configs, Steam Input layout, covers, grid art, CHECKSUMS, LICENSE).
- Feature doc: `odd/tasks/lego-bionicle-challenge-j2me-preservation.md`.
- Configs: `configs/bionicle-challenge/` (KEmulator state, Steam Input layout VDF, covers masters, grid art, README).

## Status

- Preserved locally and playable: 2026-12-23 (chain 41 lateral 2c). In-game proof: owner-confirmed, one screenshot captured.
- 2026-12-24: Steam launch path fixed - the emulator now starts borderless and full screen with only the game visible (240x320 game canvas scaled 337.5% -> 810x1080 centered, black pillarbox, no title/menu/status chrome) instead of the tiny box the owner captured on the Ally X. Fix and evidence in the Problems table + Log L10-L12.
- 2026-12-24: keyboard remapped to WASD/Enter/Q/E and a custom Steam Input layout added (left stick + D-pad = WASD, A = Enter, B = E, LB/RB = Q/E); verified with the real Steam launch (L14-L16).
- VirusTotal gate (2026-12-24): JAR SHA-256 `a1bfaec4ed375115f3bcb9a68408ec36022b65f7e1696baf1c18436c5bd8c62a` in the logged-in VT session: **0/61 vendors**, "No security vendors flagged this file as malicious" - PASSED.
- Public preservation layer live (2026-12-24): Archive.org item [bionicle-challenge-j2me-preservation-pack](https://archive.org/details/bionicle-challenge-j2me-preservation-pack), GitHub mirror [bionicle-challenge-j2me-preservation](https://github.com/AnthonyLzq/bionicle-challenge-j2me-preservation), portfolio card [bionicle-challenge](https://www.anthonylzq.dev/preservation/bionicle-challenge/).
- Pending: the 12 MyAbandonware variants (version mapping).
