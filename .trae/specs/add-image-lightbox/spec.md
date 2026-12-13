# 对比图全屏灯箱预览 Spec

## Why
左右卡片里的对比图受 16:10 相框限制显示偏小，坐标轴刻度与图例细节看不清。需要支持点击图片全屏放大查看。

## What Changes
- `ComparisonPage` 新增 `previewImage` 状态（`string | null`，默认 `null`）。
- 左右两张 `<img>` 增加 `onClick` 把自身 `src` 写入 `previewImage`，并加 `cursor-zoom-in` 与 hover 提亮反馈。
- `return` 末尾（`Layout` 内）新增全屏遮罩层，仅在 `previewImage` 非空时渲染；点击遮罩任意位置或大图即关闭。
- 遮罩层使用 `fixed inset-0 z-50 bg-black/80 flex items-center justify-center backdrop-blur-sm cursor-zoom-out`。
- 大图使用 `max-w-[90vw] max-h-[90vh] object-contain rounded-lg`。
- 不改动现有 Grid / 卡片 / 相框的布局类，保证左右卡片仍然等高。

## Impact
- 受影响能力：ComparisonPage 图表查看交互
- 受影响代码：[ComparisonPage.tsx](file:///D:/my_project/data-composition/src/pages/ComparisonPage.tsx)
- 依赖：无新增第三方库；遮罩层 `z-50` 已高于 [Layout.tsx](file:///D:/my_project/data-composition/src/components/Layout.tsx#L47) 中侧边栏的 `z-30`

## ADDED Requirements

### Requirement: 点击图片全屏预览
系统 SHALL 在用户点击任一对比图时，以全屏遮罩灯箱展示该图的原始尺寸视图。

#### Scenario: 点击左栏图片
- **WHEN** 用户点击左栏"各分类指数对比"图片
- **THEN** 全屏遮罩出现，展示左栏图片的大图，原始比例完整可见

#### Scenario: 点击右栏图片
- **WHEN** 用户点击右栏"总指数趋势对比"图片
- **THEN** 全屏遮罩出现，展示右栏图片的大图，不会误显示另一张图

### Requirement: 关闭预览
系统 SHALL 在用户点击遮罩层任意位置（含点击大图本身）时关闭灯箱。

#### Scenario: 点击遮罩空白处
- **WHEN** 灯箱打开后用户点击图片外的遮罩区域
- **THEN** 遮罩消失，`previewImage` 重置为 `null`，页面回到原布局

#### Scenario: 点击大图
- **WHEN** 灯箱打开后用户点击大图本身
- **THEN** 遮罩同样关闭

### Requirement: 鼠标交互反馈
系统 SHALL 在图片上显示 `cursor-zoom-in` 并在悬停时提高亮度，遮罩层显示 `cursor-zoom-out`。

#### Scenario: 悬停图片
- **WHEN** 鼠标移到卡片内任一图片上
- **THEN** 光标变为放大镜，图片亮度略微提升，且有平滑过渡

#### Scenario: 灯箱内悬停
- **WHEN** 灯箱打开，鼠标在遮罩内移动
- **THEN** 光标变为缩小镜样式

### Requirement: 不破坏既有排版
系统 SHALL 保证新增交互不改变左右卡片的等高对齐与相框尺寸。

#### Scenario: 打开并关闭灯箱
- **WHEN** 用户打开灯箱再关闭
- **THEN** 左右卡片仍等高，相框仍是 `aspect-[16/10]`，图片仍为 `object-contain` 居中

## MODIFIED Requirements
### Requirement: 图片元素样式
在 `w-full h-full object-contain p-2` 基础上追加 `cursor-zoom-in transition hover:brightness-110` 与点击事件；其余结构与 `src` / `alt` / `onError` 保持不变。

## REMOVED Requirements
无
