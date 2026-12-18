# 光链 LuxLink

光链 LuxLink 是一款 Windows 桌面代理客户端，基于开源项目
[Clash Verge Rev](https://github.com/clash-verge-rev/clash-verge-rev) 二次开发，
内置 [mihomo (Clash.Meta)](https://github.com/MetaCubeX/mihomo) 内核。

## 功能

- 基于 Rust 与 Tauri 2，界面简洁，支持自定义主题
- 配置文件管理与增强（Merge / Script），支持订阅链接导入
- 系统代理与 TUN（虚拟网卡）模式
- 可视化节点与规则编辑
- WebDAV 配置备份与同步
- 应用内自动更新

## 下载

Windows x64 安装包见本仓库的 Releases 页面。

## 与上游的关系

本项目是 Clash Verge Rev 的品牌改版（fork），主要改动为品牌名称、图标、
应用标识、系统服务名称与更新渠道，功能与上游保持一致。
系统服务代码（`service/` 目录）基于
[clash-verge-service-ipc](https://github.com/clash-verge-rev/clash-verge-service-ipc) 改版。

## 许可证

本项目以 **GNU General Public License v3.0** 发布，与上游一致。
详见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。
