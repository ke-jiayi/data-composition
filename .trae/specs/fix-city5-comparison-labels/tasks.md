# Tasks

- [x] Task 1: 修正 city5 文案
  - [x] SubTask 1.1: `city5.rightTitle` 改为 `'食品六类均值趋势对比'`（L53）
  - [x] SubTask 1.2: `city5.rightDesc` 改为无总指数行、六类简单均值的说明（L54）

- [x] Task 2: 核对不改动项
  - [x] SubTask 2.1: 确认下拉菜单仍含 `城市5 vs 农村5`
  - [x] SubTask 2.2: 确认 city5 两张图片路径分别为 `/images/城乡5_对比图.png`、`/images/城乡5_WorkBuddy对比图.png`，且 `public/images` 下两文件存在
  - [x] SubTask 2.3: 确认 city1 / city2 / city4 字段与左栏标题「各分类指数对比」未改动
  - [x] SubTask 2.4: 确认图片容器 `w-full h-[420px] flex items-center justify-center`、图片 `w-full h-full object-contain` 等对齐规则未改动

- [x] Task 3: 校验
  - [x] SubTask 3.1: 运行 `npm run build` 确认无编译错误（exit 0，built in 3.71s）
  - [x] SubTask 3.2: 确认未执行 git push

# Task Dependencies
- Task 2、Task 3 依赖 Task 1 完成
