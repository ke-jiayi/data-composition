# Tasks

- [x] Task 1: 左栏相框与图片改为自适应高度
  - [x] SubTask 1.1: 相框 className 改为 `w-full bg-[#0B1220] rounded-lg overflow-hidden`
  - [x] SubTask 1.2: 左图 className 改为 `w-full h-auto object-contain rounded-lg cursor-zoom-in transition hover:brightness-110`
  - [x] SubTask 1.3: "暂无图表"占位改为不依赖容器高度（加 `py-16`，保留居中与文字样式）
  - [x] SubTask 1.4: 说明文字 className 由 `mt-4` 改为 `mt-auto pt-4`

- [x] Task 2: 右栏相框与图片改为自适应高度
  - [x] SubTask 2.1: 相框 className 与左栏完全一致
  - [x] SubTask 2.2: 右图 className 与左栏完全一致
  - [x] SubTask 2.3: "暂无图表"占位写法与左栏一致
  - [x] SubTask 2.4: 说明文字 className 与左栏一致

- [x] Task 3: 构建与回归校验
  - [x] SubTask 3.1: 运行 `npm run build` 确认无编译错误（exit 0，built in 2.85s）
  - [x] SubTask 3.2: 本地预览深浅两种主题，确认图片填满相框无缝隙、左右卡片仍等高、文字贴底、灯箱可用
  - [x] SubTask 3.3: 确认未执行 git push

# Task Dependencies
- Task 2 与 Task 1 在同一文件的不同区块，由同一实现代理顺序完成
- Task 3 依赖 Task 1、Task 2 完成
