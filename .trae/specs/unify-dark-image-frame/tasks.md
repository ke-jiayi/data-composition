# Tasks

- [x] Task 1: 统一左栏相框与图片样式
  - [x] SubTask 1.1: 相框 className 改为 `w-full aspect-[16/10] bg-[#0B1220] rounded-lg overflow-hidden flex items-center justify-center`
  - [x] SubTask 1.2: 左图 className 改为 `max-h-full max-w-full object-contain cursor-zoom-in transition hover:brightness-110`（按确认去掉 `p-2`），保留 `onClick` 与 `onError`

- [x] Task 2: 统一右栏相框与图片样式
  - [x] SubTask 2.1: 相框 className 与左栏完全一致
  - [x] SubTask 2.2: 右图 className 与左栏完全一致，保留 `onClick` 与 `onError`

- [x] Task 3: 构建与观感校验
  - [x] SubTask 3.1: 运行 `npm run build` 确认无编译错误
  - [x] SubTask 3.2: 本地预览浅色/深色两种主题，确认无灰边、图片居中不变形、灯箱功能仍可用
  - [x] SubTask 3.3: 确认未执行 git push

# Task Dependencies
- Task 2 与 Task 1 在同一个文件的不同区块，由同一实现代理顺序完成
- Task 3 依赖 Task 1、Task 2 完成
