# 收窄对比分析页宽度 Spec

## Why
用户在 1400px 内容宽度下觉得页面过宽、两侧空旷，希望变瘦，同时担心影响页面内容。

## 影响分析（结论）
- **不影响内容**：数据、图片路径、文案、洞察列表、灯箱功能都与宽度无关。
- **唯一副作用**：图片容器当前是固定 `h-[420px]`。页面收窄后单栏变窄，`object-contain` 变成宽度受限，图片渲染高度随之变小，420px 容器内会留下较多上下空白。
- 因此本方案同时把容器从固定高度改为固定比例，让图片区随宽度等比缩放，避免出现新的空白。

## What Changes
- 外层内容容器 `max-w-[1400px]` → `max-w-[1200px]`。
- 图片容器 `w-full h-[420px] flex items-center justify-center` → `w-full aspect-[11.5/6.2] flex items-center justify-center`。
- 图片保持 `w-full h-full object-contain`；卡片 `h-full flex flex-col`、Grid `items-stretch`、文字 `mt-auto pt-4` 不变。
- 不改数据、图片、文案、灯箱。

## Impact
- 受影响能力：ComparisonPage 页面宽度与图片区高度策略
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L78)、[L122](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L122)、[L146](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L146)

## ADDED Requirements

### Requirement: 页面收窄
系统 SHALL 让对比页内容区最大宽度为 1200px 并水平居中。

#### Scenario: 宽屏浏览
- **WHEN** 视口宽度大于 1200px
- **THEN** 内容区居中，左右各留白，不再铺满 1400px

### Requirement: 图片区随宽度等比缩放
系统 SHALL 用 `aspect-[11.5/6.2]` 替代固定高度，使图片区高度随栏宽变化。

#### Scenario: 收窄后查看图片
- **WHEN** 单栏宽度约 570px
- **THEN** 图片区高度约 307px，图片基本填满、无明显上下空白

## MODIFIED Requirements

### Requirement: 外层容器类名
最终为：`max-w-[1200px] mx-auto`。

### Requirement: 图片容器类名
最终为：`w-full aspect-[11.5/6.2] flex items-center justify-center`。

## REMOVED Requirements
无
