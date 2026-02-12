# 性能预算策略

## 1. 预算对象

- Bundle Budget（Week3 生效）：
  - `totalBytes`：`dist/assets` 下 js/css 总大小
  - `entryBytes`：主入口 js（按体积最大 js 近似）
  - `totalGzipBytes` / `totalBrotliBytes`
- Web Vitals Budget（Week7 生效）：
  - `LCP`、`CLS`、`INP`

## 2. 当前阈值（Week8 收敛后）

来自 `scripts/budget-config.mjs`：

- Bundle
  - `totalBytes <= 310KB`
  - `entryBytes <= 300KB`
  - `totalGzipBytes <= 105KB`
  - `totalBrotliBytes <= 90KB`
- Vitals
  - `LCP <= 2500ms`
  - `CLS <= 0.1`
  - `INP <= 200ms`

## 3. 波动处理与误报策略

- Vitals 采样策略：同一流程跑 2 次，取每个指标最差值进行判断。
- jitter buffer：
  - `LCP +200ms`
  - `CLS +0.02`
  - `INP +25ms`
- 一次失败处理：
  - 先看 `artifacts/vitals/vitals.json` 是否出现异常尖峰。
  - 若异常来自 CI 环境抖动，先复跑；连续失败才认定回归。

## 4. 阈值调整规则

- 仅允许在以下场景调整阈值：
  - 业务新增不可避免的静态资源且已做拆包/懒加载。
  - 性能基线经过 1 周观测稳定后，需适度收紧。
- 调整流程：
  - PR 中必须同时更新 `scripts/budget-config.mjs` + `docs/BUDGET.md`。
  - 说明“原因、前值、后值、验证报告”。

## 5. 演示失败链路

- Bundle 强制失败：`BUNDLE_BUDGET_FORCE_FAIL=1 pnpm budget:bundle`
- Vitals 强制失败：`VITALS_BUDGET_FORCE_FAIL=1 pnpm budget:vitals`
- 回归模拟：`SLOW_MODE=1 pnpm test:e2e && pnpm budget:vitals`
