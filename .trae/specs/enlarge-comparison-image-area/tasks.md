# Tasks

- [x] Task 1: 放大左栏图片区
  - [x] SubTask 1.1: 图片容器 className 改为 `w-full h-[420px] flex items-center justify-center`
  - [x] SubTask 1.2: 左图 className 改为 `w-full h-full object-contain rounded-lg cursor-zoom-in transition hover:brightness-110`（去掉 `max-h-[240px]`、`max-w-full`）
  - [x] SubTask 1.3: 确认"暂无图表"占位仍为 `w-full h-full` 居中

- [x] Task 2: 放大右栏图片区
  - [x] SubTask 2.1: 图片容器 className 与左栏一致
  - [x] SubTask 2.2: 右图 className 与左栏一致

- [x] Task 3: 放宽外层容器
  - [x] SubTask 3.1: 最外层内容 div `max-w-6xl` 改为 `max-w-[1400px]`

- [x] Task 4: 校验
  - [x] SubTask 4.1: 确认卡片 `h-full flex flex-col`、Grid `items-stretch`、文字 `mt-auto pt-4` 未被改动
  - [x] SubTask 4.2: 确认卡片内边距 `p-3 md:p-4` 保持（已小于用户举例值，不再减小）
  - [x] SubTask 4.3: 运行 `npm run build` 确认无编译错误（exit 0，built in 4.05s）
  - [x] SubTask 4.4: 确认未执行 git push、未改动其它页面

# Task Dependencies
- Task 2 与 Task 1 在同一文件不同区块，由同一实现代理顺序完成
- Task 4 依赖 Task 1–3 完成
