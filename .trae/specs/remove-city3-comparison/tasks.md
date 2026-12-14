# Tasks

- [x] Task 1: 删除 city3 数据与类型
  - [x] SubTask 1.1: `ComparisonKey` 类型移除 `'city3'`（L5）
  - [x] SubTask 1.2: `COMPARISON_DATA` 删除 `city3: { ... }` 整项
  - [x] SubTask 1.3: 确认 `city3` 项前后的逗号与对象结构合法（`city2` 与 `city4` 之间正确衔接）

- [x] Task 2: 下拉菜单移除选项
  - [x] SubTask 2.1: 删除 `<option value="city3">城市3 vs 农村3</option>`
  - [x] SubTask 2.2: 确认剩余四项 option 顺序为城市1、城市2、城市4、城市5

- [x] Task 3: 校验
  - [x] SubTask 3.1: 确认 `useState<ComparisonKey>('city1')` 仍为默认值（无需改动）
  - [x] SubTask 3.2: 运行 `npm run build` 确认无类型/编译错误（exit 0，built in 3.81s）
  - [x] SubTask 3.3: 确认未执行 git push

# Task Dependencies
- Task 2 依赖 Task 1（类型与数据先移除，避免残留引用）
- Task 3 依赖 Task 1、Task 2 完成
