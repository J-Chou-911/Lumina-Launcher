[![Lumina Launcher for Windows in Light and Dark themes](assets/brand/cover.png)](https://j-chou-911.github.io/Lumina-Launcher/?lang=en)

<p align="center">
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=en"><strong>Website</strong></a> &nbsp;·&nbsp;
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=en#screenshots">Demos</a> &nbsp;·&nbsp;
  <a href="docs/benchmarks.md">Benchmarks</a> &nbsp;·&nbsp;
  <a href="docs/README.zh-CN.md">简体中文</a>
</p>

**Lumina** is a lightweight, full-featured Minecraft: Java Edition launcher for Windows x64. Built with Rust and Slint, it includes segmented downloads, Java discovery and modpack tools. Optional plugins load on demand.

**Free, no ads or subscriptions.** A private beta is in preparation. No public download yet.

## Performance

| Executable | Window ready | Java discovery | Rescan 224 indexed mods |
| ---: | ---: | ---: | ---: |
| **19.8 MiB** | **48 ms** | **112 ms** for 5 runtimes | **2.9 ms** |

| Launcher activity | Working set |
| :--- | ---: |
| Home with two instances | 32.9 MiB |
| Browsing 224 installed mods | 39.8 MiB |
| Downloading in 16 parallel streams, local test | 41.7 MiB |
| Previewing a Sable structure with the Create plugin | 46.2 MiB |

**Segmented downloads** reached **135.4 MiB/s** against **8.1 MiB/s** for one stream in a local test with a per-connection limit. One real-world download was reported at about **33 MB/s** with **88 MB** of launcher memory in use.

[Conditions and raw data](docs/benchmarks.md) · Medians on one Windows PC, excluding the game. The online observation is separate.

## Mods and modpacks

[![Installed mods beside a Modrinth search in Lumina](assets/screenshots/get-mods.webp)](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#get-mods)

Search Modrinth alongside the installed list, filtered by game version and loader. [Export a selection of instance files](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#instance-files) as a Modrinth `.mrpack` or CurseForge ZIP.

[Game setup](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#new-instance) · [Java and memory](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#runtime) · [Installed mods](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#mod-list) · [Themes](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#themes)

## Everything is a plugin

[Install a plugin](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#extension-install) from the **+** menu. It gets a tab of its own and loads when you open it. [Create schematics and Sable structures](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=en) are part of the first optional plugin, currently in development.

## Microsoft sign-in

Instance management works while signed out. Playing requires a personal Microsoft account with access to Minecraft: Java Edition. Sign in on Microsoft’s device-code page. Lumina never receives your password.

Every launch requires an online entitlement check and a matching player profile. Offline and third-party accounts are unsupported.

**API status** · The batch that included Lumina’s App ID was approved. Sign-in and game launch still need to be tested with a real account.

---

This repository contains the website, [measurements](docs/measurements/) and [web demos](assets/demo/). The launcher source and builds are private.

Lumina is an independent project. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.
