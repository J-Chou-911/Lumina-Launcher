[![Lumina 启动器的浅色与深色主窗口](../assets/brand/cover.png)](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN)

<p align="center">
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN"><strong>官网</strong></a> ·
  <a href="https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#screenshots">启动器演示</a> ·
  <a href="https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=zh-CN">蓝图预览</a> ·
  <a href="https://j-chou-911.github.io/Lumina-Launcher/studio.html?lang=zh-CN">渲染与导出</a> ·
  <a href="benchmarks.md#简体中文">测试数据</a> ·
  <a href="../README.md">English</a>
</p>

**Lumina** 是一款用 Rust 和 Slint 开发的 Minecraft Java 版启动器。各个实例的模组与配置可以分开管理，启动器会自动查找 Java，支持并行下载和导出整合包。装上可选扩展，无需启动游戏就能查看和渲染机械动力蓝图。

> **目前仅在 Windows 11 x64 上进行小范围邀请测试。** 暂不开放下载或报名，CurseForge API 仍待授权。Lumina 免费使用，无广告和订阅。

Windows 10 尚未验证。当前版本不面向 Windows 7 或 8，也未提供 Linux 版。

## 管理游戏实例

[![左侧为实例中已安装的模组，右侧为 Modrinth 搜索结果](../assets/screenshots/get-mods.webp)](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#get-mods)

对照已安装的模组列表，按游戏版本和加载器筛选 Modrinth 搜索结果。[勾选想要分享的文件](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#instance-files)，导出 Modrinth `.mrpack` 或 CurseForge 格式的 ZIP。

[游戏安装](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#new-instance) · [Java 与内存](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#runtime) · [模组列表](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#mod-list) · [主题](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#themes)

## 从蓝图到成图

<p align="center">
  <a href="https://j-chou-911.github.io/Lumina-Launcher/studio.html?lang=zh-CN">
    <img src="../assets/studio/day-light.webp" width="48%" alt="轻量光影渲染的日光下的机械动力仓库">
    <img src="../assets/studio/lamps-trace.webp" width="48%" alt="光追渲染的同一座仓库，使用四盏点光源">
  </a>
  <br>
  <a href="https://j-chou-911.github.io/Lumina-Launcher/studio.html?lang=zh-CN">在相同光照下对比轻量与光追</a>
</p>

从顶部的「+」[选择扩展](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#extension-install)，使用时才会加载。先装「蓝图」，再按需添加「渲染与导出」，之后可以分别安装两种光影。

| 官方扩展 | 可以做什么 |
| --- | --- |
| [蓝图](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=zh-CN) | 浏览本地蓝图和 CMS 蓝图站，旋转查看 Sable 结构，逐层检查方块，核对材料清单。可直接打开蓝图文件夹，游戏内保存后点刷新即可查看。 |
| [渲染与导出](https://j-chou-911.github.io/Lumina-Launcher/studio.html?lang=zh-CN) | 拍全景或放大局部，使用实例中已启用的资源包，选择透明或有明暗过渡的灰色背景。可排队导出最高 8K 的 PNG。 |
| 轻量光影 | 调整光照时预览阴影变化，再导出带光影的图片。 |
| 光追光影 | 先预览光照，再用支持硬件光追的显卡渲染反射、折射和间接光。兼容的资源包还能提供表面细节和发光效果。 |

两种光影都可以移动太阳，或放置最多四盏局部光源，包括聚光灯和灯管。灯色、亮度和阴影的软硬都可以调整。

把几个角度依次加入队列后，就可以退出编辑器。保持启动器运行，任务会在后台逐张完成。最后从队列里挑选想保留的成图，点击保存。

## 性能

当前启动器主程序为 **22.23 MiB**，四个可选扩展单独提供。一次全新配置启动检查中，空闲时占用的常驻内存为 **32.63 MiB**，没有加载可选扩展。

此前在 Radeon RX 9070 XT 上做预览测试时，给一艘 248,432 面的飞船启用 8 个资源包后连续旋转，轻量光影每帧耗时中位数为 **2.80 毫秒**，光追预览为 **4.81 毫秒**。计时包含拖动时的降分辨率预览和传回启动器的时间，不含界面显示与最终渲染。

[测试条件与数据](benchmarks.md#简体中文) · [两种模式各 100 帧记录](measurements/preview.csv) · [分片下载测试](benchmarks.md#分片下载)

## Microsoft 登录

未登录也能管理实例。启动游戏需要拥有 Minecraft Java 版使用权的个人 Microsoft 账户。设备码授权在微软页面完成，Lumina 不接收密码。

每次启动都在线核验游戏权益与玩家档案。断网、身份不符或核验失败时无法启动。不支持离线账户和第三方账户。

Lumina 的 App ID 所在批次已通过审核。登录和游戏启动仍待使用真实账户验证。

## 这个仓库包含什么

这里存放官网、[网页演示](../assets/demo/)和[测试数据](measurements/)。启动器与官方扩展保持闭源，安装包暂不公开。

AI 工具降低了制作改版和重新打包的门槛。为减少玩家把不同分支误认成官方版本的情况，我们统一发布官方版本，方便大家核实更新来源，遇到问题时也能找到对应的维护者。欢迎独立开发兼容扩展，公共插件接口仍在规划中。

[仓库许可](../LICENSE) · [启动器与官方扩展许可](rights.md) · [第三方扩展说明](extensions.md)

Lumina 是独立项目，非 Minecraft 官方产品，未获 Mojang 或 Microsoft 批准，与两者均无关联。
