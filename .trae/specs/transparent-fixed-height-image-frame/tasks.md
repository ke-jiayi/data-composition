# Tasks

- [x] Task 1: 左栏改为透明固定高度相框
  - [x] SubTask 1.1: 相框 className 改为 `w-full h-[360px] flex items-center justify-center rounded-lg overflow-hidden`
  - [x] SubTask 1.2: 左图 className 改为 `max-h-full max-w-full object-contain cursor-zoom-in transition hover:brightness-110`（去掉 `w-full h-auto` 与 `rounded-lg`）
  - [x] SubTask 1.3: "暂无图表"占位改回 `flex items-center justify-center w-full h-full text-sm md:text-base text-gray-500 dark:text-[#9CA3AF]`

- [x] Task 2: 右栏改为透明固定高度相框
  - [x] SubTask 2.1: 相框 className 与左栏一致
  - [x] SubTask 2.2: 右图 className 与左栏一致
  - [x] SubTask 2.3: "暂无图表"占位与左栏一致

- [x] Task 3: 构建与回归校验
  - [x] SubTask 3.1: 运行 `npm run build` 确认无编译错误（exit 0，built in 3.43s）
  - [x] SubTask 3.2: 本地预览深浅两主题，确认等高等距、图片居中、无色差边框、灯箱可用
  - [x] SubTask 3.3: 确认未执行 git push

# Task Dependencies
- Task 2 与 Task 1 在同一文件的不同区块，由同一实现代理顺序完成
- Task 3 依赖 Task 1、Task 2 完成
