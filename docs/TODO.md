# TODO (Resume-grade Iteration)

## Milestone 1 - 产品闭环（页面与路径）

- [x] 新增业务化信息架构：`Home` / `Catalog` / `Detail` / `Favorites` / `Reports`
- [x] 打通用户路径 A：`Catalog -> Detail -> Add Favorite`
- [x] 打通用户路径 B：`Favorites -> Open Detail -> Remove/Clear`
- [x] 路由保留 `Demo` 作为 Web Vitals 采样页

## Milestone 2 - 异常与稳定性

- [x] 统一异步状态：加载态 / 空态 / 错误态 / 重试
- [x] 增加全局 `GlobalErrorBoundary`
- [x] 增加资源加载失败兜底：`ImageWithFallback`
- [x] 保留故障注入参数：`?fail=1` / `?empty=1` / `?slowMode=1`

## Milestone 3 - 质量与自动化

- [x] 单元测试覆盖关键状态函数（favorites store）
- [x] e2e 新增关键业务路径（user-flow）
- [x] e2e 保留 vitals 采样链路（budget gate 依赖）
- [x] 本地验收：`pnpm lint/typecheck/test/build/test:e2e`
- [x] CI 验收：quality + bundle budget + vitals budget 全绿

## Milestone 4 - 性能与证据

- [x] 新增 `docs/PERF_LOG.md` 记录 baseline 与优化对比
- [x] 优化 #1：路由级懒加载，降低主入口包体积
- [x] 优化 #2：降低目录/详情请求延迟，缩短关键路径等待
- [x] 提供可复现实验步骤（本地命令 + 对照指标）

## Milestone 5 - 交付与部署

- [x] README 升级为面试可读版本（定位/架构/取舍/限制/运行/部署）
- [x] 新增 GitHub Pages 部署工作流（`deploy-pages.yml`）
- [x] 提供线上 Demo 链接
