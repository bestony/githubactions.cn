---
title: 课程导学
description: 从 CI/CD 心智模型开始，循序掌握 GitHub Actions 的工作流语法、工程实践与真实项目交付。
---

# 课程导学

欢迎来到 **GitHub Actions，从入门到实践**。这是一套面向中文开发者的实践型课程：先建立自动化交付的心智模型，再逐步把一个简单的 workflow 演进为可复用、可观测、可治理的交付流水线。

## 学习目标

- 理解 CI/CD 解决的问题，以及部署频率、前置时间和变更失败率之间的关系。
- 掌握 `Event → Workflow → Job → Step → Action` 这条核心链路。
- 能独立编写、调试和维护常见的 GitHub Actions 工作流。
- 将缓存、矩阵、权限、OIDC、环境审批等能力组合到真实项目中。

## 三段学习路径

| 阶段                | 模块  | 学习重点                                                   |
| ------------------- | ----- | ---------------------------------------------------------- |
| Part 1 · 平台基础   | 0–5   | 核心概念、YAML 数据流、Runner、Marketplace 与自定义 Action |
| Part 2 · 工作流工程 | 6–9   | 多语言 CI、云部署、发布治理、本地调试与排错                |
| Part 3 · 端到端落地 | 10–11 | 性能与安全最佳实践，以及 Capstone 综合实战                 |

## 推荐学习方式

1. 先阅读概念说明，再复制最小示例到自己的仓库中运行。
2. 每完成一个模块，主动修改触发器、权限或输入参数，观察运行结果的变化。
3. 把练习中的 workflow 保存在一个专用仓库里，逐步积累可复用的 Action 和片段。

## 第一个 workflow

把下面的文件保存为 `.github/workflows/hello.yml`，推送到 GitHub 后即可在 Actions 页面看到运行结果：

```yaml
name: Hello Actions

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

jobs:
  greet:
    runs-on: ubuntu-latest
    steps:
      - name: Check out the repository
        uses: actions/checkout@v4
      - name: Print a greeting
        run: echo "Hello from GitHub Actions!"
```

这个例子已经包含了一个完整工作流的基本骨架：触发器 `on`、作业 `jobs`、Runner、步骤 `steps`，以及最小化的 `GITHUB_TOKEN` 权限。后续模块会在此基础上加入测试、构建、发布和治理能力。

## 下一步

继续阅读[基础课程大纲](/guide/start/getting-started)，了解模块 0–11 的完整安排，再按自己的项目选择练习顺序。
