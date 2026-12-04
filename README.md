# StackLens

一个 Chrome 扩展，用来查看网站的技术栈和公开资料，支持历史记录和 CSV 导出。无需注册或填写 API Key。

## 安装

1. 下载并解压本仓库，或用 Git 克隆到本地。
2. 打开 `chrome://extensions`，启用「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择包含 `manifest.json` 的项目目录。

打开网页后点击 StackLens 图标即可使用。安装前已打开的页面，刷新一次即可。

## 功能

- 按类别查看网站使用的技术、版本和检测置信度。
- 提取页面公开的公司信息、联系方式和社交链接。
- 查看安全响应头、跳转链和共享追踪 ID，按需查询 MX、SPF 和 DMARC。
- 手动记录页面技术快照，查看后续变化，最多保留 30 个快照。
- 将技术清单、网站资料或历史记录导出为 CSV。

## 数据和许可

检测在浏览器内完成，历史保存在本地，无遥测。网站资料会读取同源公开页面，可在设置中关闭；DNS 查询仅在点击时发往 Cloudflare。

`vendor/` 中的检测引擎、分类、指纹和技术图标来自 [HTTP Archive 的 Wappalyzer 分支](https://github.com/HTTPArchive/wappalyzer/tree/929bc3b412ac77cfa4afc424206948571752393a)。许可见 [LICENSE](LICENSE)（GPLv3）。
