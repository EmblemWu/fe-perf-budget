# FE Performance Budget Template

一个可运行、可部署的 React + TypeScript 模板工程，用于演示前端性能治理闭环：

- Performance Budget（Bundle + Web Vitals）
- 可观测性（web-vitals 采集 + 报告）
- CI 门禁（预算超阈值直接失败）

## 技术栈

- React + TypeScript(strict) + Vite + pnpm
- Vitest + Playwright
- web-vitals
- GitHub Actions

## 我做了什么治理体系

- Bundle Budget：构建后统计 `dist/assets` 的总大小、主入口大小、gzip/brotli 大小并门禁。
- Vitals Budget：Playwright 打开真实页面采集 `LCP/CLS/INP`，写入 `vitals.json` 后门禁。
- 报告体系：输出 JSON + Markdown 摘要，并在 CI 上传 artifact。
- 回归演示：支持 `slowMode` 和 `FORCE_FAIL` 开关验证失败链路。

## 目录

```text
src/
  app/
  pages/
  ui/
  lib/
    budget/
    vitals/
    report/
scripts/
  check-bundle.mjs
  check-vitals.mjs
  build-report.mjs
docs/
  TODO.md
  BUDGET.md
  REPORTS.md
.github/workflows/ci.yml
```

## 本地复现

```bash
pnpm install
pnpm dev
```

### 质量与构建

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build:analyze
```

### 预算门禁

```bash
pnpm budget:bundle
pnpm test:e2e
pnpm budget:vitals
pnpm report:summary
```

## 演示门禁失败

```bash
BUNDLE_BUDGET_FORCE_FAIL=1 pnpm budget:bundle
VITALS_BUDGET_FORCE_FAIL=1 pnpm budget:vitals
SLOW_MODE=1 pnpm test:e2e && pnpm budget:vitals
```

## CI 说明

- workflow: `.github/workflows/ci.yml`
- 必跑项：`lint` / `typecheck` / `test` / `build:analyze` / `budget checks`
- 任一预算超阈值即失败，阻断合并

## 手动配置（你需要操作）

- 在 GitHub 仓库启用 Actions（默认通常已开启）。
- 若要启用受保护分支，请把 CI workflow 设为 required status check。
- 可选部署（Vercel/Netlify/GitHub Pages）不需要 secrets；若使用私有平台按平台要求配置最小发布令牌。
