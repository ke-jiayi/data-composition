# 图片自适应铺满卡片 Spec

## Why
`h-[360px]` 固定高度把较宽的左图严重压缩，上下留白过多，两张图观感失衡。改为宽度铺满、高度按比例自然伸展后，两张图都会更大，留白集中到较矮一侧的文字上方。

## What Changes
- 图片容器移除 `h-[360px]`、`flex items-center justify-center`、`rounded-lg overflow-hidden`，改为 `w-full flex flex-col`。
- 图片改为 `w-full h-auto object-contain rounded-lg`，宽度占满卡片内容区、高度按原比例伸展。
- 说明文字保持 `mt-auto pt-4`，把文字压在卡片底部，左右文字底部对齐。
- 卡片外层保持 `h-full flex flex-col`，Grid 保持 `items-stretch`（不变）。
- "暂无图表"占位不再依赖容器高度，改用 `py-16` 保证可见。

## Impact
- 受影响能力：ComparisonPage 图片展示区尺寸策略
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L130-L167)
- 取代 [transparent-fixed-height-image-frame](file:///D:/my_project/data-composition/.trae/specs/transparent-fixed-height-image-frame/spec.md) 的固定 360px 方案，恢复 [remove-fixed-aspect-image-frame](file:///D:/my_project/data-composition/.trae/specs/remove-fixed-aspect-image-frame/spec.md) 的自适应思路且不再设相框底色

## ADDED Requirements

### Requirement: 图片宽度铺满、高度自适应
系统 SHALL 让图片宽度等于卡片内容区宽度，高度按原始宽高比自然伸展，不设任何固定高度或固定比例。

#### Scenario: 宽图与高图并排
- **WHEN** 左图为宽幅短图、右图为较高的图
- **THEN** 两张图宽度一致且都明显放大，左图渲染高度小于右图，不出现固定高度造成的上下大留白

### Requirement: 说明文字底部对齐
系统 SHALL 用 `mt-auto` 将说明文字推到卡片底部。

#### Scenario: 左图较矮
- **WHEN** 左图渲染高度小于右图
- **THEN** 左卡片在图片与文字之间留出空白，两侧说明文字底部对齐

### Requirement: 占位提示可见
系统 SHALL 在图片加载失败时用 `py-16` 撑开占位区域，不依赖已移除的固定高度。

#### Scenario: city2–city5 图片缺失
- **WHEN** 图片加载失败触发 `onError`
- **THEN** 容器内居中出现"暂无图表"，盒子不会被压成一行高度

## MODIFIED Requirements

### Requirement: 图片容器类名
最终为：`w-full flex flex-col`（移除 `h-[360px]`、`items-center`、`justify-center`、`rounded-lg`、`overflow-hidden`，且无任何背景色）。

### Requirement: 图片类名
最终为：`w-full h-auto object-contain rounded-lg cursor-zoom-in transition hover:brightness-110`，保留 `onClick` 灯箱与 `onError` 兜底。

### Requirement: 暂无图表占位
最终为：`flex items-center justify-center w-full py-16 text-sm md:text-base text-gray-500 dark:text-[#9CA3AF]`。

## REMOVED Requirements
### Requirement: 固定高度透明相框（h-[360px]）
**Reason**: 固定高度压缩宽图，产生大量上下留白，视觉不平衡。
**Migration**: 直接移除高度类，改由图片自身高度决定，卡片等高仍由 Grid 与 `h-full` 保证。
