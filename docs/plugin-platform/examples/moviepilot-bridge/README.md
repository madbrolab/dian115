# DIAN115 PT 连接插件

安装在 **MoviePilot** 的 Python 插件，为 DIAN115 提供原始站点搜索、RSS、账号统计和种子获取。协议版本为 **1**，默认禁用，安装后手动启用。站点凭据由 MoviePilot 管理；订阅、规则、选集和下载器操作由 DIAN115 管理。本插件不创建订阅、后台任务或数据库表。

## 安装

| MoviePilot 版本 | 插件版本 | 市场索引 |
| --- | --- | --- |
| V2.15.6 及后续 V2 | 1.1.0 | `package.v2.json` |
| V3.3.0 及后续 V3 | 2.0.0 | `package.v3.json` |

V3 请先升级到 **3.3.0 或更新的 3.x 版本**。V2 与 V3 使用独立安装包；插件版本 2.0.0 是 V3 专用版本，插件版本号不等于 MoviePilot 主程序版本号。

1. 在 MoviePilot 插件页面的仓库管理中添加 [https://github.com/madbrolab/dian115](https://github.com/madbrolab/dian115)。填写仓库根地址。
2. 保存并刷新插件市场，搜索 **“DIAN115 PT 连接”**，安装当前主程序对应的版本。
3. 打开已安装插件的配置，启用 **“DIAN115 PT 连接”** 并保存。
4. 已安装旧版时从同一仓库更新或重装，插件 ID 和配置前缀保持不变，无需先卸载。

安装走 MoviePilot 原生 **Release 安装**，无需 LocalPluginInstall。请保持 `PLUGIN_INSTALL_FROM_RELEASE=true`（默认值）；受公开源码目录约束，本仓库不提供根目录 `plugins.v3/` 的逐文件安装方式。MoviePilot 必须能访问 GitHub API 和 Release 下载。索引尚未刷新时重新刷新市场，安装包下载失败时检查 MoviePilot 的 GitHub 网络连接。

V3 资产：[Dian115Bridge_v2.0.0](https://github.com/madbrolab/dian115/releases/tag/Dian115Bridge_v2.0.0) 中的 `dian115bridge_v2.0.0.zip`；V2 继续使用 `Dian115Bridge_v1.1.0` 中的 `dian115bridge_v1.1.0.zip`。GitHub 自动生成的 Source code ZIP 不是插件安装包。V3 不依赖未经验证的本地 ZIP 安装器。

## 连接 DIAN115

1. 打开 DIAN115“系统设置 → PT 与 MoviePilot”，填写 MoviePilot 地址及其 API 令牌，测试并保存连接器。当前核对的 V2/V3 主程序均使用 `API_TOKEN` 配置，宿主通过 `X-API-KEY` 传递；不要填写站点的 API Key。
2. 需要导入站点时，在站点管理页使用“从 MoviePilot 导入”，预览后勾选新增站点；已有同域名站点保留原配置。
3. 将 PT 站点来源切换为“外置 MoviePilot”，检查远端站点并保存。检查会确认插件启用状态、协议版本和全部必需能力。
4. 在 DIAN115 配置自己的下载器和 Linux 工作目录。MoviePilot 无需为本插件配置下载器。

下载器由 DIAN115 直接连接，提交成功即结算本轮获取。本插件不转发下载器操作、不创建 MoviePilot 订阅、不轮询下载进度，与 DIAN115 插件中心的 `.dian115p` 格式无关。

## HTTP 合同

所有端点均为 `POST /api/v1/plugin/Dian115Bridge/{operation}`，由 MoviePilot 原生 `apikey` 鉴权，使用 `X-API-KEY`。V3 成功返回 `{success:true,message:"",data:...}`；禁用或站点限流返回 HTTP 409，参数错误返回 400，远端故障返回 502。

| operation | 参数 | 返回或行为 |
| --- | --- | --- |
| `capabilities` | `{}` | `protocol=1` 和支持的操作 |
| `search` | `site_id`、`keyword`、`media_type`、`category`、`page`（0 起）、`mteam_mode`、`published_after` / `published_before` | `torrents`、`page_size`、`raw_count`；复用当前 MP 站点解析与限流，不经过远端订阅过滤 |
| `torrent` | `site_id`、`torrent` | `content`（Base64）；使用当前 MP 站点凭据取种 |
| `rss` | `site_id` | `torrents`；无资源或失败返回明确错误 |
| `rss_url` | `site_id` | `url`；按站点入口地址和渲染设置发现 RSS，不自动保存 |
| `userdata` | `site_id` | 账号统计允许字段，不返回站点 Cookie/API Key |

种子文件上限为 5 MiB。仅返回磁力链接时明确报错，因为 DIAN115 的逐文件选集需要种子内容。`mteam_window` 是能力标记，使用 `search` 的模式及时间范围参数；日期范围必须成对填写、包含时区且起点早于终点。普通搜索无匹配返回成功空列表，网络失败与限流不会伪装成空结果。远端解析器不支持显式分类时明确报错。

搜索和 RSS 返回会移除站点 Cookie、UA、代理与下载器配置。下载链接可能含站点票据，调用方必须继续按 DIAN115 的资源封装协议保密处理，不直接展示或记录原始资源。

## 打包与发布维护

```sh
python3 package.py --generation v3 /tmp/dian115bridge_v2.0.0.zip
python3 package.py --generation v2 /tmp/dian115bridge_v1.1.0.zip
```

输出文件必须尚不存在。ZIP 只包含所选代际的 `dian115bridge/__init__.py`，不包含测试、配置、缓存或凭据。脚本核对源码、索引和更新记录版本，并输出 SHA-256；相同源码可重复生成相同摘要。

在独立公开检出中按文件白名单同步：仓库根的 `package.v2.json` / `package.v3.json`，以及 `docs/plugin-platform/examples/moviepilot-bridge/` 下的源码、打包工具、测试和说明。`package.json` 保持空对象；V2 条目继续声明 `v3:false`。禁止同步 DIAN115 主程序源码。提交前运行公开边界检查并核对提交身份。

上传 Release 附件后再发布对应市场索引，避免市场看到不可下载的版本。V3 标签必须为 `Dian115Bridge_v2.0.0`，附件必须为 `dian115bridge_v2.0.0.zip`。发布后核对远端索引、附件 SHA-256 和原生安装器解包结果。

## 验证

```sh
python3 -B test_bridge.py
MP_V3_ROOT=/path/to/MoviePilot /path/to/venv/bin/python -B test_bridge_v3.py
```

V3 用例依赖 MoviePilot 官方 V3 检出及其 Python 依赖，使用宿主的隔离测试引导。测试覆盖原生索引版本选择、Release 解包、真实插件加载与路由鉴权、启停和重载、搜索分发与限流、M-Team 参数、资源凭据更新、RSS 域名和渲染、账号统计及响应模型。只替换站点二进制资源和外部 I/O，拒绝真实网络连接，不需要用户账号。

对照版本为 MoviePilot **3.3.0**，提交 `1fc4bfe573b737c0abbb3916265c260d440bada8`。V2 保留原有协议回归。上述验证属于本地隔离测试，不代表真实 PT 站点、用户实例或所有站点解析器都已实测；实际站点能力由目标 MP 的资源包、解析器和账号配置决定。

## 卸载

先在 DIAN115 将站点来源切回内置 PT，再在 MoviePilot 停用或卸载插件。已有下载、刷流托管和后处理继续使用原 DIAN115 下载器，不会取消 MoviePilot 原有订阅或删除下载任务。
