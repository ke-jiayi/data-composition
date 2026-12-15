# 首次访问自动注入作品集种子数据 Spec

## Why
项目的数据集目前只存在于开发者本机浏览器 IndexedDB 中，访客首次打开时看到的是空目录，无法看到任何数据成果。需要把已导出的全量数据（`public/portfolio-seed.json`）在首次渲染前自动写入访客本地 IndexedDB，使访客开箱即可看到 10 个数据集。

## What Changes
- 在现有 IndexedDB 工具模块中新增 `seedIfEmpty()`：仅当 `datasets` store 为空时，`fetch('/portfolio-seed.json')` 并按 `folders → datasets → data → cleaningLogs → charts` 顺序写入。
- 修改应用入口，使 `seedIfEmpty()` 在 `createRoot(...).render(...)` 之前完成（await）。
- 不新增依赖、不修改数据库名称/版本号/store/索引定义、不改动任何页面、路由与样式。

## Impact
- Affected specs: 本地数据持久化（IndexedDB 初始化）、应用启动流程
- Affected code:
  - `src/utils/db.ts`（新增种子数据写入函数，复用既有 `initDB` / `DB_NAME` / `DB_VERSION` / schema）
  - `src/main.tsx`（启动流程改为先 await 种子写入再 render）

## 现状（代码调研结论）
- db 文件：`src/utils/db.ts`
- 库名：`dataPortfolioDB`
- 版本号：`3`
- store 与索引：
  - `folders`：keyPath `id`，无索引
  - `datasets`：keyPath `id`，无索引
  - `data`：keyPath `id`，索引 `by-dataset` → `datasetId`
  - `cleaningLogs`：keyPath `id`，索引 `by-dataset` → `datasetId`
  - `charts`：keyPath `id`，索引 `by-dataset` → `datasetId`
- 已有可复用能力：`initDB()`（含 upgrade 定义，单例缓存）、`isDBEmpty()`（datasets 为空判定）
- 种子文件 `public/portfolio-seed.json`：约 29 KB，顶层键 `datasets(10) / data(116) / cleaningLogs(0) / charts(0) / folders(2)`；`data` 记录已自带 `id` 与 `datasetId`，与 store 定义一致。

## ADDED Requirements

### Requirement: 首次访问自动注入种子数据
系统 SHALL 在应用首次渲染前，检查 IndexedDB 中 `datasets` store 是否为空；为空时从 `/portfolio-seed.json` 加载数据并写入本地数据库，非空时跳过且不覆盖任何已有数据。

#### Scenario: 访客首次打开（库为空）
- **WHEN** 访客首次打开站点且本地 `datasets` 为空
- **THEN** 系统在渲染前完成 `portfolio-seed.json` 的 fetch 与写入，页面直接展示 10 个数据集、2 个文件夹及对应数据行

#### Scenario: 已有数据（本地开发或回访）
- **WHEN** 本地 `datasets` 中已有任一数据集
- **THEN** 系统跳过 fetch 与写入，保留原有数据不变

#### Scenario: 种子写入失败
- **WHEN** fetch 失败、JSON 解析失败或 IndexedDB 写入抛错
- **THEN** 系统捕获异常（不向调用方抛出、不中断启动），照常渲染应用，不出现白屏

### Requirement: 复用既有数据库定义
系统 SHALL 复用 `src/utils/db.ts` 中的库名 `dataPortfolioDB`、版本号 `3` 与既有 store/索引定义，不得新增 `openDB`/`upgrade` 定义。

#### Scenario: 版本一致性
- **WHEN** 种子写入打开数据库
- **THEN** 使用与现有业务代码完全相同的库名与版本号，不触发 `VersionError`

### Requirement: 写入顺序与事务隔离
系统 SHALL 按 `folders → datasets → data → cleaningLogs → charts` 顺序写入，每个 store 使用独立的 `readwrite` 事务并 `await` 完成后再进入下一个 store。

#### Scenario: 顺序写入
- **WHEN** 执行种子写入
- **THEN** 每个 store 一个事务，前一个事务 `done` 后才开启下一个，且外键关联（`data.datasetId`、`folders.id`）在写入时已存在

### Requirement: 启动顺序
系统 SHALL 在入口文件中先 `await seedIfEmpty()`，之后才调用 `createRoot(...).render(...)`。

#### Scenario: 入口启动
- **WHEN** 应用启动
- **THEN** 种子逻辑完成后才开始渲染 React 根节点

## MODIFIED Requirements
无

## REMOVED Requirements
无
