# FE Perf Governance Console

一个“简历级完整交付”的前端性能治理样板应用：

- 产品闭环：可跑通的业务路径（列表/详情/收藏管理）
- 工程闭环：质量门禁 + CI + E2E + 性能预算
- 证据闭环：可复现报告与优化日志

线上 Demo（GitHub Pages）：

- https://emblemwu.github.io/fe-perf-budget/

## 项目定位

用于展示候选人在前端工程化与性能治理上的完整交付能力：

- 能定义预算（Bundle + Web Vitals）
- 能建立可观测性与报告
- 能在 CI 做 fail-fast 门禁
- 能说明优化过程与取舍

## 功能与用户路径

页面：

- `Home`
- `Catalog`（列表 + 搜索 + 收藏）
- `Component Detail`（详情 + 清单 + 收藏）
- `Favorites`（管理/移除/清空）
- `Reports`
- `Vitals Demo`

两条用户路径：

1. `Catalog -> Detail -> Add Favorite -> Favorites`
2. `Favorites -> Open Detail -> Remove/Clear`

## 技术栈

- React + TypeScript(strict) + Vite + pnpm
- Vitest + Playwright
- web-vitals
- GitHub Actions（质量+预算门禁）
- GitHub Pages（可选部署）

## 架构分层

```text
src/
  app/        # router/layout/providers/error-boundary
  pages/      # route pages
  features/   # catalog/favorites domain logic
  ui/         # reusable ui + feedback + fallback
  lib/        # async hooks, vitals, reporting helpers
scripts/      # bundle/vitals/report checks
```

## 关键工程能力

- Bundle Budget：
  - `scripts/check-bundle.mjs` 检查 total/entry/gzip/brotli
  - 超阈值 CI 失败
- Vitals Budget：
  - Playwright e2e 生成 `vitals.json`
  - `scripts/check-vitals.mjs` 用“2 次采样取最差 + jitter buffer”判定
- 失败演示：
  - `BUNDLE_BUDGET_FORCE_FAIL=1 pnpm budget:bundle`
  - `VITALS_BUDGET_FORCE_FAIL=1 pnpm budget:vitals`
  - `SLOW_MODE=1 pnpm test:e2e && pnpm budget:vitals`

## 状态与异常处理

- 异步状态：加载态 / 空态 / 错误态 / 重试
- 全局兜底：`GlobalErrorBoundary`
- 资源失败兜底：`ImageWithFallback`

## 性能证据

见 `docs/PERF_LOG.md`：

- baseline
- 两次优化对比
- 复现实验步骤

## 本地运行

```bash
pnpm install
pnpm dev
```

质量验证：

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

预算与报告：

```bash
pnpm build:analyze
pnpm budget:bundle
pnpm budget:vitals
pnpm report:summary
```

## CI / 部署

- CI：`.github/workflows/ci.yml`
- Pages：`.github/workflows/deploy-pages.yml`

## 设计取舍

- 选择本地 mock API（而非真实后端）以聚焦前端治理能力展示。
- 预算阈值采用“可执行+可演示”策略，支持强制失败和回归开关。
- 路由懒加载优先优化入口成本，接受多 chunk 带来的请求管理复杂度。

## 已知限制

- Vitals 在 headless 环境可能出现 `INP=0` 的平台差异。
- 当前数据规模为演示级，未引入真实后端分页与鉴权。
- Pages 部署为静态站点，不包含后端日志系统联动。
