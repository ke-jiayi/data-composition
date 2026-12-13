# 对比页卡片"固定相框"对齐 Spec

## Why
上一版卡片外层已等高，但内部图片展示区高度仍随图片长宽比浮动：左图缩小、右图放大，视觉上左右失衡。需要用统一的固定宽高比"相框"承载两张图。

## What Changes
- 卡片外层保留 `h-full flex flex-col`，父级 Grid 保持 `items-stretch`（等高基础不变）。
- 包裹 `<img>` 的容器统一为固定宽高比相框：`w-full aspect-[16/10] bg-gray-100 dark:bg-[#0B1220] rounded-lg overflow-hidden`。
- `<img>` 改为 `w-full h-full object-contain p-2`，在相框内等比缩放居中，不裁切、不拉伸。
- 说明文字容器改为 `mt-4`，与图片保持固定间距。
- 浅色模式用 `bg-gray-100`，深色模式用 `bg-[#0B1220]`，避免浅色主题出现深色块。

## Impact
- 受影响能力：ComparisonPage 城乡对比页左右双栏图表展示
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L122-L167)

## ADDED Requirements

### Requirement: 统一固定宽高比相框
系统 SHALL 让左右图片展示区使用相同的 `aspect-[16/10]` 宽高比容器，宽度占满卡片。

#### Scenario: 左右图片长宽比差异很大
- **WHEN** 左图为近方形短图、右图为宽幅长图
- **THEN** 两个相框的宽高完全一致，相框顶部与底部位置左右对齐

### Requirement: 图片在相框内等比完整显示
系统 SHALL 用 `w-full h-full object-contain p-2` 让图片完整显示在相框内并居中。

#### Scenario: 宽幅图放入 16/10 相框
- **WHEN** 图片宽高比大于 16/10
- **THEN** 图片宽度撑满相框内容区、上下留白居中，坐标轴与图例不被裁切

### Requirement: 主题自适应背景
系统 SHALL 在浅色模式下使用 `bg-gray-100`、深色模式下使用 `bg-[#0B1220]` 作为相框背景。

#### Scenario: 切换主题
- **WHEN** 用户在浅色/深色主题间切换
- **THEN** 相框背景随之变化，浅色模式下不出现突兀的深色块

### Requirement: 文字与图片固定间距
系统 SHALL 让说明文字容器使用 `mt-4`，与相框保持固定垂直间距。

#### Scenario: 切换对比组
- **WHEN** 用户切换 5 个对比组
- **THEN** 说明文字与相框之间的间距保持一致，左右文字起始基线相同

## MODIFIED Requirements

### Requirement: 卡片外层等高
卡片外层容器保持 `h-full flex flex-col`，父级 Grid 保持 `items-stretch`；图片区不再使用 `flex-1`、`min-h-[220px]`、`h-[350px]` 或 `mt-auto`，高度由 `aspect-[16/10]` 决定。

## REMOVED Requirements
### Requirement: 固定像素高度图片区（h-[350px]）
**Reason**: 固定像素高度在不同宽度下与图片比例不匹配，仍会造成左右观感差异；改用宽高比相框可随卡片宽度自适应。
**Migration**: `h-[350px]` 替换为 `aspect-[16/10]`；`<img>` 的 `max-h-full max-w-full` 替换为 `w-full h-full object-contain p-2`。
