---
title: "Space Crusade (PC/DOS, 1992)"
pubDate: '2026-12-13T02:48:54Z'
description: "Two-path preservation for Gremlin's 1992 Warhammer 40,000 strategy game: manual word check via the verbatim transcription, or the check-removed build for handhelds."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["Gremlin engine","1992"]
---
# Space Crusade (PC/DOS, 1992) — working configuration

**Engine:** Gremlin in-house DOS engine · **Tested on:** ROG Ally X, Windows 11, DOSBox Staging 0.83.1 · **Playable: yes** (with a documented per-boot bypass of the manual word check)

## Source used

Primary verified source, the [Space Crusade PC Preservation Pack](https://archive.org/details/space-crusade-pc-preservation-pack) on Archive.org. Files are release-order prefixed `01_`..`06_` so the alphabetical listing sorts chronologically. Every file's server-side MD5 equals the local MD5 of the preserved copy, and the item's `CHECKSUMS.txt` (SHA-256, generated from the prefixed filenames) verifies with `shasum -a 256 -c CHECKSUMS.txt`.

<div class="compact-table">

| File | SHA-256 | Role |
|---|---|---|
| [`01_Space-Crusade_DOS_EN_Original-Distribution.zip`](https://archive.org/download/space-crusade-pc-preservation-pack/01_Space-Crusade_DOS_EN_Original-Distribution.zip) | <details class="hash"><summary title="2836fcba530cedbe9eb9de10d1eb605ea4fb3744b16adececa4b49bf44d32495"><code>2836fcb</code></summary><code class="hash-full">2836fcba530cedbe9eb9de10d1eb605ea4fb3744b16adececa4b49bf44d32495</code></details> | Verified original distribution (MyAbandonware), keeps the manual word check |
| [`02_Space-Crusade_Manual_DOS_EN_Scan.pdf`](https://archive.org/download/space-crusade-pc-preservation-pack/02_Space-Crusade_Manual_DOS_EN_Scan.pdf) | <details class="hash"><summary title="577646a0f10f881359b9bf6a58848be320d76167039a58c3343f1c2a9280ed18"><code>577646a</code></summary><code class="hash-full">577646a0f10f881359b9bf6a58848be320d76167039a58c3343f1c2a9280ed18</code></details> | Scanned EN manual (word-lookup source for Path A) |
| [`03_Space-Crusade_Text-Configs.zip`](https://archive.org/download/space-crusade-pc-preservation-pack/03_Space-Crusade_Text-Configs.zip) | <details class="hash"><summary title="ae39b5b40060185239e3d7f1d2798f5b5ded516aad9eb7467120ed74add393ae"><code>ae39b5b</code></summary><code class="hash-full">ae39b5b40060185239e3d7f1d2798f5b5ded516aad9eb7467120ed74add393ae</code></details> | DOSBox text configs (throttle + fullscreen, web API, launcher) |
| [`04_Space-Crusade_Guides-and-Manual-Transcription.zip`](https://archive.org/download/space-crusade-pc-preservation-pack/04_Space-Crusade_Guides-and-Manual-Transcription.zip) | <details class="hash"><summary title="5db9dafde38a02727644292bc1888f2d7cab2b2884c8bb3eebc89179c385bfd2"><code>5db9daf</code></summary><code class="hash-full">5db9dafde38a02727644292bc1888f2d7cab2b2884c8bb3eebc89179c385bfd2</code></details> | Two-path guide + verbatim manual transcription (39/39) + Steam Input layout |
| [`05_Space-Crusade_Manual-Check-Removed-Build.zip`](https://archive.org/download/space-crusade-pc-preservation-pack/05_Space-Crusade_Manual-Check-Removed-Build.zip) | <details class="hash"><summary title="19869349a003f07e58be18cd670d1e34996dffc30097919924d929bfae1ae08b"><code>1986934</code></summary><code class="hash-full">19869349a003f07e58be18cd670d1e34996dffc30097919924d929bfae1ae08b</code></details> | Playability restoration: pristine rebuilt binary + watcher + configs (the check depends on a lost printed manual; ships inside this pack alongside the original distribution) |
| [`06_Space-Crusade_Team-Type-Once-Build.zip`](https://archive.org/download/space-crusade-pc-preservation-pack/06_Space-Crusade_Team-Type-Once-Build.zip) | <details class="hash"><summary title="4b8c4566731ccad4dd65b684d157f368ce7d4a5c8cd9563d7c507f651264989b"><code>4b8c456</code></summary><code class="hash-full">4b8c4566731ccad4dd65b684d157f368ce7d4a5c8cd9563d7c507f651264989b</code></details> | Standalone variant for PC/laptop: rebuilt binary with every table answer = TEAM; type TEAM at the check and it always matches. No manual lookup, no watcher, no web API |

</div>

Preserved in [`space-crusade-pc-preservation`](https://github.com/AnthonyLzq/space-crusade-pc-preservation) (guides, configs, Steam Input layout) and mirrored on [Archive.org](https://archive.org/details/space-crusade-pc-preservation-pack). The patched binaries and the watcher ship ONLY inside the item (`05_` bypass kit, `06_` type-TEAM build) — never on GitHub, never as separate files.

Companion verified copies (alternative sources, same game): archive.org items [`msdos_Space_Crusade_1992`](https://archive.org/details/msdos_Space_Crusade_1992) (ZIP MD5 `8b7a8a9e496ae04e0e13790ae82e50a7`; bundles the CD image `cd/SPACE.ccd/.cue/.img/.sub` and a restructured loader) and [`space-crusade-dos-cd-version`](https://archive.org/details/space-crusade-dos-cd-version) (`CRUSADE.zip` + `CRUSADE_CD.zip`). Both keep the manual word check.

## Install (ROG Ally X)

- DOSBox Staging 0.83.1 (winget).
- Game files at `C:\Games\W40K-DOS\space-crusade\space-crusade\`.
- `cycles750.conf`: `[cpu]` `cycles = fixed 750`.
- `SCSTRT.BAT`: `space.exe` — **no CRACK.COM and no moslo** (see Problems table).
- Steam: Non-Steam Game shortcut pointing at the compiled wrapper `C:\Games\W40K-DOS\SC-STEAM.exe` (built with the OS-bundled csc.exe from SC-STEAM.cs; starts the auto-patch watcher hidden + DOSBox with both confs + SCSTRT.BAT — Launch Options field stays EMPTY). Steam Add Non-Steam only accepts .exe, hence the compiled wrapper.
- Desktop clipboard helper: `Copiar-Space-Crusade.bat` (copies the exact Launch Options string).

## Steam Input (handheld controls)

> **External controller (PS3):** layouts are saved per controller, so select this one for the PS3 pad as well. Setup and button names: [Playing with a PS3 controller](/preservation/external-controller-ps3/).

Layout `Space Crusade - Xbox Rog Ally X` installed at
`Steam Controller Configs\183995317\config\space crusade\b05-1b4c-af78bb5.vdf`
(source: [space crusade - xbox rog ally x_0.vdf](/steam-layouts/space%20crusade%20-%20xbox%20rog%20ally%20x_0.vdf)).

A = Enter · B = Escape · X = left click · Y = right click · right pad = mouse · left stick = WASD. Select it in Steam → the game → Controller settings → browse configs. Menus and the game board are mouse-driven; the word check is typed with the on-screen keyboard.

## The manual word check — two ways to play

The 1992 copy protection asks for a random manual word at every boot (deterministic within a session; three wrong answers make the game exit). The bundled `CRACK.COM` is inert: running it changes nothing (`fc /b` byte-identical `SPACE.EXE` before/after). Pick your path:

### Path A — manual word check (any PC / laptop, zero modifications)

1. Launch normally. Required DOSBox config: `cycles = fixed 750` (moslo breaks keyboard input; high cycles break the intro).
2. At `PLEASE TYPE IN THE WORD`, the game shows a 4-digit reference. Look it up in the verbatim manual transcription ([space-crusade-manual-en.md](https://github.com/AnthonyLzq/space-crusade-pc-preservation/blob/main/preservation-guides/space-crusade-manual-en.md), 39/39 pages, word-lookup geometry preserved) or the scanned PDF.
3. Type the word (uppercase) + Enter. Wrong answers are not penalized, but three wrong ones quit the game — double-check the page before typing.

Known table words include: JUMP FIVE FORCE BOLT SIZE ROLE TEAM HAND REACH LIFE BADGE MUST ONE FIRE MAP DOOR DICE ROLL MAKE LINE FOUR BLAST SPOT CLAW SCORE TYPE DATE ORDER WITH CLOSE WISH PACK MIND FIND EMBLEM ARROW VIEW GREEN PLAN TURN ICON SCAN HIGH FACES PANEL PRIOR WALLS DOWN TIMES.

### Path A2 — type-TEAM-once build (PC / laptop, no watcher)

A middle variant: a rebuilt binary where every answer in the word table is `TEAM`. At the check, type `TEAM` + Enter — the match is guaranteed regardless of the displayed reference. No manual lookup, no watcher, no web API. Ships as `06_Space-Crusade_Team-Type-Once-Build.zip` inside the item (copy the included `space.exe` over the game's `space.exe`, keep the original as `space-ORIGINAL.exe`). On the Ally it is installed as `SCTEAM.EXE` behind the "Space Crusade (TEAM)" shortcut.

Technical note: the word-check code is written at runtime by the game (the shipped binary carries zeros at the five sensitive bytes). This variant is reconstructed with the input-gatherer call restored, the fail-branch neutralized, and the all-TEAM table — so the check screen appears, accepts typing, and cannot fail.

### Path B — compiled no-check build (Steam Deck / ROG Ally X / handheld PCs)

`space.exe` on the Ally is a **rebuilt, unpacked pristine build** of the game. Because the check is runtime-encrypted inside the packed binary, the fix is **two stages**: the rebuilt binary plus **watcher v9** (a 0.5 s signature poll that NOPs the 5 check bytes the moment the game decrypts them, then auto-Enters). No typing, ever; the web API (already enabled in `webserver-on.conf`) is what the watcher talks to.

- The shipped binary is **RNC-packed** (Rob Northen Compression, ProPack decompression stub): only the stub is plaintext in the file, and the game text lives in runtime-loaded language files (`ENGLISH.BIN`/`FRENCH.BIN`/`GERMAN.BIN`) — this is why string searches on the EXE found nothing and the packer looked "custom".
- The check routine sits in the unpacked image at `0x1A3:0xB5AB-0xB69B`: it picks a random entry (`timer RNG × 12` + language block base), draws the 4-digit manual reference, waits for a typed word (beep per key, Enter to finish, 3 attempts max), compares 8 chars against `entry+4`, and on exhaustion restores the INT hooks and **exits the game** (`mov ax,4C00h / int 21h`) — the "crash" seen when the manual word failed three times.
- **ANTI-TAMPER DISCOVERED: the check code is ENCRYPTED in the binary.** The packer stores the check bytes as zeros and the game decrypts them at runtime when the check state is entered (the pristine decoded image shows `00 00 00` at `0xB673`; a live run shows `E8 CC E4`). A disk-only patch cannot kill the check without patching the unknown decryptor.
- The bypass is therefore **two-stage** (both automated): (1) the compiled pristine build (`SPACE-BYPASS4.EXE`, md5 `5e8eeb54d1d64fbc17414fe5571b4a9e`) — the image recovered from a stub-halted dump (the original `SPACE.EXE` patched at file `0x198` with `EB FE 90` so the ProPack stub loops forever right after decode+relocations; that RAM snapshot is the pristine, pre-init image — rebuilding from a mid-session dump corrupts the game's buffer list and state and produces "THERE IS INSUFFICIENT MEMORY FOR THE PROGRAM"); and (2) **watcher v9** (`inject-definitive.ps1`): polls the decrypted signature (`E8 CC E4` at `0xD0A3` + `75 0A` at `0xD0B6`) every 0.5 s, NOPs the 5 bytes the moment the game decrypts the check, then writes the Enter scancode slot (`0x1345A`=1, released to 0 after) so the already-entered word-gatherer exits and the patched compare passes. Zero user input.
- The rebuild (`SPACE-BYPASS3.EXE`, md5 `83542a296ca0390d4d4e0017a68902e2`, 118,720 bytes): the decoded image was recovered from an emulated-RAM dump (the load module spans `[0x1A30, 0x1E830)` = 118,272 bytes), the stub's private relocation table (`lm 0x292-0x42A`, 102 fixups, format `[count][segment word][cumulative offset bytes]`) was parsed, de-relocated (delta `0x1A3`), the 5-byte patch applied, and a standard MZ EXE built: entry `0000:B430`, stack `1ED4:0190`, standard relocation table. DOS loads it at the same position the packed original did, so the memory state is byte-identical to the verified live run.
- Installed on the Ally as `space.exe`; the packed original kept as `space-ORIGINAL.exe` (md5 `355a5a4c06867751159dba277d51837a`). Local masters: `~/Downloads/sc-1992-staging/ours/` (`SPACE-BYPASS4.EXE` = the installed build, `SPACE-STUBLOOP.EXE` = the pristine-dump probe, `SPACE.EXE` = the untouched packed original).
- Verified live: the pristine build boots past the old "insufficient memory" failure, reaches the init, and the watcher chain (SC-STEAM.exe → watcher v9 → dosbox) is in place for the runtime check-kill. An unattended headless instance exits at the intro timeout without input (by design); player flow: **Play → attract/intro → any key → the watcher auto-kills the decrypted check and auto-Enters → main menu. Never type a word.** A sub-second flash of the check screen between decryption and the watcher's patch is possible and harmless.

### Fullscreen

`cycles750.conf` carries both the CPU throttle and the display mode:

```ini
[cpu]
cycles = fixed 750

[sdl]
fullscreen = true
aspect = true
```

The game boots straight to fullscreen (proper 4:3 aspect on widescreen panels); `Alt+Enter` toggles windowed/fullscreen at any time.

### Steam lifetime (the X STOP fix)

Steam's overlay kept the stop button active after closing because the old wrapper (`SC-STEAM.exe` v3, source lost) outlived dosbox. The rewritten wrapper (v2, source in `SC-STEAM2.cs`, compiled on-target with the OS-bundled `csc.exe`) launches the watcher hidden, then dosbox **as a direct child**, and blocks on its exit — Steam sees a clean stop the moment the game closes. The old binary is kept as `SC-STEAM-v3-backup.exe`. Verified: killing dosbox kills the wrapper within one poll cycle.

### Unpacked image map (from live RE, 2026-12-12)

- Load layout at 750 cycles: PSP `0x1930`, code segment `0x1A3` (`0x1A30`), game data segment `0x0E8A` (`0xE8A0`), stack `0x2077`. Entry `0x1A3:0xB430`.
- Keyboard: custom INT 09 handler at `0x1A3:0x9771` fills a 128-slot scan-code queue at `DS:0x4B9E` (keydown=1, keyup=0; the game never clears slots itself). Char scanner at `0x95EB` returns `XLAT[scancode]` (XLAT at `DS:0x4C38`; `XLAT[0x1C] = 0x0D` = Enter). Writing `1` into a queue slot is indistinguishable from a real keypress; write `0` afterwards to release it.
- Answer data: language blocks loaded from `ENGLISH.BIN`/etc. at runtime into the BSS; entries are 12 bytes (4 reference bytes + 8-char space-padded word); the compare reads `entry+4` through a runtime pointer at `DS:0x4B7B`, so static table addresses patched at the wrong offsets are ignored.

### Historical runtime-patch procedures (superseded, kept for the record)

Earlier bypasses patched live emulated memory through DOSBox Staging's web API (`webserver_enabled = on`, `127.0.0.1:8086`): the answer-table patch (64 entries × 12 bytes at the then-assumed `0x14692`, all words set to `TEAM    `), the working-copy patch at `0x14AEE`, and the auto-typer `SC-Type.exe` (SendInput with `KEYEVENTF_SCANCODE`, the game's own XT scan codes T=0x14 E=0x12 A=0x1E M=0x32 Enter=0x1C). Final runtime form: watcher v8 (`inject-definitive.ps1`) applied the same 5-byte code patch in emulated RAM after every boot — verified end-to-end (the CPU left the check with zero input). All of this is superseded by the compiled build; the mechanics above remain the reference for the queue/scanner/relocation layout.

Known table words include: JUMP FIVE FORCE BOLT SIZE ROLE TEAM HAND REACH LIFE BADGE MUST ONE FIRE MAP DOOR DICE ROLL MAKE LINE FOUR BLAST SPOT CLAW SCORE TYPE DATE ORDER WITH CLOSE WISH PACK MIND FIND EMBLEM ARROW VIEW GREEN PLAN TURN ICON SCAN HIGH FACES PANEL PRIOR WALLS DOWN TIMES.

## Problems and fixes (end-to-end)

| Problem | Cause | Fix |
|---|---|---|
| DOS console opens; game never starts from Steam | Steam non-Steam shortcuts store the Exe with EMPTY LaunchOptions | paste the full argument string in Steam → Properties → Launch Options |
| `mount c` refused; game dir invisible to DOS | Staging PATH semantics auto-mount the parent as C:, and DOS 5 cannot see LFN-only dirs | put the launcher bat INSIDE the game dir and pass that path to dosbox directly |
| Keyboard dead in-game (typed keys never register) | `moslo /25` PIT hack breaks input under DOSBox | remove moslo; throttle with `cycles = fixed 750` instead |
| Intro renders black, unskippable | timing-dependent intro loops break at high cycles | fixed 750 cycles |
| Lines with `2>&1` silently fail inside DOS bats | Staging shell does not support stderr redirection | plain `>` redirection only |
| `dir /x` illegal switch | not implemented in the Staging shell | verify short names via the memory API instead |
| Word check every boot | 1992 manual protection; bundled crack inert | live-patch bypass above; verbatim manual transcription as the fallback word service |
| `ReadProcessMemory` fails (err=203) from a scheduled task | task token + P/Invoke SIZE_T marshalling | use DOSBox Staging's web API (HTTP) instead |
| Game exits after 3 wrong manual words | the check routine's 3-attempt limit ends with `mov ax,4C00h / int 21h` | the compiled build (check removed at the source) |
| String searches on `SPACE.EXE` found nothing — looked like an unknown custom packer | the file is RNC-packed; the text lives in runtime-loaded language files | ProPack stub identified; the image recovered from an emulated RAM dump and rebuilt as a standard EXE |

## Manual

Verbatim transcription draft: [`space-crusade-manual-en.md`](https://github.com/AnthonyLzq/space-crusade-pc-preservation/blob/main/preservation-guides/space-crusade-manual-en.md) — 39/39 pages, one markdown line per printed line (word-lookup geometry preserved), original typos preserved verbatim. Printed↔PDF-index map documented in its header (always verify the page footer).

## Status

Playable: yes — owner-verified 100% end-to-end (Play → fullscreen → intro → any key → menu, zero typing). Word check: bypassed via the two-stage solution — pristine compiled build installed as `space.exe` (the packed original kept as `space-ORIGINAL.exe`) + watcher v9 in the `SC-STEAM.exe` chain (required: the check is runtime-encrypted). Replica status: GitHub repo live (space-crusade-pc-preservation), Archive.org item live and md5-verified (space-crusade-pc-preservation-pack), portfolio card wired pending owner deploy. Path A2 (type-TEAM-once build) shipped and owner-verified: installed as `SCTEAM.EXE` behind the "Space Crusade (TEAM)" shortcut, ships as `06_` in the item. Optional follow-up: a layout PNG for the card.
