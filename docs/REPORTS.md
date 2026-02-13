# 报告查看指南

## 本地

1. 构建与分析

```bash
pnpm build:analyze
```

产物：

- `artifacts/bundle/stats.html`（可视化 treemap）
- `artifacts/bundle/stats.json`

2. Bundle 门禁

```bash
pnpm budget:bundle
```

产物：

- `artifacts/reports/bundle-budget.json`

3. 采集 Vitals + 门禁

```bash
pnpm test:e2e
pnpm budget:vitals
```

产物：

- `artifacts/vitals/vitals.json`
- `artifacts/reports/vitals-budget.json`

4. 汇总报告

```bash
pnpm report:summary
```

产物：

- `artifacts/reports/summary.md`

## CI

- 工作流：`.github/workflows/ci.yml`
- 执行顺序：
  - lint -> typecheck -> unit test -> build:analyze -> budget:bundle -> e2e(vitals+user-flow) -> budget:vitals
- artifact：
  - `artifacts/`
  - `playwright-report/`
  - `test-results/`

## Pages 部署

- 工作流：`.github/workflows/deploy-pages.yml`
- 线上地址：`https://emblemwu.github.io/fe-perf-budget/`
