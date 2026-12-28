---
title: "Playing with a PS3 controller (DualShock 3)"
pubDate: '2026-12-28T12:00:00Z'
description: "DualShock 3 on the ROG Xbox Ally X: two free drivers, button names, the per-controller Steam Input step and the play-test status of each game."
author: 'AnthonyLzq'
layout: '../../layouts/GuideLayout.astro'
tags: ["Controllers","DualShock 3"]
---
# Playing with a PS3 controller (DualShock 3) on the ROG Xbox Ally X

The DualShock 3 works wirelessly with two free drivers. Windows sees it as an Xbox pad, so
the layouts in these guides work unchanged once they are assigned to this second controller.

## Connecting to the ROG Xbox Ally X

### First time: drivers and pairing

| Component | Tested version | Official source |
|---|---|---|
| .NET Desktop Runtime 10 (x64), needed by DsHidMini | 10.0.16 | <https://dotnet.microsoft.com/download/dotnet/10.0> |
| BthPS3 (Bluetooth driver) | 3.2.1 | <https://github.com/nefarius/BthPS3/releases> |
| DsHidMini (controller driver, XInput mode) | 3.28.0 | <https://github.com/nefarius/DsHidMini/releases> |

1. Create a Windows restore point.
2. Install them in the order of the table. No reboot was needed on the Ally X.
3. Connect the controller once with a USB cable to pair it, then unplug it and press **PS**.

DsHidMini targets original Sony controllers; many clones do not work.

### Every session

1. Open **Command Center** and turn off **Embedded Controller**. The Ally's own buttons stop
   working until you turn it back on.
2. Press **PS** to connect the DualShock 3.
3. Start the game from Steam.

With the Embedded Controller on, the DualShock 3 is player 2 and most games only listen to
player 1. If it still acts as player 2, reconnect it: hold **L1 + R1 + PS** for one second to
turn it off, then press **PS**. It also turns itself off after 5 minutes idle.

## Button names

| In the guides | On the DualShock 3 |
|---|---|
| A | Cross |
| B | Circle |
| X | Square |
| Y | Triangle |
| LB / RB | L1 / R1 |
| LT / RT | L2 / R2 |
| View | SELECT |
| Menu (☰) | START |
| Xbox button | PS |

The DualShock 3 has no back paddles.

Windows may show "Game Bar is using the Xbox button on your controller". It only concerns
the **PS** button; every other button keeps working.

## Steam Input layouts are saved per controller

A layout chosen for the Ally's pad does **not** apply to the PS3 pad, which gets a generic
template instead. With the PS3 pad connected, open the game's controller settings in Steam
and select the same layout once.

Copying a `.vdf` file into the Steam folder is not enough either: Steam Input must be enabled
on the shortcut **and** the layout selected.

## Game status (2026-12-28)

| Game | How it reads the pad | PS3 pad |
|---|---|---|
| Claw | Steam Input layout | Play test passed |
| Harry Potter 2, 3, 4 | Steam Input layout | Layout loads; play test pending |
| Tarzan, Hercules | Steam Input layout | Layout loads; play test pending |
| Madagascar, Crazy Taxi, Oni, Space Crusade | Steam Input layout | Layout loads; play test pending |
| BIONICLE Challenge, Heroes, The Game, LOMN (rebuilt) | Steam Input layout | Layout loads; play test pending |
| Harry Potter 1 (HPEngine), 5, 6, 7 Part 1 and 2 | Native gamepad, no layout | Not tested yet |
| BIONICLE (GBA titles) | Native gamepad, no layout | Not tested yet |
| Space Hulk | Mouse | No controller layout |

"Layout loads" means Steam's log shows the game's own layout being applied to the PS3 pad.
