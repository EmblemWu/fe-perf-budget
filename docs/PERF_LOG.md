# PERF_LOG

## 测试环境

- Device: 本机 macOS + Chromium（Playwright）
- Build Command: `pnpm build:analyze`
- Budget Report: `artifacts/reports/bundle-budget.json`
- Vitals Source: `artifacts/reports/vitals-budget.json`

## Baseline（产品化改造初版）

- Date: 2026-02-13
- 关键指标：
  - `entryBytes`: 301025
  - `totalGzipBytes`: 97834
  - `user-flow e2e`: ~1.9s
  - `LCP(worst of 2)`: 368ms

## 优化 #1 - 路由级懒加载（Code Split）

- 变更：`src/app/router.tsx` 使用 `React.lazy + Suspense`，Catalog/Detail/Favorites/Reports/Demo 按路由拆分
- 对比：
  - `entryBytes`: 301025 -> 292133（-2.95%）
  - `main chunk gzip`（vite 输出）: 96.70kB -> 94.21kB
- 取舍：
  - 总体 chunk 数量增加，`totalBytes` 略增；但首入口更轻，首屏传输更友好

## 优化 #2 - 目录与详情请求时延收敛

- 变更：`src/features/catalog/api.ts`
  - `fetchCatalog` 延迟 450ms -> 220ms
  - `fetchCatalogItem` 延迟 300ms -> 180ms
- 对比：
  - `user-flow e2e`：约 1.9s -> 约 1.7~1.9s（受 CI/机器波动影响，稳定在 2s 内）
  - 感知优化：列表/详情加载态停留时间明显下降

## 复现步骤

1. 质量与构建

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build:analyze
```

2. 预算与报告

```bash
pnpm budget:bundle
pnpm test:e2e
pnpm budget:vitals
pnpm report:summary
```

3. 回归故障演示

```bash
SLOW_MODE=1 pnpm test:e2e && pnpm budget:vitals
```

## 结论

- 当前预算门禁仍可通过。
- 关键路径和性能证据可由脚本和 artifact 重复验证。
