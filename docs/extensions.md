# Lumina · 第三方扩展

[English](#english) · [项目介绍](README.zh-CN.md) · [使用与分享](rights.md)

## 简体中文

**当前状态：接口规划中。** 邀请测试版的「+」页只接受指定的官方扩展。暂未发布第三方开发工具包、可运行的示例或通用安装入口。现有的官方扩展安装包不适合作为开发模板。

### 插件怎样与启动器协作

API 是插件与启动器约定好的一组操作。比如，用户同意后，插件可以询问「当前蓝图需要哪些材料」，启动器只返回材料名称和数量等必要数据。这样，作者可以做一个材料统计工具，无须接触账户信息或了解整个启动器的内部结构。

计划首先验证本机接口，离线也能使用。接口说明、示例和开发工具可以独立发布。启动器、官方扩展、渲染器的实现继续单独维护。公开接口所用许可会随相应文件提供。

### 设想中的第一个教程

**按模组整理材料清单**。以下是预期体验，暂时无法在测试版中操作。

1. 玩家选中一张蓝图，在扩展菜单选择「按模组归类」。
2. 启动器说明插件需要读取这张蓝图的材料清单。玩家拒绝后，插件拿不到数据。
3. 玩家允许后，插件按模组汇总所需方块，启动器把结果显示成表格。
4. 玩家选择导出时，由启动器打开保存窗口。选择取消就不会写入文件。

### 开放前需要准备什么

| 文档 | 作者能查到什么 |
| --- | --- |
| 入门教程与最小示例 | 从创建项目、测试、打包、安装到卸载的完整过程 |
| 扩展清单规范 | 唯一标识、作者、版本、入口、依赖、权限和许可的写法 |
| 接口参考 | 每个操作的输入、返回结果、错误处理和取消办法 |
| 权限与资源 | 授权与撤销、数据范围、运行时限、内存预算及异常退出 |
| 界面规范 | 主题、简体中文与英文、键盘操作、进度和错误提示 |
| 发布与兼容性 | 版本协商、升级、弃用周期、故障排查和反馈渠道 |

作者可自行选择原创扩展的许可。发布时请标明作者、支持版本及反馈渠道，勿捆绑官方程序。详见[第三方扩展说明](licenses/community-extensions.txt)。

## English

**Status — proposal.** The invite-only build accepts designated official extensions through the **+** menu. A public SDK, runnable third-party example and general installation path are still pending. The official packages are private and unsuitable as templates.

### How an extension could work

An API is a set of operations agreed on by an extension and the launcher. For example, a player could allow an extension to request a schematic’s material list. Lumina would return only the necessary data, such as material names and counts. The author could build a reporting tool without accessing player accounts or the launcher’s internal code.

The first proposal is a local interface that works offline. Its documentation, examples and tools can be published separately, each with its own terms. Lumina would continue to maintain the launcher, official extensions and rendering engines privately.

### Proposed first tutorial

**Group materials by mod.** This example describes the intended experience. It cannot be run in the current build.

1. A player selects a schematic and chooses **Group by mod** in the extension menu.
2. Lumina explains the request to read this schematic’s material list. Declining leaves the extension without access.
3. On approval, the extension groups the blocks by mod. Lumina displays the totals in a table.
4. Lumina opens a save dialog when the player chooses to export. Canceling leaves the file system unchanged.

### Documentation planned before opening the interface

| Guide | Coverage |
| --- | --- |
| Getting started and a minimal example | Create, test, package, install and remove an extension |
| Package manifest | Identifier, author, version, entry point, dependencies, permissions and license |
| API reference | Inputs, results, errors and cancellation for each operation |
| Permissions and resources | Consent, revocation, data scope, time and memory limits, abnormal exits |
| Interface guidelines | Themes, Simplified Chinese and English, keyboard use, progress and errors |
| Publishing and compatibility | Version negotiation, updates, deprecations, troubleshooting and support |

Authors may choose a license for their own work. Identify the author, supported versions and feedback channel. Keep official binaries separate. See the [third-party extension policy](licenses/community-extensions.txt).
