[![Lumina Launcher for Windows in Light and Dark themes](assets/cover.png)](https://j-chou-911.github.io/Lumina-Launcher/?lang=en)

<p align="center">
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=en"><strong>Website</strong></a> &nbsp;·&nbsp;
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=en#screenshots">Interface tour</a> &nbsp;·&nbsp;
  <a href="docs/R59.md">Benchmarks</a> &nbsp;·&nbsp;
  <a href="docs/README.zh-CN.md">简体中文</a>
</p>

**Lumina** is a lightweight, native Windows launcher for Minecraft: Java Edition. Each instance keeps its own game directory, loader, Java runtime and memory settings. Optional tools integrate into the launcher as plugins.

Built with Rust and Slint for Windows x64. Available in English and Simplified Chinese. Lumina is free, with no ads or subscriptions. An invitation-only beta is in preparation. There’s no public download yet.

## The launcher

The [Play page](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#instances) shows the selected instance and its launch controls. Open **Manage** to check the loader, adjust the game’s memory allocation or go straight to the instance folders.

| [Instance settings](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#runtime) | [Launcher preferences](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#preferences) |
| :--- | :--- |
| [![Memory, Java and loader settings for a NeoForge instance](assets/screenshots/runtime.webp)](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#runtime) | [![Launcher appearance and launch preferences](assets/screenshots/preferences.webp)](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#preferences) |
| [Game version and loader](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#new-instance) · [Instance files](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#instance-files) | [Light, Dark and OLED Black](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#themes) |

**[Get mods](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#get-mods)** opens Modrinth beside the installed list. The two searches work independently, with online results filtered by Minecraft version and loader. The [recordings](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#content) use two real 1.21.1 instances with 224 and 106 mods.

Lumina exports CurseForge ZIP and Modrinth `.mrpack` files. CurseForge search and downloads require authorized access. Lumina doesn’t have a dedicated CurseForge API key yet.

## Performance

| R59 standard build | Measured on Windows x64 |
| :--- | ---: |
| Executable size | 19.79 MiB |
| Time to a responsive window, empty profile | 48.34 ms |
| Working set on Play, two instances | 32.94 MiB |
| Working set with 224 mods listed | 39.76 MiB |

Startup is the median of 25 launches. The two memory figures are medians of seven runs each on the same PC, with Minecraft closed. [Test conditions, CPU time and raw measurements →](docs/R59.md)

## Everything is a plugin

The launcher handles installation, configuration and game startup. The **+** menu is for optional tools. Once installed, a plugin has its own entry in the top bar and loads when opened.

**Create schematics** is the first plugin in development. It uses resources from the selected instance to display [Create builds by layer](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=en#create) and [Sable structures in their saved positions](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=en#sable). The standard launcher runs without it.

[Plugin installation](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#extension-install) · [Interactive preview](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=en) · [CMS catalog](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=en#cms)

## Microsoft sign-in

You can manage instances and schematics while signed out. Playing requires a personal Microsoft account with access to Minecraft: Java Edition. Authorization takes place on Microsoft’s device-code page. Lumina never receives your password.

Before every launch, Lumina checks your game entitlement and player profile online. Launch is blocked if the service is unreachable, the profile doesn’t match or the check fails. Offline and third-party accounts are unsupported.

**15 December 2026** · Lumina’s Microsoft app is registered. The request for Java Edition API access has been submitted. [Approval and end-to-end gameplay testing are pending.](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#sign-in)

---

This repository contains the website, [documentation](docs/) and [demo media](assets/). Launcher source and test builds remain private.

Lumina is an independent project. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft. Lumina is unaffiliated with CurseForge, Modrinth and the Create team.
