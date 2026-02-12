# TODO (Week1-Week8)

## Week1 - 骨架与规范

- [x] 初始化 React + TypeScript(strict) + Vite + pnpm
- [x] 引入 ESLint / Prettier / Husky / Commitlint
- [x] 建立基础页面结构（Home / Demo / Reports）
- [x] CI 跑 lint/typecheck/test/build

## Week2 - 样板页面 + 基线

- [x] 完成 Demo 交互页（列表/搜索/弹层/交互事件）
- [x] 引入 bundle 可视化报告生成（`artifacts/bundle/stats.html`）
- [x] 编写预算思路草案（`docs/BUDGET.md`）

## Week3 - Bundle Budget 门禁 1.0

- [x] 实现 `scripts/check-bundle.mjs`
- [x] CI 在 build 后执行 bundle budget gate
- [x] 将失败结果明确输出到日志和 JSON 报告

## Week4 - 报告体系 1.0

- [x] 预算脚本输出结构化 JSON 报告
- [x] 增加 `scripts/build-report.mjs` 汇总 markdown
- [x] CI 上传 artifacts（bundle/vitals/report/playwright）

## Week5 - Vitals 采集 1.0（先记录）

- [x] 接入 `web-vitals` 并在页面采集 CLS/LCP/INP
- [x] Playwright e2e 采集并写入 `artifacts/vitals/vitals.json`
- [x] CI 保留 vitals 产物

## Week6 - Vitals Budget 完善

- [x] 实现 `scripts/check-vitals.mjs`
- [x] 采用“2 次采样取最差值 + jitter buffer”策略
- [x] 更新 `docs/BUDGET.md` 的阈值调整与误报处理策略

## Week7 - Vitals 门禁生效 + 回归链路

- [x] CI 增加 vitals budget gate
- [x] 提供慢速开关（`?slowMode=1` / `SLOW_MODE=1`）演示回归
- [x] 提供强制失败开关（`VITALS_BUDGET_FORCE_FAIL=1`）快速验证

## Week8 - 收敛与打磨

- [x] 收紧阈值并固化到 `scripts/budget-config.mjs`
- [x] 完善 `README.md`、`docs/REPORTS.md`
- [x] 完整验收命令可运行
