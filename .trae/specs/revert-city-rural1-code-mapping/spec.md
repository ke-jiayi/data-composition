# 撤销城乡1 代码映射 Spec

## Why
上一轮向 `CODE_MAP` 新增的 `城乡1` 映射实际没有对应数据集，不会在页面上生效，属于无用改动，需要回退到改动前状态。

## What Changes
- 删除 [ProjectDetailPage.tsx](file:///D:/my_project/data-composition/src/pages/ProjectDetailPage.tsx) 中的 `CITY_RURAL1_CODE` 常量（含其两行注释）与 `CODE_MAP` 里的 `'城乡1': CITY_RURAL1_CODE,`。
- `ComparisonPage.tsx` 中 city5 的「食品六类均值趋势对比」等文案改动**保留**，不回退。
- 未删除任何 spec 文档（受 Spec 模式约束）。

## Impact
- 受影响能力：项目详情页代码回退映射
- 受影响代码：[ProjectDetailPage.tsx](file:///D:/my_project/data-composition/src/pages/ProjectDetailPage.tsx#L425-L445)
- 不受影响：ComparisonPage、`WORKBUDDY_CODE_MAP`、`CLEANING_STEPS_MAP`

## ADDED Requirements
无

## MODIFIED Requirements

### Requirement: CODE_MAP 内容
`CODE_MAP` SHALL 恢复为仅含 `城市1–5`、`农村1–5` 十项映射。

#### Scenario: 解析代码
- **WHEN** 数据集名称为 `城市2` 或 `农村4`
- **THEN** 返回与新增 `城乡1` 之前完全一致的代码

## REMOVED Requirements
### Requirement: 城乡1 代码映射
**Reason**: 无对应数据集，映射不会生效，属无用代码。
**Migration**: 直接删除常量与映射项；若后续真正需要，需同时提供含「城乡1」的数据集记录。
