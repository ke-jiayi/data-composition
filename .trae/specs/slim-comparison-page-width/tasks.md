# Tasks

- [x] Task 1: 收窄页面宽度
  - [x] SubTask 1.1: 外层 `max-w-[1400px] mx-auto` 改为 `max-w-[1200px] mx-auto`（L78）

- [x] Task 2: 图片容器改为固定比例
  - [x] SubTask 2.1: 左右容器 `w-full h-[420px] flex items-center justify-center` 改为 `w-full aspect-[11.5/6.2] flex items-center justify-center`

- [x] Task 3: 校验
  - [x] SubTask 3.1: 确认图片 `w-full h-full object-contain`、卡片 `h-full flex flex-col`、Grid `items-stretch`、文字 `mt-auto pt-4` 未改动
  - [x] SubTask 3.2: 运行 `npm run build` 确认无编译错误（exit 0，built in 4.29s）
  - [x] SubTask 3.3: 确认未执行 git push

# Task Dependencies
- Task 3 依赖 Task 1、Task 2 完成
