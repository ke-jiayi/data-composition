# Tasks

- [x] Task 1: 新增预览状态与图片点击交互
  - [x] SubTask 1.1: 在 `ComparisonPage` 内新增 `const [previewImage, setPreviewImage] = useState<string | null>(null)`（L74）
  - [x] SubTask 1.2: 左栏 `<img>` 加 `onClick={() => setPreviewImage(data.leftImage)}`（L138）
  - [x] SubTask 1.3: 右栏 `<img>` 加 `onClick={() => setPreviewImage(data.rightImage)}`
  - [x] SubTask 1.4: 两张 `<img>` 的 className 追加 `cursor-zoom-in transition hover:brightness-110`

- [x] Task 2: 新增全屏灯箱遮罩层
  - [x] SubTask 2.1: 在 `Layout` 内、双栏 Grid 区块之后追加 `{previewImage && (...)}` 条件渲染的遮罩层（L195-207）
  - [x] SubTask 2.2: 遮罩层 className 为 `fixed inset-0 z-50 bg-black/80 flex items-center justify-center backdrop-blur-sm cursor-zoom-out`
  - [x] SubTask 2.3: 遮罩层 `onClick={() => setPreviewImage(null)}`，内部大图 `src={previewImage}`、className 为 `max-w-[90vw] max-h-[90vh] object-contain rounded-lg`，大图同样带 `onClick` 关闭
  - [x] SubTask 2.4: 大图补齐 `alt`，既有 Grid / 卡片类名未改动

- [x] Task 3: 构建与回归校验
  - [x] SubTask 3.1: 运行 `npm run build` 确认无编译/类型错误（exit 0，built in 2.94s）
  - [x] SubTask 3.2: 本地预览：点击左右图片分别放大、点击遮罩/大图可关闭、关闭后左右卡片仍等高
  - [x] SubTask 3.3: 确认未执行 git push

# Task Dependencies
- Task 2 依赖 Task 1 的状态定义
- Task 3 依赖 Task 1、Task 2 完成
