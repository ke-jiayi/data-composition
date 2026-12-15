# 放大城乡对比图片展示区 Spec

## Why
当前 `h-[320px]` 容器 + `max-h-[240px]` 双重限制把两张对比图压得太小，卡片内空白过多；在不破坏左右对齐的前提下需要整体放大展示区。

## What Changes
- 去掉图片上的 `max-h-[240px]` 限制。
- 图片容器统一高度由 `h-[320px]` 提升到 `h-[420px]`，保留 `flex items-center justify-center`。
- 图片改为 `w-full h-full object-contain`，在容器内尽量占满且不裁切。
- 外层内容容器 `max-w-6xl` 放宽为 `max-w-[1400px]`。
- 卡片内边距保持现状（当前为 `p-3 md:p-4`，已小于用户举例的 `p-5`/`p-4`，无需再减）。
- 左右卡片保持 `h-full flex flex-col`，Grid 保持 `items-stretch`，说明文字保持 `mt-auto pt-4`。
- 仅改 ComparisonPage.tsx。

## Impact
- 受影响能力：ComparisonPage 图片展示区尺寸与外层宽度
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L78)、[L122-L159](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx#L122-L159)
- 不受影响：灯箱遮罩层（其 `max-w-[90vw] max-h-[90vh]` 独立于卡片容器）

## ADDED Requirements

### Requirement: 更大的图片展示区
系统 SHALL 让左右图片容器统一为 420px 高度。

#### Scenario: 切换对比组
- **WHEN** 用户在 城市1/2/4/5 之间切换
- **THEN** 左右容器高度恒为 420px，图片在框内尽量占满

### Requirement: 图片不裁切且尽量填满
系统 SHALL 用 `w-full h-full object-contain` 让图片在容器内完整显示并尽量铺满。

#### Scenario: 宽幅图放入 420px 容器
- **WHEN** 图片宽高比大于容器宽高比
- **THEN** 图片宽度撑满容器、高度按比例缩放并垂直居中，坐标轴不被裁切

### Requirement: 加宽页面内容区
系统 SHALL 让页面内容区最大宽度为 1400px。

#### Scenario: 大屏浏览
- **WHEN** 浏览器视口宽度大于 1400px
- **THEN** 内容区居中且宽度上限为 1400px，双栏每列更宽，图片相应变大

### Requirement: 保持对齐
系统 SHALL 维持左右卡片等高与文字贴底。

#### Scenario: 两图比例不同
- **WHEN** 左右图长宽比不一致
- **THEN** 卡片顶底边对齐，说明文字底部对齐

## MODIFIED Requirements

### Requirement: 图片容器类名
最终为：`w-full h-[420px] flex items-center justify-center`（无背景色、无 padding）。

### Requirement: 图片类名
最终为：`w-full h-full object-contain rounded-lg cursor-zoom-in transition hover:brightness-110`，保留 `onClick` 灯箱与 `onError` 兜底。

### Requirement: 外层容器类名
最终为：`max-w-[1400px] mx-auto`。

## REMOVED Requirements
### Requirement: 图片高度上限 max-h-[240px]
**Reason**: 与 320px 容器叠加后图片过小，卡片空白过多。
**Migration**: 由 `w-full h-full object-contain` 在 420px 容器内自适应，不再单独限高。
