# 恢复透明固定高度相框（320px）Spec

## Why
`adaptive-full-width-image` 让图片各自按比例伸展后，左右图片高度差导致两栏观感不稳定；需要重新用固定高度容器统一图片区，并用透明背景避免出现深色/灰色边框。

## What Changes
- 左右图片容器统一为 `w-full h-[320px] flex items-center justify-center`。
- 容器不设任何背景色（透明），留白自然显示卡片底色：深色为 `dark:bg-[#26262C]`，浅色为白色。
- 图片改为 `max-h-full max-w-full object-contain rounded-lg`，保留灯箱交互类。
- 卡片外层保持 `h-full flex flex-col`，说明文字保持 `mt-auto pt-4`。
- "暂无图表"占位恢复为在 320px 容器内 `w-full h-full` 居中。

## Impact
- 受影响能力：ComparisonPage 图片展示区
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L118-L151)
- 取代 [adaptive-full-width-image](file:///D:/my_project/data-composition/.trae/specs/adaptive-full-width-image/spec.md) 的自适应高度方案；本轮同时把此前的 360px 调整为 320px

## ADDED Requirements

### Requirement: 左右图片区等高
系统 SHALL 让左右图片容器统一为 320px 固定高度。

#### Scenario: 切换对比组
- **WHEN** 用户在城市1/2/4/5 之间切换
- **THEN** 左右图片容器高度恒为 320px，不随图片比例变化

### Requirement: 透明背景无色边
系统 SHALL 不给图片容器设置背景色。

#### Scenario: 浅色主题
- **WHEN** 用户在浅色模式下查看
- **THEN** 图片四周留白为白色卡片底色，不出现深色或灰色块

#### Scenario: 深色主题
- **WHEN** 用户在深色模式下查看
- **THEN** 留白为 `#26262C` 卡片底色，与卡片融为一体

### Requirement: 图片等比居中
系统 SHALL 用 `flex items-center justify-center` 居中，图片 `max-h-full max-w-full object-contain` 等比缩放。

#### Scenario: 宽高比不同的两张图
- **WHEN** 左图较矮、右图较高
- **THEN** 两图均完整显示在 320px 内、垂直居中、不拉伸不裁切

## MODIFIED Requirements

### Requirement: 图片容器类名
最终为：`w-full h-[320px] flex items-center justify-center`（无 `bg-*`、无 `aspect-*`、无 padding）。

### Requirement: 图片类名
最终为：`max-h-full max-w-full object-contain rounded-lg cursor-zoom-in transition hover:brightness-110`，保留 `onClick` 灯箱与 `onError` 兜底。

### Requirement: 暂无图表占位
最终为：`flex items-center justify-center w-full h-full text-sm md:text-base text-gray-500 dark:text-[#9CA3AF]`。

## REMOVED Requirements
### Requirement: 图片自适应高度（w-full h-auto）
**Reason**: 两张图高度差导致卡片内留白量不稳定，视觉不齐。
**Migration**: 改回固定 320px 容器 + `object-contain`，等高由容器保证。
