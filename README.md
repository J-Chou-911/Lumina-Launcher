# Lumina

**A free Minecraft Java Edition launcher for Windows** · [Explore the website](https://j-chou-911.github.io/Lumina-Launcher/) · [简体中文](#简体中文)

Lumina puts your installed mods and the download catalog side by side. Compare a project with what you already have, try an older compatible release or update several mods without leaving your instance.

Built in Rust with a native interface in English and Simplified Chinese. **Always free.** No ads, subscriptions or paid features. A small, invitation-only beta is in preparation.

## Microsoft sign-in and game access

Manage instances, mods, resource packs, modpacks and blueprints without signing in. To play, use a personal Microsoft account with access to Minecraft: Java Edition. Enter the device code on Microsoft’s website. Lumina never asks for your Microsoft password.

Before each launch, Lumina verifies your Java Edition entitlement and player profile online. If verification fails or the service is unreachable, the game stays closed. Offline accounts, third-party sign-ins and custom skins cannot authorize play.

**Integration status**

Lumina has registered its own Microsoft application. We have yet to submit the application for Minecraft Java Edition API access, and access has not been approved. End-to-end sign-in and gameplay testing is pending.

## A light footprint

| Local Windows measurement | Result |
| --- | ---: |
| Launcher executable, without the optional Create extension | 19.76 MiB |
| Launcher working set shortly after startup | 27.81 MiB |
| Time to a responsive launcher window | 47 ms |
| Java rescan with an empty Lumina detection cache | 112 ms |

These are measurements on one Windows PC, not limits or speed guarantees. Startup figures are medians of nine runs with an empty launcher profile and no game running. The Java scan found five runtimes in each of nine trials with an empty detection cache. A repeat scan took 108 ms at the median. Detection checks runtime locations across fixed drives and can use NTFS indexing where permitted. It does not open every file. [Measurement details](https://j-chou-911.github.io/Lumina-Launcher/#measurements)

## From a single mod to a complete pack

- **Compare before installing.** Search and download from Modrinth and CurseForge in the same view, filtered by the instance’s Minecraft version and loader. Open the original project page or the MC百科 entry when available.
- **Choose the version.** Enable or disable individual mods, install updates in parallel, or switch back to a compatible older build.
- **Download in parallel.** Lumina selects routes, resumes supported transfers and splits eligible files into concurrent range requests when the server supports them.
- **Share a setup.** Export a CurseForge ZIP with `manifest.json` or a Modrinth `.mrpack` with `modrinth.index.json`. Matched files can be referenced in the manifest. Review local overrides and permissions before sharing.
- **Keep worlds separate.** Choose a game directory, Java runtime, memory budget and loader per instance. Launch diagnostics highlight missing dependencies and version conflicts.
- **Choose a theme.** Light, Dark and OLED Black share a synchronized transition. Switching back to Light is deliberately slower. Lumina can also follow Windows.

Lumina does not yet have a dedicated CurseForge API key. CurseForge search and downloads require authorized access. The intended workflow respects author distribution choices, links to original project pages and limits redundant requests.

## Everything is a plugin

Specialized tools load on demand inside Lumina. The first extension in development is a **Create schematic library**.

**Inspect a build before opening the game.** This off-road chassis contains 67 blocks and two entities. The English interface keeps the original schematic and instance names.

![Lumina showing 911的丐版越野车底盘--第二代fix in the library](chassis.png)

| A warehouse with 2,952 blocks | Browsing the CMS catalog |
| --- | --- |
| [![911的急急仓库第二代--包壳](warehouse.png)](warehouse.png) | [![555刷铁机 9600铁锭/h by 涵涵子](cms.png)](cms.png) |

[View all three screenshots at full size](https://j-chou-911.github.io/Lumina-Launcher/#screenshots)

Browse local and instance libraries, search the CMS schematic catalog, rotate a build in 3D, inspect it layer by layer and check materials before adding it to an instance. The tool can preview Sable structures and convert supported Create fields between Minecraft 1.20.1 and 1.21.1 on a copy. Some add-on models are approximate. Recovering missing filters, frequencies or logistics channels requires a matching reference schematic.

## 简体中文

Lumina 是使用 Rust 开发的 Windows 原生 Minecraft Java 版启动器，支持简体中文和英文。**永久免费，无广告、订阅或付费功能。** 项目正在筹备小范围邀请测试。

### 微软登录与游戏权限

管理实例、模组、资源包、整合包和蓝图无需登录。启动游戏需要拥有 Minecraft Java 版权益的个人微软账户。请在微软官网输入设备码并完成授权，Lumina 不收集微软账户密码。

每次启动前，Lumina 都会在线核验 Java 版权益和玩家档案。验证失败或无法连接服务时，游戏不会启动。离线账户、第三方登录和自定义皮肤均无法用于启动游戏。

**接入进展**　Lumina 已注册自有微软应用。Minecraft Java 版 API 接入尚未提交审核，也尚未获批。实际登录并进入游戏的完整流程仍待验证。

### 主要功能

- **轻量启动**　主程序 19.76 MiB。本机空配置测试中，启动后工作集约 27.81 MiB，窗口就绪中位数为 47 毫秒。清空 Java 探测缓存后，跨固定磁盘识别 5 套 Java 的中位数为 112 毫秒。实际速度受系统权限、硬件与目录结构影响。
- **左右对照**　左侧管理实例已有模组，右侧按游戏版本和加载器检索和下载 Modrinth 与 CurseForge 资源。支持批量更新、切换兼容历史版本，已匹配的条目可直达原项目与 MC 百科。CurseForge 联网功能需要有效授权，Lumina 尚未取得专用密钥。
- **下载与导出**　支持线路优选、多文件并发、分片下载和断点续传，也能导出 CurseForge 清单 ZIP 与 Modrinth 的 .mrpack 整合包。发布前请检查本地覆盖文件和分发权限。
- **独立实例**　按实例设置游戏目录、Java、加载器和内存，排查缺失依赖与版本冲突。浅色、深色和 OLED 纯黑三种主题柔和过渡，也可跟随系统。
- **一切皆插件**　首个开发中的扩展是[机械动力蓝图库](https://j-chou-911.github.io/Lumina-Launcher/#screenshots)。支持本地与实例蓝图管理、CMS 检索、三维分层预览、材料统计和导入实例，也可预览 Sable 结构。已支持的字段可在副本上跨版本转换。部分附属模型采用近似显示，修复缺失的物流频道、红石频率或过滤信息需要匹配的参考蓝图。

## Project status

This repository contains the project website and documentation. Launcher source code and test builds are private.

Lumina is an independent project. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft. Lumina is not affiliated with CurseForge, Modrinth or the Create team.
