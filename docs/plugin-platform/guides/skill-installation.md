# DIAN115 插件开发与审查

调用名为 **`dian-plugin`**，使用 `$dian-plugin`。

完整目录位于 `examples/dian-plugin/`。将该目录安装到自己的 Codex/兼容技能目录，安装目录命名为 `dian-plugin`。必须复制 SKILL.md、scripts、agents 与 assets/public-kit；不需要主项目源码。

页面开发可使用随技能附带的[瓷配色](../reference/ui-porcelain.md)、[液态玻璃 v1](../reference/ui-liquid-glass.md)、[SDK 声明](../examples/sdk/liquid-glass.d.ts)和[片单示例](../examples/ui-liquid-glass/README.md)。升级技能不会自动替换已安装插件的界面。

开发：`使用 $dian-plugin 开发一个可以安装后自定义站点、搜索资源并交给宿主转存的插件。`

用 `node scripts/init.mjs <绝对目录> example.my-list --template glass --name 我的片单 --author 作者` 创建带两种页面入口的示例。默认模板仍为 starter，已有插件无需重新创建。

审查：`使用 $dian-plugin 审查这个插件有没有恶意代码：/绝对路径/插件.dian115p`

脚本都在 `scripts/` 下，只依赖 Node.js 18 以上：

| 脚本 | 作用 |
| --- | --- |
| `init.mjs <绝对目录> <插件ID> [--template starter|bot|daemon|webhook|lab|glass] [--name 名称] [--author 作者]` | 从模板创建插件 |
| `check.mjs <目录> [--pack <输出.dian115p>]` | 结构检查、恶意代码扫描，可选生成可读源码调试包；不是正式编译 |
| `audit.mjs <目录或.dian115p> [--json]` | 只读扫描，不运行插件 |

skill 携带固定版本公开协议、SDK、完整 API 测试台和黑盒工具。同步脚本 `node docs/plugin-platform/conformance/sync-dev-skill.mjs` 更新内容，`--check` 核对摘要。使用本仓库当前版本的完整目录，勿混用旧版协议和 SDK。

本机调试和正式交付规则见 skill 的 `references/compilation.md`。编译 MCP 使用系统 OpenAPI Key 连接，由宿主读取癫影账号的 API Key 实时验证；不要把这两把 Key 交给插件源码。查询环境的 `formal_compile_configured`，仅在编译工具成功并返回 `release_ready: true`、`package_base64` 及正确摘要后报告正式出包；缺少本地保护配置或会员校验失败时如实报告阻塞项。正式开发者展示使用 DIAN115 本地签名绑定的会员昵称；插件编译不要求会员服务新增接口或部署。
