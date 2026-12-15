[![Lumina 启动器的浅色与深色主窗口](../assets/cover.png)](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN)

<p align="center">
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN"><strong>项目主页</strong></a> &nbsp;·&nbsp;
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#screenshots">界面演示</a> &nbsp;·&nbsp;
  <a href="R59.md#简体中文">性能实测</a> &nbsp;·&nbsp;
  <a href="../README.md">English</a>
</p>

**Lumina** 是一款轻量的 Windows 原生 Minecraft Java 版启动器。每个实例拥有独立的游戏目录，可以分别指定加载器、Java 运行时和内存分配。附加工具通过插件按需安装。

使用 Rust 和 Slint 开发，支持 Windows x64、简体中文和英文。永久免费，无广告及订阅。目前正在筹备小范围邀请测试，暂未开放下载。

## 启动器界面

[首页](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#instances)显示当前实例和启动入口。从 **Manage** 进入实例概览，可以查看加载器版本、调整游戏内存或打开对应的游戏目录。

| [实例设置](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#runtime) | [启动器偏好设置](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#preferences) |
| :--- | :--- |
| [![实例的加载器与运行参数](../assets/screenshots/runtime.webp)](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#runtime) | [![界面与启动选项](../assets/screenshots/preferences.webp)](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#preferences) |
| [游戏版本与加载器](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#new-instance) · [实例目录](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#instance-files) | [浅色、深色与 OLED 纯黑](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#themes) |

打开 **[Get mods](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#get-mods)** 后，左侧保留实例中已安装的模组，右侧显示匹配游戏版本和加载器的 Modrinth 项目。两个列表可独立搜索。[界面演示](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#content)使用两套真实的 1.21.1 实例，分别安装了 224 和 106 个模组。

整合包支持导出为 CurseForge ZIP 或 Modrinth `.mrpack`。CurseForge 在线搜索与下载需要授权，Lumina 暂无专用 API 密钥。

## 性能与内存

| R59 常规版 | Windows x64 实测 |
| :--- | ---: |
| 主程序大小 | 19.79 MiB |
| 空白配置启动到窗口可响应 | 48.34 毫秒 |
| 载入两个实例后的首页工作集 | 32.94 MiB |
| 显示 224 个模组时的工作集 | 39.76 MiB |

启动耗时取 25 轮中位数。内存数据分别取 7 轮中位数。测试在同一台电脑上完成，未运行游戏。[查看测试条件、CPU 时间和原始读数 →](R59.md#简体中文)

## 一切皆插件

主程序负责安装、配置和启动游戏。额外的工具从顶部 **+** 单独安装，安装后直接出现在导航栏，打开时才加载。

**机械动力蓝图库**是这一设计的首个实现，目前仍在开发。它读取所选实例的模型和材质，支持[机械动力蓝图分层预览](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=zh-CN#create)和 [Sable 物理结构预览](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=zh-CN#sable)。日常使用启动器无需安装此插件。

[插件安装演示](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#extension-install) · [交互预览](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=zh-CN) · [CMS 蓝图站](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=zh-CN#cms)

## 微软登录

未登录时可以管理实例和蓝图。启动游戏需要拥有 Minecraft Java 版权益的个人 Microsoft 账户。设备码授权在微软页面完成，启动器不接收密码。

每次启动前，Lumina 都会在线核验游戏权益和玩家档案。断网、身份不符或验证失败时无法启动游戏。不支持离线账户和第三方登录。

**2026 年 12 月 15 日** · 已注册 Lumina 自有微软应用，Minecraft Java 版 API 申请已提交。[尚未获批，登录至进入游戏的实机验收也未完成。](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#sign-in)

---

本仓库公开官网、[说明文档](./)和[演示素材](../assets/)。启动器源码和测试包暂未公开。

Lumina 是独立项目，并非 Minecraft 官方产品，未获 Mojang 或 Microsoft 批准，与两者均无关联。Lumina 与 CurseForge、Modrinth 和机械动力团队也无隶属关系。
