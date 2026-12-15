# EasyMovie 数据底座插件仓库

EasyMovie 的数据底座（TMDB / Bangumi / 豆瓣 / 短剧百科）以**插件**形式独立分发，App 本体不内置任何具体源：新增、更新、卸载底座都无需改动 App 原生代码，在 App「插件管理」页导入或更新即可。

本仓库存放四个底座的插件包（`.plugin.js` 格式：头部注释块内嵌 manifest，其后为插件 JS 逻辑）。

> 国内网络直连 `raw.githubusercontent.com` 常被重置，下面每个更新地址都给出了 **GitHub 镜像加速版**（`ghproxy.net` 前缀）和原始直连地址，优先使用镜像版。

## 插件一览

| 底座 | 插件 ID | sourceId | 内容域 | 简介 | 版本 |
| --- | --- | --- | --- | --- | --- |
| TMDB | `com.tmdb.local` | `tmdb-api` | 正剧 | 数据最全 | 1.0.0 |
| Bangumi | `com.bangumi.local` | `bangumi` | 正剧 | 动漫追番 | 1.0.0 |
| 豆瓣 | `com.douban.local` | `douban` | 正剧 | 开箱即用 | 1.0.0 |
| 短剧百科 | `com.duanjubaike.local` | `duanjubaike` | 短剧 | 全网短剧 | 1.0.0 |

## 更新地址（已加 GitHub 镜像前缀）

插件管理页每张卡片的「更新」按钮读取插件 manifest 的 `updateUrl`，从下列地址拉取并暂存到 `.next`，校验通过后热更新。

### TMDB

- **镜像加速**：`https://ghproxy.net/https://raw.githubusercontent.com/ssp-lgh/EasyMovie/main/entry/src/main/resources/rawfile/plugins/com.tmdb.local`
- 原始直连：`https://raw.githubusercontent.com/ssp-lgh/EasyMovie/main/entry/src/main/resources/rawfile/plugins/com.tmdb.local`
- 包文件（本仓库）：`https://ghproxy.net/https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/tmdb.plugin.js`

### Bangumi

- **镜像加速**：`https://ghproxy.net/https://raw.githubusercontent.com/ssp-lgh/EasyMovie/main/entry/src/main/resources/rawfile/plugins/com.bangumi.local`
- 原始直连：`https://raw.githubusercontent.com/ssp-lgh/EasyMovie/main/entry/src/main/resources/rawfile/plugins/com.bangumi.local`
- 包文件（本仓库）：`https://ghproxy.net/https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/bangumi.plugin.js`

### 豆瓣

- **镜像加速**：`https://ghproxy.net/https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/douban.plugin.js`
- 原始直连：`https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/douban.plugin.js`

### 短剧百科

- **镜像加速**：`https://ghproxy.net/https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/duanjubaike.plugin.js`
- 原始直连：`https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/duanjubaike.plugin.js`

## 使用方式

1. 打开 EasyMovie →「插件管理」。
2. 导入对应底座的 `.plugin.js`（本地文件或上面的镜像地址）。
3. 导入即启用，无需重启；底座卡片、图标、品牌色、配置表单均由插件 manifest 自描述。
4. 后续点卡片上的「更新」按钮，即从上述 `updateUrl` 拉取新版本。

## 说明

- 插件包为 `.plugin.js`：首部 `/* @easymovie-plugin-bundle ... @end-manifest */` 注释块内是 manifest 原文，其后是插件 JS 代码；宿主不执行地读取 manifest 做门禁校验，现场计算摘要。
- manifest `abi` 必须与宿主 `HOST_ABI`（当前 `1`）严格相等才会加载。
- 插件通过 manifest 的 `capabilities` 声明支持的意图，通过 `sourceCard` 声明卡片与路由元数据；宿主按能力驱动取数，不认识任何具体源。
