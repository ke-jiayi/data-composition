# 修正城乡5 对比项标题与说明 Spec

## Why
城市5/农村5 的原始数据没有「总指数」行，右栏标题写成「总指数趋势对比」与事实不符，需要说明该图实际是食品六类均值对比。

## 现状核查
- 下拉菜单已包含 `城市5 vs 农村5`（[L108](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L108)）。
- `COMPARISON_DATA.city5` 图片路径为 `/images/城乡5_对比图.png` 与 `/images/城乡5_WorkBuddy对比图.png`，`public/images` 下两张文件均存在。
- 左栏标题在 JSX 中硬编码为「各分类指数对比」（[L120](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L120)），对所有对比组一致，无需改动。
- 右栏标题取自 `data.rightTitle`，city5 当前为「总指数趋势对比」，需修改。

## What Changes
- `COMPARISON_DATA.city5.rightTitle`：`'总指数趋势对比'` → `'食品六类均值趋势对比'`。
- `COMPARISON_DATA.city5.rightDesc`：改为说明城乡5 均无总指数行，此处采用粮食/畜肉/蛋/水产/鲜菜/鲜果六类简单均值对比。
- city1 / city2 / city4 的字段、「各分类指数对比」左栏标题、图片容器高度与对齐规则均不改动。

## Impact
- 受影响能力：ComparisonPage 城市5 对比组的文案
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L48-L60)
- 不影响：图片路径、下拉菜单、容器样式、灯箱

## ADDED Requirements

### Requirement: 城市5 右栏标题准确
系统 SHALL 在城市5 对比组下，右栏标题显示「食品六类均值趋势对比」。

#### Scenario: 切换到城市5
- **WHEN** 用户在下拉菜单选择「城市5 vs 农村5」
- **THEN** 右栏标题为「食品六类均值趋势对比」，不再出现「总指数」

### Requirement: 城市5 右栏说明准确
系统 SHALL 说明该对比不含总指数、采用六类简单均值。

#### Scenario: 查看城市5 右栏说明
- **WHEN** 城市5 被选中
- **THEN** 右栏说明文字说明城乡5 均无总指数行，此处采用粮食/畜肉/蛋/水产/鲜菜/鲜果六类简单均值对比

### Requirement: 其余对比组不受影响
city1 / city2 / city4 的 `rightTitle`、`rightDesc` 及其它字段 SHALL 保持不变。

#### Scenario: 切换到其它对比组
- **WHEN** 用户选择城市1/2/4
- **THEN** 标题与说明与改动前完全一致

## MODIFIED Requirements

### Requirement: city5 字段
```ts
rightTitle: '食品六类均值趋势对比',
rightDesc: '城市5与农村5均无总指数行，此处采用粮食/畜肉/蛋/水产/鲜菜/鲜果六类简单均值对比。',
```

### Requirement: 左栏标题
保持 JSX 硬编码的「各分类指数对比」，上下两组一致，不改动。

## REMOVED Requirements
无
