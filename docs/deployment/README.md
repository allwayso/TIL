# TIL 博客部署与排障

[返回仓库首页](../../README.md) · [线上博客](https://allwayso.top/) · [部署记录](https://github.com/allwayso/TIL/actions/workflows/deploy-blog.yml) · [Pages 设置](https://github.com/allwayso/TIL/settings/pages)

日常发布只需把笔记和图片一起推送到 `main`。GitHub Actions 用 Astro 生成静态文件，GitHub Pages 托管网站，Cloudflare 管理 DNS。主地址是 `https://allwayso.top/`，HTTP 和 `www` 都应跳转到这个地址。

## 日常发布

在仓库根目录使用 Node.js 24。下面的命令适用于 Windows PowerShell。

| 场景 | 操作 |
| --- | --- |
| 首次运行或锁文件更新 | 执行 `npm ci`，按 `package-lock.json` 安装依赖 |
| 边写边看 | 执行 `npm run dev`，打开终端显示的地址，默认是 [127.0.0.1:4321](http://127.0.0.1:4321/) |
| 检查发布版本 | 执行 `npm run build`，成功后执行 `npm run preview`，打开终端显示的地址 |
| 发布 | 用 `git status --short` 核对笔记和图片，提交后执行 `git push origin main`。无需提交 `dist/` |
| 验收 | 确认部署记录中对应提交的 `build` 和 `deploy` 都成功，再打开首页、文章和文中图片 |

写作格式见[根目录 README](../../README.md)。文章地址默认由文件名生成，改名后要检查旧链接。迁移旧笔记时，建议在复制前记下原文件修改日期并写入 `date`，避免首次提交日期变成迁移日期。

### 两条工作流分别管什么

| 工作流 | 触发条件 | 发布结果 |
| --- | --- | --- |
| [Deploy TIL blog](../../.github/workflows/deploy-blog.yml) | 推送到 `main`，或手动运行 | 执行 `npm ci` 和 `npm run build`，将 `dist/` 上传为 Pages 构建产物，再部署到 `github-pages` 环境 |
| [Notify Profile README](../../.github/workflows/notify-profile.yml) | 任意分支推送包含 `.md` 的变更，或手动运行 | [生成索引](../../scripts/generate-index.js)，更新 [index 分支的 index.json](https://github.com/allwayso/TIL/blob/index/index.json)，再通知 [GitHub 个人主页仓库](https://github.com/allwayso/Allwayso/actions) |

两条工作流都拉取完整 Git 历史，让[日期读取逻辑](../../scripts/note-metadata.mjs)能追溯首次提交。博客部署使用 GitHub 自带的工作流权限。跨仓库通知另用 Actions Secret `GH_TOKEN`，维护时只在仓库设置中管理。

[博客](../../src/lib/notes.js)和个人主页索引都会跳过名为 `README.md` 的文件。本指南因此放在 `docs/deployment/README.md`。更新文档仍会触发工作流，但不会新增文章。其他普通 Markdown 文件即使没有 frontmatter，也可能被收录。

## 首次配置或迁移域名

日常写作无需重复以下步骤。更换域名时，先核对 [GitHub Pages 自定义域名指南](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)中的地址。

1. 在 [astro.config.mjs](../../astro.config.mjs) 中将 `site` 设为 `https://allwayso.top`。站点部署在域名根路径，站内链接从 `/` 开始，无需添加 `/TIL/`。
2. 在仓库 **Settings → Pages** 中将 **Source** 选为 **GitHub Actions**，把 **Custom domain** 设为 `allwayso.top` 并保存。本项目使用自定义工作流，无需在仓库中维护 `CNAME` 文件。
3. 在 Cloudflare 选择 **allwayso.top → DNS → Records**，按下表核对记录。每个 IP 对应一条 A 记录，代理状态均为 **DNS only**（灰云），TTL 选 **Auto**。保留其他用途的记录，例如 `collect`。
4. 等待 Pages 的 DNS 检查通过、证书覆盖根域名和 `www` 后，勾选 **Enforce HTTPS**。再按下一节验证。

| 类型 | 名称 | 目标 |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `allwayso.github.io` |

## 检查线上状态

先看本机解析结果。根域名应返回上表中的四个地址，顺序不限。若使用已登录的 GitHub CLI，还可以查看 Pages 的证书和 HTTPS 状态。

```powershell
Resolve-DnsName allwayso.top -Type A -DnsOnly
Resolve-DnsName www.allwayso.top -Type CNAME -DnsOnly
gh api repos/allwayso/TIL/pages --jq '{cname,build_type,https_enforced,certificate:.https_certificate.state}'
```

正常情况下，`build_type` 为 `workflow`，`https_enforced` 为 `true`，证书状态为 `approved`。再检查实际响应，第一条应返回 200，后两条应返回 301，且 `Location` 指向 `https://allwayso.top/`。

```powershell
curl.exe --noproxy "*" -I https://allwayso.top/
curl.exe --noproxy "*" -I http://allwayso.top/
curl.exe --noproxy "*" -I https://www.allwayso.top/
```

## 常见问题

### 文章里出现「缺图」

[渲染器](../../src/lib/render.js) 先以笔记所在目录为起点解析图片路径，再到仓库根目录的 `img/` 中按文件名查找。图片和笔记在同一目录时，可以直接写 `<img src="Pasted image 20261216150007.png" width="600" />`。使用 Markdown 时，可写成 `![ARP](<Pasted image 20261216150007.png>)`。

两处都有同名图片时，优先使用笔记指定的路径。若本地能显示、线上缺图，先检查图片是否已随笔记提交，以及路径的大小写是否与 Git 记录一致。

### 推送后页面没有更新

先检查 [Actions](https://github.com/allwayso/TIL/actions) 中的提交和分支。构建失败时，查看首条报错，优先检查 YAML、日期、文件名大小写和图片路径。部署失败时，检查 Pages 的发布来源和工作流的 `pages: write`、`id-token: write` 权限。

若只是临时失败，可在 **Deploy TIL blog → Run workflow** 选择 `main` 重跑，或在仓库根目录执行以下命令。

```powershell
gh workflow run deploy-blog.yml --ref main
gh run list --workflow deploy-blog.yml --limit 3
```

若博客已更新但个人主页未更新，先检查 `index.json`。索引正确时，再检查个人主页仓库是否收到 `til-updated` 事件，以及 `GH_TOKEN` 是否仍可用。

### DNS 检查通过，但没有 HTTPS 证书

第一次部署时，我们先绑定了域名，随后才补齐 DNS。解析生效后，Pages 仍提示证书未创建。重新绑定相同域名后，GitHub 开始签发证书。

遇到相同情况，先核对两组域名解析并等待签发。如果仍未创建证书，可按 [GitHub 证书排障指南](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https#troubleshooting-certificate-provisioning-certificate-not-yet-created-error) 在 Pages 中移除自定义域名，再立即重新填入并保存。操作可能短暂中断访问，完成后重新确认 **Enforce HTTPS**。

### 直连正常，Clash 代理访问失败

用同一个地址做对照。第二条命令中的端口要与 Clash 当前的 HTTP 或 Mixed Port 一致。

```powershell
curl.exe --noproxy "*" -I https://allwayso.top/
curl.exe --proxy http://127.0.0.1:7890 -I https://allwayso.top/
```

- 在 Clash 日志里搜索 `allwayso.top`，核对实际命中的规则和节点。日志显示 `DIRECT` 时，即使请求走了本机代理端口，也仍然是直连。
- 看到 `200 Connection established` 只说明代理已建立隧道。继续看后面是否有 TLS 错误，以及网站最终返回的状态码。
- 对比原节点、另一节点和 `www` 地址。若仅部分节点失败，先记录时间、节点和错误，稍后用原节点复测，再决定是否需要调整配置。

2026-12-13 首次上线时，直连先恢复，随后原代理节点也连续三次返回 200，文章内容与本地构建一致。不同解析器的缓存更新时间可能有影响，但当时没有拿到代理端的 DNS 结果，无法确定唯一原因。最终各节点均恢复正常，未修改长期代理规则。
