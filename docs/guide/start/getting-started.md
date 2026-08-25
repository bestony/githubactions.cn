---
title: 基础课程大纲
description: GitHub Actions 中文基础课程与进阶路线，覆盖从第一个 workflow 到端到端微服务流水线。
---

# 基础课程大纲

本课程从一个最小 workflow 出发，逐步覆盖 GitHub Actions 的核心概念、工作流工程和端到端交付。每个模块都配有可运行的 YAML 示例，建议边读边在自己的仓库中验证。

## Part 1 · 平台基础（模块 0–5）

### 模块 0 · 课程导学

理解 CI/CD 的目标，建立“自动化让团队敢于频繁发布”的直觉，熟悉课程路径与练习方式。

### 模块 1 · 核心概念与 Components

区分 Event、Workflow、Job、Step 和 Action，理解 JavaScript Action、Container Action，以及 Monolithic 与 Chainable 两种组织方式。

### 模块 2 · Workflow 语法与数据流

掌握触发器、`env`、`inputs`、`outputs`、Context、表达式、条件和 Secrets，学会在 Job 之间传递数据。

### 模块 3 · 进阶特性

比较 GitHub-hosted 与 Self-hosted Runner，实践 Artifacts、Caches、Matrix、Concurrency 和最小权限。

### 模块 4 · 消费 Marketplace Actions

学习评估社区 Action 的维护质量、权限需求和供应链风险，掌握版本标签与 SHA 锁定的取舍。

### 模块 5 · 自定义 Action 开发

从 Composite Action 到 Reusable Workflow，再到 JavaScript Action 与 Docker Action，完成一个可发布到 Marketplace 的自定义单元。

## Part 2 · 工作流工程（模块 6–9）

### 模块 6 · 常见工作流模式

围绕 Validate、Build、Deploy、Automate 四类范式，跑通 Node.js、Python、React、Django 和 Docker 工作流。

### 模块 7 · 云部署实战

使用 OIDC 对接 AWS、GCP 或 Azure，实践 GitHub Pages、Kubernetes 和静态站点部署，理解 CD 工作流的结构。

### 模块 8 · 环境与发布治理

用 Environments、Protection Rules、Required Reviewers 和 Wait Timer 管理多环境发布，并实现定时任务与自动 Release。

### 模块 9 · 开发者体验

使用 `act` 在本地运行工作流，结合 `ACTIONS_STEP_DEBUG` 和 `RUNNER_DEBUG` 定位缓存、权限与环境差异问题。

## Part 3 · 端到端落地（模块 10–11）

### 模块 10 · 最佳实践

从缓存、矩阵和 Runner 选型优化性能；用最小权限、OIDC 和 SHA 锁定加强安全；了解 Self-hosted Runner 与 ARC 自动扩缩。

### 模块 11 · Capstone 综合实战

把统一测试、Docker 构建与推送、GitOps manifests、Release、Stale 清理和 Timing 导出编排成一套真实项目流水线。

## 练习顺序

| 练习阶段 | 建议产物                                                    |
| -------- | ----------------------------------------------------------- |
| 先跑通   | 一个只做 checkout 和测试的 CI workflow                      |
| 再组合   | 一个包含 Matrix、Cache 和 Artifact 的多 Job workflow        |
| 做治理   | 一个带 OIDC、Environment 审批和 Concurrency 的部署 workflow |
| 做复用   | 一个 Composite Action 或 Reusable Workflow                  |
| 做整合   | Capstone 微服务流水线与运行耗时基线                         |

## 后续内容

基础课程完成后，站点会继续补充专题课程，并跟进 GitHub Actions 的新能力、Runner 生态、Marketplace 安全公告和社区实践。更新内容会通过首页与导航栏持续发布。

返回[课程导学](/guide/start/introduction)查看第一个可运行示例。
