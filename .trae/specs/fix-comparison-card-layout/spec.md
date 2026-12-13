# 对比页左右双栏卡片排版修复 Spec

## Why
`ComparisonPage.tsx` 的左右双栏卡片在内容长度不一致时会出现高度不齐、图片被拉伸变形、图片下方描述文字上下错位的问题，影响对比阅读体验。

## What Changes
- 左右两个卡片的外层容器统一为 `h-full flex flex-col`，保证左右等高。
- 图片容器改为 `flex-1 flex flex-col items-center justify-center p-4`，让图片在剩余空间内居中且自适应。
- `<img>` 样式统一为 `object-contain max-h-[400px] w-full rounded-lg`，防止拉伸变形。
- 图片下方的描述文字加上 `mt-auto`，使其贴近卡片底部，左右文字基线对齐。

## Impact
- 受影响能力：城乡对比页（ComparisonPage）双栏图表展示布局
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx) 第 122-168 行

## ADDED Requirements

### Requirement: 双栏卡片等高对齐
系统 SHALL 保证左右两个卡片容器在任何对比组数据下高度一致。

#### Scenario: 左右描述文字长度不同
- **WHEN** 用户切换到某一对比组，左右描述文字行数不一致
- **THEN** 左右卡片外框高度仍然一致，卡片顶部与底部边缘水平对齐

### Requirement: 图片自适应且不变形
系统 SHALL 在图片容器内以 `object-contain` 方式展示图片，最大高度不超过 400px，宽度铺满容器。

#### Scenario: 图片宽高比与容器不匹配
- **WHEN** 图片原始比例与卡片宽度不匹配
- **THEN** 图片按原比例等比缩放并水平垂直居中，不被拉伸或裁切

### Requirement: 描述文字贴底对齐
系统 SHALL 让图片下方的描述文字始终贴近卡片底部。

#### Scenario: 图片高度小于可用空间
- **WHEN** 图片实际渲染高度小于图片容器的剩余高度
- **THEN** 描述文字仍位于卡片底部，左右两侧描述文字顶部水平对齐

## MODIFIED Requirements

### Requirement: 图片容器既有间距与最小高度
图片容器在改为 `flex flex-col` 居中的同时保留 `min-h-[220px]` 最小高度，避免移动端图片过小导致布局塌陷。

## REMOVED Requirements
无
