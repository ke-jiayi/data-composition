# Tasks

- [x] Task 1: 左栏改为自适应铺满
  - [x] SubTask 1.1: 图片容器 className 改为 `w-full flex flex-col`
  - [x] SubTask 1.2: 左图 className 改为 `w-full h-auto object-contain rounded-lg cursor-zoom-in transition hover:brightness-110`
  - [x] SubTask 1.3: "暂无图表"占位改为 `flex items-center justify-center w-full py-16 text-sm md:text-base text-gray-500 dark:text-[#9CA3AF]`

- [x] Task 2: 右栏改为自适应铺满
  - [x] SubTask 2.1: 图片容器 className 与左栏一致
  - [x] SubTask 2.2: 右图 className 与左栏一致
  - [x] SubTask 2.3: "暂无图表"占位与左栏一致

- [x] Task 3: 构建与回归校验
  - [x] SubTask 3.1: 运行 `npm run build` 确认无编译错误（exit 0，built in 3.01s）
  - [x] SubTask 3.2: 本地预览深浅两主题，确认两图宽度一致且明显放大、卡片等高、文字贴底、灯箱可用
  - [x] SubTask 3.3: 确认未执行 git push

# Task Dependencies
- Task 2 与 Task 1 在同一文件的不同区块，由同一实现代理顺序完成
- Task 3 依赖 Task 1、Task 2 完成
