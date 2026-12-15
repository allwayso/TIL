# TIL

Today I Learned — 每天一个知识点。

新笔记可以放在根目录或系列子目录，文件开头使用 YAML frontmatter。

```yaml
---
title: RSI && AI Research && Evaluator
date: 2026-12-09
series: After Interview
episode: 1
tags: [AI, Research, RSI]
---
```

用 `date` 记录发布日期，格式为 `YYYY-MM-DD`。留空时使用文件首次提交的日期，尚未提交的文件使用北京时间的最后修改日期。

博客按 `series` 归类。独立文章将 `series` 留空，没有期号时将 `episode` 留空。`tags` 填写 1–3 个主题标签，可用于站内搜索。

推送到 `main` 后，GitHub Actions 会自动部署到 [allwayso.top](https://allwayso.top/)。Markdown 更新也会同步到 [GitHub 主页](https://github.com/allwayso)。

本地预览、自动发布、域名与 HTTPS 配置，以及代理访问问题的排查方法，见[博客部署与排障指南](docs/deployment/README.md)。
