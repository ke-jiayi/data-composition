# 移除「城市3 vs 农村3」对比项 Spec

## Why
城乡对比页需要下线「城市3 vs 农村3」这一组对比，其余四组继续保留。

## What Changes
- 从 `COMPARISON_DATA` 删除 `city3` 整项（title / 两张图路径 / 两段描述 / 三条洞察）。
- `ComparisonKey` 联合类型移除 `'city3'`。
- 下拉菜单移除 `<option value="city3">城市3 vs 农村3</option>`。
- 默认选中项核查：当前已是 `city1`，无需修改。
- `city1`、`city2`、`city4`、`city5` 的数据与图片路径保持原样。

## Impact
- 受影响能力：ComparisonPage 对比组选择与数据映射
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L5-L117)
- 不受影响：灯箱功能、双栏布局、`public/images` 下的 `城乡3_*.png` 文件（保留但不再被引用）

## ADDED Requirements
无

## MODIFIED Requirements

### Requirement: 对比组数据结构
`COMPARISON_DATA` SHALL 仅包含 `city1`、`city2`、`city4`、`city5` 四个键，`city3` 不再存在。

#### Scenario: 类型检查
- **WHEN** 代码中出现 `selectedKey = 'city3'`
- **THEN** TypeScript 报类型错误，说明该键已从 `ComparisonKey` 移除

### Requirement: 下拉菜单选项
下拉菜单 SHALL 只包含「城市1 vs 农村1」「城市2 vs 农村2」「城市4 vs 农村4」「城市5 vs 农村5」四项。

#### Scenario: 打开对比组下拉
- **WHEN** 用户展开右上角下拉菜单
- **THEN** 列表中没有「城市3 vs 农村3」

### Requirement: 默认选中项
默认选中项 SHALL 为 `city1`。

#### Scenario: 首次进入页面
- **WHEN** 用户打开 `/comparison`
- **THEN** 展示「城市1 vs 农村1」的图表与洞察，不出现空数据或报错

### Requirement: 其余四组数据不变
`city1 / city2 / city4 / city5` 的 `title`、`leftImage`、`leftDesc`、`rightImage`、`rightDesc`、`insights` SHALL 与改动前逐字一致。

#### Scenario: 切换其它对比组
- **WHEN** 用户依次选择城市1/2/4/5
- **THEN** 标题、图片、描述、洞察与改动前完全一致

## REMOVED Requirements

### Requirement: 城市3 vs 农村3 对比项
**Reason**: 业务上不再需要该组对比。
**Migration**: 数据项与下拉选项一并删除；`public/images/城乡3_*.png` 文件保留，后续如需恢复可按原结构加回。
