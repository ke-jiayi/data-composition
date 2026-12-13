# 透明固定高度相框 Spec

## Why
固定比例相框会在图片四周露出 `bg-[#0B1220]`，与深色图表存在细微色差；取消相框又失去左右等高与垂直居中。改为"固定高度 + 透明背景"可同时满足等高、居中、无色差。

## What Changes
- 相框容器改为固定高度 `h-[360px]`，保留 `flex items-center justify-center` 实现垂直居中。
- 移除相框背景色：`bg-[#0B1220]` → 不设背景（留白处显示卡片自身底色）。
- 图片恢复为 `max-h-full max-w-full object-contain`，在 360px 高度内等比缩放居中。
- 图片不再自带 `rounded-lg`（由相框的 `rounded-lg overflow-hidden` 统一裁切）。
- "暂无图表"占位恢复为在 360px 容器内 `w-full h-full` 居中。
- 说明文字保持 `mt-auto pt-4`，卡片等高由 Grid 与卡片 `h-full` 保证。

## Impact
- 受影响能力：ComparisonPage 图片展示区高度与背景策略
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L130-L167)
- 取代 [remove-fixed-aspect-image-frame](file:///D:/my_project/data-composition/.trae/specs/remove-fixed-aspect-image-frame/spec.md) 中"图片自适应高度"的做法

## ADDED Requirements

### Requirement: 固定高度透明相框
系统 SHALL 让左右相框统一为 360px 高度，且不设置任何背景色。

#### Scenario: 深色主题查看
- **WHEN** 用户在深色模式下打开对比页
- **THEN** 图片四周留白显示卡片背景（`dark:bg-[#26262C]`），不出现第三种深色边框

#### Scenario: 浅色主题查看
- **WHEN** 用户在浅色模式下打开对比页
- **THEN** 留白显示白色卡片底色，图表本身仍为深色，无灰边或深色边

### Requirement: 图片在固定高度内垂直居中
系统 SHALL 用 `flex items-center justify-center` + `max-h-full max-w-full object-contain` 让两张比例不同的图都在 360px 内居中且不变形。

#### Scenario: 短图与长图并排
- **WHEN** 左图较矮、右图较高
- **THEN** 两图在各自 360px 容器内垂直居中，视觉中心线一致，均不拉伸

### Requirement: 说明文字贴底
系统 SHALL 保持 `mt-auto pt-4`，让说明文字始终贴卡片底部。

#### Scenario: 切换对比组
- **WHEN** 用户切换 city1–city5
- **THEN** 左右说明文字起始位置一致，卡片底边对齐

## MODIFIED Requirements

### Requirement: 相框容器类名
最终为：`w-full h-[360px] flex items-center justify-center rounded-lg overflow-hidden`（无 `bg-*`、无 `aspect-*`、无 padding）。

### Requirement: 图片类名
最终为：`max-h-full max-w-full object-contain cursor-zoom-in transition hover:brightness-110`，保留 `onClick` 灯箱与 `onError` 兜底。

### Requirement: 暂无图表占位
恢复为 `flex items-center justify-center w-full h-full text-sm md:text-base text-gray-500 dark:text-[#9CA3AF]`，在 360px 容器内居中。

## REMOVED Requirements
### Requirement: 深色相框背景（bg-[#0B1220]）
**Reason**: 与深色图表存在可见色差缝隙，且浅色卡片上反差突兀。
**Migration**: 直接删除该背景类，留白处自然显示卡片底色，无需其它迁移。
