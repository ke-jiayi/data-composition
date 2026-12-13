# Tasks

- [x] Task 1: 重构左栏卡片内部布局（各分类指数对比）
  - [x] SubTask 1.1: 确认卡片外层为 `h-full flex flex-col`，父级 Grid 为 `items-stretch`
  - [x] SubTask 1.2: 图片容器 className 改为 `w-full aspect-[16/10] bg-gray-100 dark:bg-[#0B1220] rounded-lg overflow-hidden`
  - [x] SubTask 1.3: `<img>` className 改为 `w-full h-full object-contain p-2`
  - [x] SubTask 1.4: 说明文字 `<p>` className 由 `... mt-auto pt-3` 改为 `... mt-4`

- [x] Task 2: 重构右栏卡片内部布局（总指数趋势对比）
  - [x] SubTask 2.1: 确认卡片外层为 `h-full flex flex-col`，父级 Grid 为 `items-stretch`
  - [x] SubTask 2.2: 图片容器 className 改为 `w-full aspect-[16/10] bg-gray-100 dark:bg-[#0B1220] rounded-lg overflow-hidden`
  - [x] SubTask 2.3: `<img>` className 改为 `w-full h-full object-contain p-2`
  - [x] SubTask 2.4: 说明文字 `<p>` className 由 `... mt-auto pt-3` 改为 `... mt-4`

- [x] Task 3: 构建与对齐校验
  - [x] SubTask 3.1: 运行 `npm run build` 确认无编译错误
  - [x] SubTask 3.2: 本地预览切换 5 个对比组，确认左右相框同尺寸、图片完整居中不变形、文字间距一致
  - [x] SubTask 3.3: 确认未执行 git push

# Task Dependencies
- Task 2 与 Task 1 位于同一文件不同区块，由同一实现代理顺序完成
- Task 3 依赖 Task 1、Task 2 完成
