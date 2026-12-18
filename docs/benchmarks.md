# Lumina performance

[Launcher](../README.md) · [简体中文](#简体中文) · [Interactive results](https://j-chou-911.github.io/Lumina-Launcher/?lang=en#measurements)

## Current invite-only build

**The launcher** is 22.23 MiB. Official extensions ship separately. Package sizes are 1.07 MiB for Blueprints, 0.37 MiB for Rendering and Export, 8.05 MiB for Light and 54.00 MiB for Trace, including its denoiser.

**One startup check** on Windows 11 x64 used a fresh, empty profile. Windows reported the first input-idle state at 62 ms. The test detected the main window at 66 ms. At idle, the working set was 32.63 MiB with no optional modules loaded. The earlier 25-run test below used a different build and timing method.

### Rotating a schematic

These preview measurements predate the latest mirror and redstone changes.

We tested a ship with 248,432 quadrilateral faces, including 17,443 faces for layer cuts, and eight enabled resource packs. The test PC used a Ryzen 7 9700X and a Radeon RX 9070 XT. A tester also reported success on NVIDIA hardware with an earlier build. We have no Intel GPU measurements.

| Moving preview | Median frame | 95th percentile | Dedicated GPU memory after rotation |
| --- | ---: | ---: | ---: |
| Light · DirectX 12 | 2.80 ms | 3.12 ms | 461 MiB |
| Trace preview · Vulkan | 4.81 ms | 5.68 ms | 643 MiB |

[100 frames in each mode](measurements/preview.csv) · In this separate development test, the first frame used a 1536 × 864 view in daylight. After 10 warm-up frames, the camera rotated by 1.15° per frame at 845 × 475. Timings include returning the pixels to the launcher and exclude UI input, display and final rendering. The 95th percentile is the time within which 95 of the 100 frames completed. GPU memory is a snapshot of the rendering process immediately after rotation.

**Synthetic export test** · A separate scene repeated the same gearbox 71,428 times (1,999,984 faces). One small 384 × 216 ray-traced export took 2.021 seconds and peaked at 1,882.50 MiB of local GPU memory. This checks a high face count. It cannot predict a detailed build’s export time at 4K or 8K.

## Earlier launcher tests

Windows x64, Ryzen 7 9700X, 19.79 MiB launcher. Figures are medians on one PC. Memory refers to the Lumina process working set, including shared resident pages. The game was closed. CSV memory values are bytes.

### Latency

| Operation | Median | Sample |
| :--- | ---: | :--- |
| [Responsive window](measurements/startup.csv) | 48.339 ms | 25 launches with fresh settings |
| [Cross-drive Java discovery](measurements/java.csv) | 111.954 ms | 7 scans, 5 runtimes |
| [Full local mod scan](measurements/mod-scan.csv) | 103.053 ms | 7 scans, 224 files |
| Repeat scan with index | 2.899 ms | 11 repeats per round |

**Window** · From process creation to a responsive window with no instances or account. Reusing an empty profile took 49.336 ms. The Windows file cache was left intact. No game launch or online service checks are included.

**Java** · The release-mode discovery test searched fixed drives, the system path and known installation folders after warm-up. The source check found 13 candidates and 5 distinct runtimes. NTFS change-journal enumeration was unavailable. The scan used bounded directory searches and cached probes. It did not visit every file.

**Mods** · Local metadata and hashing for 793,665,675 bytes. The first result arrived in 35.727 ms. The indexed figure is the median of seven per-round medians. Network matching and drawing are excluded.

### Launcher memory

| Activity | Median | Range |
| :--- | ---: | ---: |
| Home | 32.94 MiB | 32.70–33.14 |
| Browsing 224 mods | 39.76 MiB | 39.63–40.25 |
| Segmented transfer, local | 41.73 MiB | 40.94–42.18 |
| Sable preview with the Create plugin | 46.20 MiB | 45.06–46.80 |

[Page samples](measurements/pages.csv) · Seven new processes per screen, after warm-up. The signed-out profile held two 1.21.1 instances with 224 and 106 mods, cached artwork and a local index. Online queries were blocked. The first reading was taken about four seconds after the 1500 × 938 window appeared. The table uses that reading, excluding later samples and process peaks. The transfer used a separate profile.

[Plugin installation check](measurements/installation.csv) · Home used 32.97 MiB without the optional plugin and 33.03 MiB with it installed. The ranges overlap. In both cases the engine was absent from the home process module list.

### Segmented downloads

| 128 MiB file | Throughput | Body time | Working set |
| :--- | ---: | ---: | ---: |
| One stream | 8.098 MiB/s | 15.807 s | 34.85 MiB |
| 64 × 2 MiB, up to 16 in parallel | 135.370 MiB/s | 0.946 s | 41.73 MiB |

[14 transfers](measurements/download.csv) · The launcher resumed an isolated install job for a generated test file. A loopback server paced each connection separately, with a nominal 16 MiB/s ceiling in 128 KiB chunks. Timer scheduling reduced the effective single-stream rate. It served a single full response when byte ranges were unavailable, or 64 partial responses when available. Both modes alternated over seven rounds after warm-up. All files passed SHA-1 verification.

Throughput covers the first accepted request to the last response finish on the server. It excludes final file verification. Memory was sampled throughout each transfer, then summarized by the median per run. The animation uses the segment completion times of the median-throughput run. These results isolate per-connection limits and do not measure internet capacity.

**Online observation** · A user reported roughly 33 MB/s with about 88 MB of launcher memory in use. The memory counter and sampling time were not recorded. The original units are preserved. This observation is excluded from the benchmark medians.

## Web demos

The original browser demos recreate an earlier launcher layout, using an isolated copy of two real instances. Each demo contains only the visible controls, sample text and artwork. Shared icons come from the launcher’s local cache and Modrinth matching. Light, Dark and OLED Black use the native palettes.

The demos do not sign in, install files or launch Minecraft. The [optional plugin](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=en) displays rendered views of saved structures without simulating physics. The [rendering demo](https://j-chou-911.github.io/Lumina-Launcher/studio.html?lang=en) compares six 1600 × 1000 exports from Light and Trace. Each pair uses the same camera, geometry and lighting. The browser displays compressed copies and simulates backgrounds. All timings above come from native software.

## 简体中文

[启动器](README.zh-CN.md) · [官网实测](https://j-chou-911.github.io/Lumina-Launcher/?lang=zh-CN#measurements)

### 当前邀请测试版

**启动器主程序**为 22.23 MiB。官方扩展单独打包，蓝图为 1.07 MiB，渲染与导出为 0.37 MiB，轻量光影为 8.05 MiB，光追光影含降噪组件共 54.00 MiB。

**一次启动检查**使用 Windows 11 x64 和全新空配置。系统在第 62 毫秒首次报告进程进入输入空闲状态，测试程序在第 66 毫秒检测到主窗口。空闲时工作集为 32.63 MiB，未加载可选扩展。下文 25 次启动测试使用的版本和计时方式均有差异。

#### 旋转蓝图

这组预览数据采集于本次镜面和红石调整之前。

实测飞船蓝图共有 248,432 个四边形面，其中 17,443 个用于切层封口，启用 8 个资源包。测试机使用 Ryzen 7 9700X 和 Radeon RX 9070 XT。另有测试者反馈此前版本能在 NVIDIA 显卡上运行。暂无 Intel 显卡实测数据。

| 拖动预览 | 单帧中位数 | 第 95 百分位 | 旋转结束时的专用显存 |
| --- | ---: | ---: | ---: |
| 轻量光影 · DirectX 12 | 2.80 毫秒 | 3.12 毫秒 | 461 MiB |
| 光追预览 · Vulkan | 4.81 毫秒 | 5.68 毫秒 | 643 MiB |

[两种模式各 100 帧记录](measurements/preview.csv) · 这项测试在开发期间单独进行，使用日间自然光，首帧为 1536 × 864。预热 10 帧后，按 845 × 475 的分辨率连续旋转，每帧转动 1.15°。耗时包含画面传回启动器的时间，不含界面输入、显示与最终渲染。第 95 百分位表示 100 帧中有 95 帧能在这一时间内完成。显存取自旋转刚结束时的渲染进程快照。

**合成场景导出测试** · 重复摆放 71,428 个相同的齿轮箱，共 1,999,984 个面。一次 384 × 216 的小尺寸光追导出耗时 2.021 秒，本地显存峰值为 1,882.50 MiB。该测试用于检查大面数场景，无法据此推算复杂蓝图在 4K 或 8K 下的导出时间。

### 早期版本测试

测试机使用 Windows x64 和 Ryzen 7 9700X。主程序为 19.79 MiB。表中取多次测量的中位数。内存指启动器进程的工作集，包含驻留在内存中的共享页。测试时未运行游戏，CSV 中的内存单位为字节。

#### 响应时间

| 操作 | 中位数 | 样本 |
| :--- | ---: | :--- |
| [启动至窗口响应](measurements/startup.csv) | 48.339 ms | 新配置启动 25 次 |
| [跨盘识别 Java](measurements/java.csv) | 111.954 ms | 7 次，识别 5 套 |
| [完整扫描本地模组](measurements/mod-scan.csv) | 103.053 ms | 7 次，224 个文件 |
| 有索引后重扫 | 2.899 ms | 每轮重复 11 次 |

**启动** · 从创建进程到窗口可响应。无账户、无实例，保留 Windows 文件缓存。复用空配置时为 49.336 ms。计时不含游戏启动和在线服务检查。

**Java** · 发布模式下测试扫描模块。预热后检查本地固定盘、系统路径和常见安装目录。来源检查发现 13 个候选项，去重后为 5 套 Java。本机无法读取 NTFS 更改日志，扫描使用有限深度的目录搜索和探测缓存，未逐个遍历全盘文件。

**模组** · 224 个文件共 793,665,675 字节。空索引下，首条元数据在 35.727 ms 返回，完整扫描含哈希计算。重扫取每轮中位数，再取七轮中位数。均不含联网匹配和界面绘制。

#### 启动器内存占用

| 场景 | 中位数 | 范围 |
| :--- | ---: | ---: |
| 首页 | 32.94 MiB | 32.70–33.14 |
| 浏览 224 个模组 | 39.76 MiB | 39.63–40.25 |
| 本机分片下载 | 41.73 MiB | 40.94–42.18 |
| 启用插件预览 Sable 结构 | 46.20 MiB | 45.06–46.80 |

[界面采样](measurements/pages.csv) · 预热后，每个界面各启动 7 次。两套 1.21.1 实例分别有 224 和 106 个模组，使用本地索引与图标缓存，未登录且关闭联网查询。窗口为 1500 × 938，出现约 4 秒后采样。表中采用首次读数，后续读数与进程峰值另列在 CSV 中。下载使用独立测试配置。

[安装插件前后](measurements/installation.csv) · 未安装时首页为 32.97 MiB，安装后为 33.03 MiB，两组数据范围重叠。两种情况下，首页进程均未加载插件引擎。

#### 分片下载

| 128 MiB 文件 | 传输速度 | 传输用时 | 内存 |
| :--- | ---: | ---: | ---: |
| 单流 | 8.098 MiB/s | 15.807 秒 | 34.85 MiB |
| 64 个 2 MiB 分片，最多 16 路并行 | 135.370 MiB/s | 0.946 秒 | 41.73 MiB |

[14 次传输](measurements/download.csv) · 由启动器在隔离配置中恢复安装任务，下载本机生成的测试文件。服务端按连接限速，设定上限为每条 16 MiB/s，每次发送 128 KiB，实际速度受系统计时调度影响。服务器不支持分段时传输单个完整文件，支持时返回 64 段。预热后两种模式交替测 7 轮，文件均通过 SHA-1 校验。

计时从服务端接收首个有效请求到最后一段发送完毕，不含最终文件校验。内存取每次传输期间采样的中位数，再取七轮中位数。官网动效按速度居中的一轮回放各分片完成时间。这项测试衡量单连接受限时的并行效果，无法推算公网带宽上限。

**实际下载** · 用户观察到下载约 33 MB/s 时，启动器内存占用约 88 MB。未记录内存计数器类型与采样时点，保留原单位，未计入上述测试。

### 网页演示

首页的网页演示根据早期版启动器的布局重绘控件。演示取自两个真实实例的隔离副本，仅保留出镜的文字、图标与动作。图标来自启动器本地缓存和 Modrinth 匹配结果，浅色、深色与 OLED 纯黑沿用启动器配色。

演示不会登录、安装文件或启动游戏。[可选插件预览](https://j-chou-911.github.io/Lumina-Launcher/blueprints.html?lang=zh-CN)展示已保存的结构，不模拟游戏内物理效果。[渲染演示](https://j-chou-911.github.io/Lumina-Launcher/studio.html?lang=zh-CN)展示轻量和光追实际导出的六张 1600 × 1000 图片。每组使用相同视角、模型和光照，网页仅显示压缩后的样图并模拟背景。上述计时均来自本机软件测试。
