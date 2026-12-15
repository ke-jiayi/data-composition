# Tasks

- [x] Task 1: 回退 ProjectDetailPage.tsx 的代码映射改动
  - [x] SubTask 1.1: 删除 `CITY_RURAL1_CODE` 常量及其两行注释（共 116 行）
  - [x] SubTask 1.2: 删除 `CODE_MAP` 中的 `'城乡1': CITY_RURAL1_CODE,`
  - [x] SubTask 1.3: 确认 `CODE_MAP` 恢复为 `城市1–5` / `农村1–5` 十项，`resolveDefaultCode` 逻辑未变

- [x] Task 2: 确认未误伤其它改动
  - [x] SubTask 2.1: `ComparisonPage.tsx` 的 `city5.rightTitle`（食品六类均值趋势对比）、`rightDesc` 保留
  - [x] SubTask 2.2: `ProjectDetailPage.tsx` 其余代码常量、`WORKBUDDY_CODE_MAP`、`CLEANING_STEPS_MAP` 未变

- [x] Task 3: 校验
  - [x] SubTask 3.1: 全量检索 `CITY_RURAL1_CODE` / `城乡1` 无残留（仅剩 ComparisonPage 的图片路径）
  - [x] SubTask 3.2: 运行 `npm run build` 通过（exit 0，built in 3.95s）
  - [x] SubTask 3.3: 未执行 git push

- [ ] Task 4: 规格文档清理（未执行）
  - [ ] SubTask 4.1: 删除 `.trae/specs/add-city-rural1-code-mapping/`
  - 说明：Spec 模式禁止删除规格文档，需用户手动删除或显式授权后处理

# Task Dependencies
- Task 3 依赖 Task 1、Task 2 完成
