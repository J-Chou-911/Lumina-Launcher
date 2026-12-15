[![Lumina 启动器的浅色与深色主窗口](../assets/brand/cover.png)](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN)

<p align="center">
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN"><strong>官网</strong></a> &nbsp;·&nbsp;
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#screenshots">界面演示</a> &nbsp;·&nbsp;
  <a href="benchmarks.md#简体中文">测试数据</a> &nbsp;·&nbsp;
  <a href="../README.md">English</a>
</p>

**Lumina** 是一款用 Rust 和 Slint 开发的 Windows x64 原生 Minecraft Java 版启动器。内置分片下载、Java 扫描和整合包工具，可选插件按需加载。

**永久免费，无广告和订阅。** 邀请测试筹备中，暂未开放下载。

## 性能

| 主程序大小 | 启动至窗口响应 | 跨盘识别 5 套 Java | 重扫 224 个模组（有索引） |
| ---: | ---: | ---: | ---: |
| **19.8 MiB** | **48 ms** | **112 ms** | **2.9 ms** |

| 使用场景 | 启动器内存占用 |
| :--- | ---: |
| 首页，两个实例 | 32.9 MiB |
| 浏览 224 个模组 | 39.8 MiB |
| 本机 16 路分片下载 | 41.7 MiB |
| 启用插件预览 Sable 结构 | 46.2 MiB |

**分片下载** · 本机对每条连接限速，单流为 **8.1 MiB/s**，16 路并行为 **135.4 MiB/s**。一次实际下载中，用户观察到速度约 **33 MB/s**，启动器内存占用约 **88 MB**。

[测试条件与原始数据](benchmarks.md#简体中文) · 本机数据取多次测试的中位数，只统计启动器进程。实际下载记录单列。

## 模组与整合包

[![左侧为实例中已安装的模组，右侧为 Modrinth 搜索结果](../assets/screenshots/get-mods.webp)](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#get-mods)

分屏浏览已安装的模组和 Modrinth 搜索结果，按游戏版本与加载器筛选。[勾选实例文件](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#instance-files)，导出 Modrinth `.mrpack` 或 CurseForge ZIP。

[游戏安装](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#new-instance) · [Java 与内存](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#runtime) · [模组列表](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#mod-list) · [主题](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#themes)

## 一切皆插件

从顶部「+」[安装插件](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#extension-install)，打开对应标签页时才加载。首个可选插件[机械动力蓝图库](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=zh-CN)正在开发中，支持分层预览和 Sable 物理结构查看。

## Microsoft 登录

未登录也能管理实例。启动游戏需要拥有 Minecraft Java 版使用权的个人 Microsoft 账户。设备码授权在微软页面完成，Lumina 不接收密码。

每次启动都在线核验游戏权益与玩家档案。断网、身份不符或核验失败时无法启动。不支持离线账户和第三方账户。

**API 进度** · Lumina 的 App ID 所在批次已通过审核。登录和游戏启动仍待使用真实账户验证。

---

本仓库存放官网、[测试数据](measurements/)和[网页演示](../assets/demo/)。启动器源码及安装包暂未公开。

Lumina 是独立项目，非 Minecraft 官方产品，未获 Mojang 或 Microsoft 批准，与两者均无关联。
