[![Lumina Launcher for Windows in light and dark themes](assets/brand/cover.png)](https://j-chou-911.github.io/Lumina-Launcher/?lang=en)

<p align="center">
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=en"><strong>Website</strong></a> ·
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=en#screenshots">Launcher demos</a> ·
  <a href="https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=en">Schematics</a> ·
  <a href="https://j-chou-911.github.io/Lumina-Launcher/studio.html?lang=en">Rendering</a> ·
  <a href="docs/benchmarks.md">Benchmarks</a> ·
  <a href="docs/README.zh-CN.md">简体中文</a>
</p>

**Lumina** is a Minecraft: Java Edition launcher built with Rust and Slint. Keep each instance’s mods and settings separate, find Java automatically, download files in parallel and export modpacks. Optional extensions let you inspect and render Create schematics without starting the game.

> **Invite-only testing on Windows 11 x64.** No public downloads or sign-ups. CurseForge API access is pending. Lumina is free, with no ads or subscriptions.

Windows 10 has not been verified. The current build does not target Windows 7 or 8. No Linux build is available.

## Manage an instance

[![Installed mods and Modrinth search results side by side in Lumina](assets/screenshots/get-mods.webp)](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#get-mods)

Search Modrinth by Minecraft version and loader while keeping installed mods in view. [Choose which files to share](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#instance-files) and export a Modrinth `.mrpack` or a CurseForge-format ZIP.

[Game setup](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#new-instance) · [Java and memory](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#runtime) · [Installed mods](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#mod-list) · [Themes](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#themes)

## From schematic to PNG

<p align="center">
  <a href="https://j-chou-911.github.io/Lumina-Launcher/studio.html?lang=en">
    <img src="assets/studio/day-light.webp" width="48%" alt="Create warehouse in daylight, rendered with Light">
    <img src="assets/studio/lamps-trace.webp" width="48%" alt="The same warehouse under four local lights, rendered with Trace">
  </a>
  <br>
  <a href="https://j-chou-911.github.io/Lumina-Launcher/studio.html?lang=en">Compare Light and Trace with matching lighting</a>
</p>

[Choose extensions from **+**](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#extension-install). They load on demand. The two lighting options each require Rendering and Export, which in turn requires Blueprints.

| Official extension | What you can do |
| --- | --- |
| [Blueprints](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=en) | Browse local and CMS schematics, rotate Sable structures, inspect layers and check material counts. Open the schematic folder or refresh the list after saving in-game. |
| [Rendering and Export](https://j-chou-911.github.io/Lumina-Launcher/studio.html?lang=en) | Frame the whole build or a close-up, use an instance’s active resource packs and choose a transparent or shaded gray background. Queue PNGs up to 8K. |
| Light | Preview shadows as you adjust the lighting, then export a shaded image. |
| Trace | Preview the lighting, then render reflections, refraction and indirect light on a compatible ray-tracing GPU. Compatible packs add surface detail and glowing textures. |

Both lighting modes let you move the sun or place up to four local lights, including spotlights and tubes. Adjust their color, brightness and shadow softness.

Queue several views and leave the editor. Lumina renders them one at a time in the background while the launcher stays open. Save the finished shots you want from the queue.

## Performance

The current launcher executable is **22.23 MiB**. The four optional packages are separate. In one fresh-profile check, the launcher used **32.63 MiB** of resident memory at idle and loaded no optional modules.

In an earlier preview test on a Radeon RX 9070 XT, rotating a 248,432-face ship with eight resource packs took a median **2.80 ms** per moving preview frame with Light and **4.81 ms** in Trace preview. These timings cover the reduced-resolution preview and transfer to the launcher. They exclude display time and final rendering.

[Measurements and test conditions](docs/benchmarks.md) · [100 frames per mode](docs/measurements/preview.csv) · [Segmented download test](docs/benchmarks.md#segmented-downloads)

## Microsoft sign-in

Instance management works while signed out. Playing requires a personal Microsoft account with access to Minecraft: Java Edition. Sign in on Microsoft’s device-code page. Lumina never receives your password.

Every launch requires an online entitlement check and a matching player profile. Offline and third-party accounts are unsupported.

The batch that included Lumina’s App ID was approved. Sign-in and game launch still need to be tested with a real account.

## What this repository contains

This repository hosts the website, [web demos](assets/demo/) and [measurements](docs/measurements/). The launcher and official extensions are closed source. Their installers remain private.

AI tools make it easier to produce and repackage modified builds. Keeping official releases under a single publisher helps players verify the source of updates and know who maintains their version. We welcome independently developed extensions. A public plugin API is still in planning.

[Repository license](LICENSE) · [Launcher and extension terms](docs/rights.md) · [Third-party extensions](docs/extensions.md)

Lumina is an independent project. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.
