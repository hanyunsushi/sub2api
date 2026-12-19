---
title: Sub2API Wiki 同步状态
updated: 2026-12-19
head_commit: 6aa6d91e7ea780922b80d54b8ca1a350a2298696
---

## 2026-12-19 优化与生产核验

保留 0.2.29 上游版本。前端 3,528 项测试通过，Go 单元测试覆盖 60 个有测试的包。独立站 7 条路由和 1,237 个旧静态文件逐项核验通过。 源码 `6aa6d91e7e`。 Console 版本 `console-20261219-optimize-a`。 [实现说明](modules/backend.md)

## 页面加载、占位图与菜单文字

[设计系统接入](modules/embedded-design-system.md)记录加载、空状态和下拉菜单实现。发布源码 `242f1f5b647bdb62b0a8ecbfb1eab33cc8fe80f8`，Console 版本 `console-20261217-loading-a`。

保留上游 0.2.29。独立站 7 条路由及 1,112 个旧资源通过校验。公网 390px 与 1280px 两种宽度下，嵌入和独立首页语言菜单选项计算字重均为 400。嵌入首页首次并行采样超时，等到正文就绪后复测通过。

## 按钮字重与公共顶栏

按钮字重由[共享设计系统](modules/embedded-design-system.md#current-design-system-revision)管理。复核了路由切换、引导浮层、顶栏、分页和按钮内部文字的样式作用域。

独立站和 Console 内嵌版均已发布 `358def3fe`。完整归档复测 424 个文件、3,527 项通过。公开页与后台的挂载交接、路由和权限由[微前端适配](modules/console-microfrontend.md#original-navigation-and-header-controls)说明。首页、用量查询、文档与广场的顶栏样式由[嵌入设计系统](modules/embedded-design-system.md#current-design-system-revision)说明。验证范围与线上版本见[项目权威](../agent.md)。保留并行清理文档和 Compose 改动。

## 上游管理、计费与双端构建

核对上次基线至合并提交、暂存与工作树。新监控约束及服务档位计费归[上游管理与计费](guides/upstream-management-and-billing.md)，双端共享控件归[嵌入设计系统](modules/embedded-design-system.md)。发布与恢复记录归[项目权威](../agent.md)。Wiki 内部链接、权威入口与源码引用已核对。
