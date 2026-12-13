# 取消固定相框、图片自适应高度 Spec

## Why
`aspect-[16/10]` 强制了相框比例，深色图表无法完全填满相框，黑夜模式下图片与 `bg-[#0B1220]` 相框之间露出一圈细微色差缝隙。

## What Changes
- 包裹图片的容器去掉 `aspect-[16/10]` 与固定高度，高度由图片自身决定。
- 图片样式改为 `w-full h-auto object-contain rounded-lg`，宽度撑满卡片、高度自适应原图比例。
- 容器不设内边距，图片边缘贴合卡片内容区。
- 说明文字改为 `mt-auto` 贴底，左右卡片等高仍由 Grid `items-stretch` + 卡片 `h-full flex flex-col` 保证。
- "暂无图表"占位不再依赖容器高度，改用固定垂直内边距保证可见。

## Impact
- 受影响能力：ComparisonPage 图片展示区高度策略
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L130-L167)
- 取代 [unify-dark-image-frame](file:///D:/my_project/data-composition/.trae/specs/unify-dark-image-frame/spec.md) 中"固定 16:10 相框"的做法，深色背景 `bg-[#0B1220]` 保留

## ADDED Requirements

### Requirement: 图片高度自适应
系统 SHALL 让图片按原始宽高比撑满卡片宽度，不使用任何固定比例或固定高度容器。

#### Scenario: 左右图片比例不同
- **WHEN** 左右两张图长宽比不同
- **THEN** 各自按原比例渲染，图片边缘与容器边缘完全贴合，不出现背景色缝隙

### Requirement: 说明文字贴底
系统 SHALL 用 `mt-auto` 把说明文字推到卡片底部。

#### Scenario: 左图比右图矮
- **WHEN** 左侧图片渲染高度小于右侧
- **THEN** 左卡片在图片下方留出空白，说明文字仍贴着卡片底部，与右侧文字底部对齐

### Requirement: 占位提示可见
系统 SHALL 在图片加载失败时用固定垂直内边距展示"暂无图表"，不依赖已移除的固定高度。

#### Scenario: city2–city5 图片缺失
- **WHEN** 图片加载失败触发 `onError`
- **THEN** 相框内居中出现"暂无图表"文字，盒子不会被压缩成 0 高度

## MODIFIED Requirements

### Requirement: 相框容器类名
最终为：`w-full bg-[#0B1220] rounded-lg overflow-hidden`（移除 `aspect-[16/10]`、`flex items-center justify-center` 与任何 padding）。

### Requirement: 图片类名
最终为：`w-full h-auto object-contain rounded-lg cursor-zoom-in transition hover:brightness-110`，并保留 `onClick` 打开灯箱与 `onError` 兜底。

### Requirement: 说明文字类名
由 `... mt-4` 改为 `... mt-auto pt-4`。

## REMOVED Requirements
### Requirement: 固定宽高比相框（aspect-[16/10]）
**Reason**: 固定比例导致图片无法填满相框，深浅色交界处露出缝隙。
**Migration**: 移除该工具类，高度改由图片自身决定；等高需求由父级 Grid 与卡片 `h-full` 承担。
