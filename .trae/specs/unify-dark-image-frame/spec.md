# 对比图相框统一深色背景 Spec

## Why
图表图片本身是深色底，浅色主题下相框用了 `bg-gray-100`，图片四周露出一圈浅灰边，观感割裂。改为统一深色相框后，深色图表与相框融为一体。

## What Changes
- 相框容器移除浅色模式背景 `bg-gray-100`，统一为 `bg-[#0B1220]`（不再使用 `dark:` 变体）。
- 相框保留 `aspect-[16/10]`、`rounded-lg`、`overflow-hidden`，并补上 `flex items-center justify-center` 居中。
- 图片 className 由 `w-full h-full object-contain p-2 ...` 调整为 `max-h-full max-w-full object-contain ...`（保留灯箱的 `cursor-zoom-in transition hover:brightness-110` 与 `onClick`）。
- 不触碰 Grid、卡片外层、说明文字、灯箱遮罩层的任何类名。

## Impact
- 受影响能力：ComparisonPage 图片相框主题样式
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L130-L163)
- 与既有规格 [force-align-comparison-card-images](file:///D:/my_project/data-composition/.trae/specs/force-align-comparison-card-images/spec.md) 中"主题自适应背景"要求相反，本规格取代该条

## ADDED Requirements

### Requirement: 统一深色相框背景
系统 SHALL 在浅色与深色主题下都将图片相框背景设为 `bg-[#0B1220]`。

#### Scenario: 浅色主题查看对比页
- **WHEN** 用户在浅色模式下打开对比页
- **THEN** 卡片为白色，图片相框为深色块，图表周围不出现浅灰色边框

#### Scenario: 深色主题查看对比页
- **WHEN** 用户在深色模式下打开对比页
- **THEN** 相框同样是 `bg-[#0B1220]`，与深色卡片协调

### Requirement: 相框内图片居中且不留比例失真
系统 SHALL 用 `flex items-center justify-center` 居中相框内容，图片使用 `max-h-full max-w-full object-contain` 等比缩放。

#### Scenario: 宽幅图放入 16/10 相框
- **WHEN** 图片宽高比大于 16/10
- **THEN** 图片宽度撑满内容区、上下居中留出深色背景，不裁切坐标轴、不拉伸

## MODIFIED Requirements

### Requirement: 相框容器类名
最终为：`w-full aspect-[16/10] bg-[#0B1220] rounded-lg overflow-hidden flex items-center justify-center`。

### Requirement: 图片类名
最终为：`max-h-full max-w-full object-contain cursor-zoom-in transition hover:brightness-110`（图片贴满相框，无内边距），并保留 `onClick` 打开灯箱与 `onError` 兜底。

## REMOVED Requirements
### Requirement: 主题自适应相框背景（bg-gray-100 / dark:bg-[#0B1220]）
**Reason**: 浅灰背景与深色图表产生明显灰边，破坏观感。
**Migration**: 直接改为统一的 `bg-[#0B1220]`，无需数据或逻辑迁移。
