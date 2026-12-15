# Tasks

- [x] Task 1: 左栏图片区改为 320px 透明容器
  - [x] SubTask 1.1: 图片容器 className 改为 `w-full h-[320px] flex items-center justify-center`
  - [x] SubTask 1.2: 左图 className 改为 `max-h-full max-w-full object-contain rounded-lg cursor-zoom-in transition hover:brightness-110`
  - [x] SubTask 1.3: "暂无图表"占位改为 `flex items-center justify-center w-full h-full text-sm md:text-base text-gray-500 dark:text-[#9CA3AF]`

- [x] Task 2: 右栏图片区改为 320px 透明容器
  - [x] SubTask 2.1: 图片容器 className 与左栏一致
  - [x] SubTask 2.2: 右图 className 与左栏一致
  - [x] SubTask 2.3: "暂无图表"占位与左栏一致

- [x] Task 3: 校验
  - [x] SubTask 3.1: 确认卡片 `h-full flex flex-col` 与说明文字 `mt-auto pt-4` 未被改动
  - [x] SubTask 3.2: 运行 `npm run build` 确认无编译错误（exit 0，built in 3.70s）
  - [x] SubTask 3.3: 确认未执行 git push

# Task Dependencies
- Task 2 与 Task 1 在同一文件不同区块，由同一实现代理顺序完成
- Task 3 依赖 Task 1、Task 2 完成
