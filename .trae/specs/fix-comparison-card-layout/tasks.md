# Tasks

- [x] Task 1: 修复左栏卡片排版（各分类指数对比）
  - [x] SubTask 1.1: 确认外层容器为 `h-full flex flex-col`
  - [x] SubTask 1.2: 图片容器 className 改为 `flex-1 flex flex-col items-center justify-center p-4 min-h-[220px]`
  - [x] SubTask 1.3: 图片 className 改为 `object-contain max-h-[400px] w-full rounded-lg`
  - [x] SubTask 1.4: 描述文字 className 加上 `mt-auto`（并保留与图片的垂直间距）

- [x] Task 2: 修复右栏卡片排版（总指数趋势对比）
  - [x] SubTask 2.1: 确认外层容器为 `h-full flex flex-col`
  - [x] SubTask 2.2: 图片容器 className 改为 `flex-1 flex flex-col items-center justify-center p-4 min-h-[220px]`
  - [x] SubTask 2.3: 图片 className 改为 `object-contain max-h-[400px] w-full rounded-lg`
  - [x] SubTask 2.4: 描述文字 className 加上 `mt-auto`（并保留与图片的垂直间距）

- [x] Task 3: 本地构建校验
  - [x] SubTask 3.1: 运行 `npm run build`（或 `npx tsc --noEmit`）确认无类型/编译错误
  - [x] SubTask 3.2: 本地启动预览，切换 5 个对比组确认左右等高、图片不变形、文字贴底

# Task Dependencies
- Task 2 与 Task 1 相互独立，可并行
- Task 3 依赖 Task 1、Task 2 完成
