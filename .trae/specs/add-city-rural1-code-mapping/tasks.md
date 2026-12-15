# Tasks

- [x] Task 1: 新增 CITY_RURAL1_CODE 常量
  - [x] SubTask 1.1: 在 `CODE_MAP` 之前（L430 起）插入 `const CITY_RURAL1_CODE = String.raw\`...\`;`
  - [x] SubTask 1.2: 代码内容严格取自 spec.md「附录：待写入的新代码全文」，逐行一致，不改缩进、不删行
  - [x] SubTask 1.3: 改用 `String.raw` 标签模板（而非普通模板字符串），确保 `\s` `\d` `\.` `\D` 等正则转义不被 JS 吃掉；已校验源码中反斜杠保留

- [x] Task 2: 注册 CODE_MAP 映射
  - [x] SubTask 2.1: 在 `CODE_MAP` 末尾（`'农村5': RURAL5_CODE,` 之后）追加 `'城乡1': CITY_RURAL1_CODE,`（L558）
  - [x] SubTask 2.2: 确认 `城市1–5`、`农村1–5` 十项映射与 `WORKBUDDY_CODE_MAP`、`CLEANING_STEPS_MAP` 均未改动

- [x] Task 3: 构建校验
  - [x] SubTask 3.1: 运行 `npm run build` 确认无 TS/编译错误（exit 0，built in 3.55s）
  - [x] SubTask 3.2: 确认未执行 git push

# Task Dependencies
- Task 2 依赖 Task 1 的常量定义
- Task 3 依赖 Task 1、Task 2 完成
