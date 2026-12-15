# Tasks

- [x] Task 1: 在数据库模块新增 `seedIfEmpty()` 种子写入函数（`src/utils/db.ts`）
  - [x] SubTask 1.1: 用 `initDB()` 打开数据库，读取 `datasets` 数量判断是否为空（可复用 `isDBEmpty()`）
  - [x] SubTask 1.2: 非空时直接返回（不 fetch、不写入，绝不覆盖）
  - [x] SubTask 1.3: 为空时 `fetch('/portfolio-seed.json')` 并解析为 `{ folders, datasets, data, cleaningLogs, charts }`
  - [x] SubTask 1.4: 按 `folders → datasets → data → cleaningLogs → charts` 顺序写入，每个 store 独立 `readwrite` 事务并 `await tx.done`
  - [x] SubTask 1.5: 整段逻辑用 try/catch 包裹，失败仅 `console.warn/error` 后安静返回，不向上抛错
- [x] Task 2: 修改入口启动顺序（`src/main.tsx`）
  - [x] SubTask 2.1: 将渲染改为 async 启动流程，先 `await seedIfEmpty()` 再 `createRoot(...).render(...)`
  - [x] SubTask 2.2: 保持主题初始化（localStorage `theme`）在渲染前执行，顺序不被打乱
- [x] Task 3: 构建验证
  - [x] SubTask 3.1: 执行 `npm run build`（`tsc -b && vite build`）确认通过

# Task Dependencies
- Task 2 依赖 Task 1（需要 `seedIfEmpty` 导出）
- Task 3 依赖 Task 1、Task 2
