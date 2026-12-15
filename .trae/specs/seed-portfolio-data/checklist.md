# Checklist

- [x] `seedIfEmpty()` 位于 `src/utils/db.ts` 并从该模块导出
- [x] 种子写入复用现有 `initDB()`，未新增任何 `openDB` / `upgrade` 定义
- [x] 库名仍为 `dataPortfolioDB`，版本号仍为 `3`，store（folders/datasets/data/cleaningLogs/charts）与索引（by-dataset）定义未改动
- [x] `datasets` 非空时直接跳过，不执行 fetch、不写入、不覆盖已有数据
- [x] `datasets` 为空时通过 `fetch('/portfolio-seed.json')` 加载数据
- [x] 写入顺序为 folders → datasets → data → cleaningLogs → charts
- [x] 每个 store 使用独立 `readwrite` 事务，且逐个 `await tx.done`
- [x] 种子流程异常被 catch，应用照常渲染（无白屏、不向上抛错中断启动）
- [x] `src/main.tsx` 中 `await seedIfEmpty()` 早于 `createRoot(...).render(...)`
- [x] 未改动任何页面、路由、样式文件；未新增依赖（package.json 无变化）
- [x] `npm run build` 通过
