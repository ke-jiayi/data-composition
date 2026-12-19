import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '../components/Layout';
import { sqlCases } from '../data/sqlCases';
import { useDB } from '../hooks/useDB';
import type { Dataset, Folder } from '../utils/db';

// 格式化时间戳为 YYYY-MM-DD
function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

// 格式化数字为本地格式
function formatNumber(num: number): string {
  return num.toLocaleString('zh-CN');
}

// 作品集个人信息（城市/联系方式可按需替换）
const PROFILE = {
  name: '柯家仪',
  title: '数据分析 · SQL / Excel / Python',
  jobTarget: '数据分析师',
  city: '广州',
  email: '2964216837@qq.com',
  github: 'https://github.com/ke-jiayi',
};

const MAIL_HREF = `mailto:${PROFILE.email}?subject=${encodeURIComponent('数据分析岗位应聘咨询')}&body=${encodeURIComponent('您好，我在作品集网站看到您的联系方式，想进一步沟通。')}`;

export function HomePage() {
  const { isLoading: dbLoading, createDataset, saveData, getAllDatasets, deleteDataset, getAllFolders, createFolder, updateFolderName, deleteFolder, updateDataset, reorderFolders, reorderDatasets, seedPresetData } = useDB();
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState(false);
  const [restoreState, setRestoreState] = useState<'idle' | 'running' | 'done'>('idle');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [deleteTarget, setDeleteTarget] = useState<Dataset | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 文件夹操作 state
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [folderModalMode, setFolderModalMode] = useState<'create' | 'rename'>('create');
  const [folderNameInput, setFolderNameInput] = useState('');
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [deletingFolder, setDeletingFolder] = useState<Folder | null>(null);
  const [movingDatasetId, setMovingDatasetId] = useState<string | null>(null);
  const [dragOverFolderId, setDragOverFolderId] = useState<string | null>(null);
  const [dragOverDatasetId, setDragOverDatasetId] = useState<string | null>(null);

  // 按 currentFolderId 筛选，再根据搜索关键词过滤
  const sortDatasets = (list: typeof datasets) =>
    [...list].sort((a, b) => {
      if (a.order == null && b.order == null) return b.createdAt - a.createdAt;
      if (a.order == null) return 1;
      if (b.order == null) return -1;
      return a.order - b.order;
    });

  const visibleDatasets = sortDatasets(
    currentFolderId === null
      ? datasets.filter(d => !d.folderId)
      : datasets.filter(d => d.folderId === currentFolderId)
  );
  const filteredDatasets = searchQuery
    ? visibleDatasets.filter(
        (d) =>
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.fileName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : visibleDatasets;

  // 加载文件夹与数据集（currentFolderId 变化时重新拉取）
  useEffect(() => {
    if (!dbLoading) {
      loadFolders();
      loadDatasets();
    }
  }, [dbLoading, currentFolderId]);

  // 种子数据写入完成后刷新列表（事件可能早于挂载，故挂载时补查一次标记）
  useEffect(() => {
    const refresh = () => {
      void loadFolders();
      void loadDatasets();
    };
    const handleSeeded = () => refresh();
    window.addEventListener('portfolio:seeded', handleSeeded);
    if (!dbLoading && (window as unknown as { __portfolioSeeded?: boolean }).__portfolioSeeded) {
      refresh();
    }
    return () => window.removeEventListener('portfolio:seeded', handleSeeded);
  }, [dbLoading]);

  const loadFolders = async () => {
    try {
      const allFolders = await getAllFolders();
      setFolders(allFolders);
    } catch (error) {
      console.error('加载文件夹失败:', error);
    }
  };

  const loadDatasets = async () => {
    try {
      // 始终加载全部数据集，渲染时按 currentFolderId 筛选
      const allDatasets = await getAllDatasets();
      setDatasets(allDatasets);
    } catch (error) {
      console.error('加载数据集失败:', error);
    }
  };

  // 恢复演示数据：按固定 id 重新灌入预置文件夹与数据集
  const handleRestorePreset = async () => {
    if (restoreState === 'running') return;
    setRestoreState('running');
    try {
      await seedPresetData({ force: true });
      await loadFolders();
      await loadDatasets();
      setRestoreState('done');
      setTimeout(() => setRestoreState('idle'), 3000);
    } catch (error) {
      console.error('恢复演示数据失败:', error);
      setRestoreState('idle');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteDataset(deleteTarget.id);
      await loadDatasets();
      setDeleteTarget(null);
    } catch (error) {
      console.error('删除数据集失败:', error);
    }
  };

  // 打开新建文件夹弹窗
  const handleOpenCreateFolder = () => {
    setFolderModalMode('create');
    setFolderNameInput('');
    setEditingFolderId(null);
    setShowFolderModal(true);
  };

  // 打开重命名弹窗
  const handleOpenRenameFolder = (folder: Folder) => {
    setFolderModalMode('rename');
    setFolderNameInput(folder.name);
    setEditingFolderId(folder.id);
    setShowFolderModal(true);
  };

  // 确认创建/重命名文件夹
  const handleConfirmFolder = async () => {
    const name = folderNameInput.trim();
    if (!name) return;
    try {
      if (folderModalMode === 'create') {
        await createFolder(name);
      } else if (folderModalMode === 'rename' && editingFolderId) {
        await updateFolderName(editingFolderId, name);
      }
      await loadFolders();
      setShowFolderModal(false);
    } catch (error) {
      console.error('文件夹操作失败:', error);
    }
  };

  // 确认删除文件夹
  const handleConfirmDeleteFolder = async () => {
    if (!deletingFolder) return;
    const count = datasets.filter(d => d.folderId === deletingFolder.id).length;
    if (count > 0) {
      alert(`文件夹不为空（${count} 个数据集），无法删除`);
      setDeletingFolder(null);
      return;
    }
    try {
      await deleteFolder(deletingFolder.id);
      await loadFolders();
      setDeletingFolder(null);
    } catch (error) {
      console.error('删除文件夹失败:', error);
    }
  };

  // 移动数据集到指定文件夹
  const handleMoveToFolder = async (datasetId: string, folderId: string | null) => {
    const dataset = datasets.find(d => d.id === datasetId);
    if (!dataset) return;
    try {
      await updateDataset({ ...dataset, folderId: folderId ?? undefined });
      await loadDatasets();
      setMovingDatasetId(null);
    } catch (error) {
      console.error('移动数据集失败:', error);
    }
  };

  // 拖拽文件夹互相交换顺序
  const handleReorderFolders = async (sourceId: string, targetId: string) => {
    if (sourceId === targetId) return;
    const sourceIndex = folders.findIndex(f => f.id === sourceId);
    const targetIndex = folders.findIndex(f => f.id === targetId);
    if (sourceIndex === -1 || targetIndex === -1) return;
    const nextFolders = [...folders];
    [nextFolders[sourceIndex], nextFolders[targetIndex]] = [nextFolders[targetIndex], nextFolders[sourceIndex]];
    try {
      await reorderFolders(nextFolders.map(f => f.id));
      await loadFolders();
    } catch (error) {
      console.error('调整文件夹顺序失败:', error);
    }
  };

  // 同层级数据集卡片拖拽交换顺序
  const handleReorderDatasets = async (sourceId: string, targetId: string) => {
    if (sourceId === targetId) return;
    const sourceIndex = visibleDatasets.findIndex(d => d.id === sourceId);
    const targetIndex = visibleDatasets.findIndex(d => d.id === targetId);
    if (sourceIndex === -1 || targetIndex === -1) return;
    const nextDatasets = [...visibleDatasets];
    [nextDatasets[sourceIndex], nextDatasets[targetIndex]] = [nextDatasets[targetIndex], nextDatasets[sourceIndex]];
    try {
      await reorderDatasets(nextDatasets.map(d => d.id));
      await loadDatasets();
    } catch (error) {
      console.error('调整数据集顺序失败:', error);
    }
  };

  // 点击导入按钮，触发文件选择
  const handleImport = () => {
    fileInputRef.current?.click();
  };

  // 处理文件选择
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith('.csv') && !fileName.endsWith('.xlsx') && !fileName.endsWith('.xls')) {
      setImportError('仅支持 CSV 和 XLSX 文件');
      return;
    }

    setIsImporting(true);
    setImportError(null);
    setImportSuccess(false);

    try {
      // 按需加载解析器（含 xlsx），避免进入首屏包
      const { parseFile } = await import('../utils/fileParser');
      const importData = await parseFile(file);
      const name = file.name.replace(/\.(csv|json|xlsx|xls)$/i, '');
      const dataset = await createDataset({
        name,
        fileName: importData.fileName,
        fileType: importData.fileType,
        columns: importData.columns,
        rowCount: importData.rowCount,
        tags: [importData.fileType.toUpperCase()],
        folderId: currentFolderId ?? undefined,
      });
      await saveData(dataset.id, importData.rows);
      await loadDatasets();
      setImportSuccess(true);
      setTimeout(() => {
        setImportSuccess(false);
      }, 3000);
    } catch (error) {
      setImportError(error instanceof Error ? error.message : '导入失败');
    } finally {
      setIsImporting(false);
      if (event.target) {
        event.target.value = '';
      }
    }
  };

  const featuredDataset = datasets.find((d) => d.name.includes('城市1')) ?? datasets[0];
  const featuredHref = featuredDataset ? `/project/${featuredDataset.id}` : '/projects';

  return (
    <Layout>
      {/* ============ 作品集首屏 ============ */}
      <section className="max-w-6xl mx-auto mb-4">
        <div className="rounded-[2px] border border-border bg-surface px-4 py-3 md:px-6 md:py-3.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 md:gap-x-4">
            <p className="text-base md:text-lg text-text-secondary">{PROFILE.title}</p>
            <div className="flex flex-wrap items-center gap-2 md:gap-2.5">
              <Link
                to="/comparison"
                className="inline-flex h-10 md:h-11 items-center rounded-[2px] border border-accent-line bg-accent-soft px-4 text-[15px] font-medium text-accent transition-colors hover:bg-accent/15"
              >
                直接看对比分析
              </Link>
              <a href={MAIL_HREF} className="inline-flex h-10 md:h-11 items-center rounded-[2px] border border-border px-4 text-[15px] text-text-secondary transition-colors hover:border-border-strong hover:text-text">
                邮箱联系
              </a>
              <span className="self-center text-sm md:text-[15px] text-text select-all">或直接复制：{PROFILE.email}</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 md:h-11 items-center rounded-[2px] border border-border px-4 text-[15px] text-text-secondary transition-colors hover:border-border-strong hover:text-text"
              >
                GitHub
              </a>
            </div>
            <Link
              to="/"
              className="ml-auto inline-flex items-center rounded-[2px] border border-border px-3.5 py-1.5 md:px-4 md:py-2 text-[15px] md:text-base text-accent transition-colors hover:border-border-strong whitespace-nowrap"
            >
              ← 返回封面
            </Link>
          </div>
        </div>
      </section>

      {/* ============ 精选案例 ============ */}
      <section id="cases" className="max-w-6xl mx-auto mb-4 scroll-mt-24">
        <div className="mb-2.5">
          <h2 className="text-lg md:text-xl font-bold text-text">精选案例</h2>
        </div>
        <div className={`grid grid-cols-1 ${sqlCases.length > 0 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'} gap-2.5 md:gap-3`}>
          <Link
            to="/comparison"
            className="group flex flex-col rounded-[2px] border border-border bg-surface p-4 transition-colors hover:border-border-strong"
          >
            <span className="self-start rounded-[2px] border border-border px-2 py-0.5 text-xs uppercase tracking-[0.08em] text-text-muted">对比分析</span>
            <h3 className="mt-2.5 text-lg font-semibold text-text group-hover:text-accent">城乡 CPI 对比分析</h3>
            <p className="mt-1.5 flex-1 text-[15px] font-medium text-text-secondary">
              城市与农村 CPI 按分类逐项对比。
            </p>
            <p className="mt-3 text-sm text-accent">查看详情 →</p>
          </Link>
          <Link
            to="/projects"
            className="group flex flex-col rounded-[2px] border border-border bg-surface p-4 transition-colors hover:border-border-strong"
          >
            <span className="self-start rounded-[2px] border border-border px-2 py-0.5 text-xs uppercase tracking-[0.08em] text-text-muted">数据集</span>
            <h3 className="mt-2.5 text-lg font-semibold text-text group-hover:text-accent">城市 / 农村 CPI 数据集</h3>
            <p className="mt-1.5 flex-1 text-[15px] font-medium text-text-secondary">
              把 10 组城乡 CPI 月度数据整理成可用长表。
            </p>
            <p className="mt-3 text-sm text-accent">查看详情 →</p>
          </Link>
          <Link
            to={featuredHref}
            className="group flex flex-col rounded-[2px] border border-border bg-surface p-4 transition-colors hover:border-border-strong"
          >
            <span className="self-start rounded-[2px] border border-border px-2 py-0.5 text-xs uppercase tracking-[0.08em] text-text-muted">数据处理</span>
            <h3 className="mt-2.5 text-lg font-semibold text-text group-hover:text-accent">Python 清洗与可视化</h3>
            <p className="mt-1.5 flex-1 text-[15px] font-medium text-text-secondary">
              从原始宽表到可复现的图表脚本。
            </p>
            <p className="mt-3 text-sm text-accent">查看详情 →</p>
          </Link>
          {sqlCases.length > 0 && (
            <Link
              to="/sql"
              className="group flex flex-col rounded-[2px] border border-border bg-surface p-4 transition-colors hover:border-border-strong"
            >
              <span className="self-start rounded-[2px] border border-border px-2 py-0.5 text-xs uppercase tracking-[0.08em] text-text-muted">SQL 查询</span>
              <h3 className="mt-2.5 text-lg font-semibold text-text group-hover:text-accent">SQL 查询实战</h3>
              <p className="mt-1.5 flex-1 text-[15px] font-medium text-text-secondary">
                从业务问题出发，用 SQL 完成查询并给出结论。
              </p>
              <p className="mt-3 text-sm text-accent">查看详情 →</p>
            </Link>
          )}
        </div>
      </section>

      {/* ============ 数据集区域 ============ */}
      <section id="datasets">
        <div className="max-w-6xl mx-auto">
          <div className="mb-2">
            <p className="text-sm md:text-base text-text-muted">以下是支撑案例的原始数据集，可点开查看明细。</p>
          </div>
          {/* 主内容卡片容器 */}
          <div className="rounded-[2px] border border-border bg-surface p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <div>
                <h2 className="text-lg font-semibold text-text flex items-center gap-2">
                  <span className="inline-block w-[2px] h-5 bg-accent" />
                  我的数据
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <p className="font-mono text-sm text-text-muted">已导入 {datasets.length} 个数据集</p>
                  <button
                    type="button"
                    onClick={handleRestorePreset}
                    disabled={restoreState === 'running' || dbLoading}
                    title="重新灌入 10 个演示数据集到「城市」「农村」文件夹"
                    className="inline-flex h-7 items-center rounded-[2px] border border-border px-2 text-sm text-text-secondary transition-colors hover:border-border-strong hover:text-accent disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {restoreState === 'running' ? '恢复中...' : '恢复演示数据'}
                  </button>
                  {restoreState === 'done' && <span className="text-sm text-success">✓ 已恢复</span>}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 w-full max-w-sm sm:ml-auto">
                <Link
                  to="/comparison"
                  className="w-full h-10 px-4 flex items-center justify-center text-sm font-medium whitespace-nowrap rounded-[2px] border border-accent-line bg-accent-soft text-accent hover:bg-accent/15 transition-colors"
                >
                  <i className="ri-bar-chart-box-line mr-1"></i>对比分析
                </Link>
                <button
                  onClick={handleOpenCreateFolder}
                  disabled={dbLoading}
                  className="w-full h-10 px-4 flex items-center justify-center text-sm font-medium whitespace-nowrap rounded-[2px] border border-border text-text-secondary hover:border-border-strong hover:text-text transition-colors"
                >
                  <i className="ri-folder-add-line mr-1"></i>新建文件夹
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.xlsx"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </div>

          {/* 导入成功提示 */}
          {importSuccess && (
            <div className="mb-4 p-3 bg-surface-2 border border-border rounded-[2px]">
              <p className="text-success font-medium">✓ 数据导入成功！</p>
            </div>
          )}

          {/* 导入失败提示 */}
          {importError && (
            <div className="mb-4 p-3 bg-surface-2 border border-border rounded-[2px] flex justify-between items-center">
              <p className="text-danger font-medium">✗ {importError}</p>
              <button
                onClick={() => setImportError(null)}
                className="text-danger hover:opacity-80 transition-opacity"
              >
                ✕
              </button>
            </div>
          )}

          {/* 统计卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3 mb-3">
            <div className="rounded-[2px] border border-border bg-surface-2 p-3 transition-colors">
              <p className="text-sm uppercase tracking-[0.08em] text-text-muted mb-1">总 数 据 集</p>
              <p className="font-mono tabular-nums text-xl font-semibold text-text">
                {formatNumber(datasets.length)}
                <span className="ml-2 text-sm font-normal text-text-muted">个</span>
              </p>
            </div>
            <div className="rounded-[2px] border border-border bg-surface-2 p-3 transition-colors">
              <p className="text-sm uppercase tracking-[0.08em] text-text-muted mb-1">总 数 据 行</p>
              <p className="font-mono tabular-nums text-xl font-semibold text-text">
                {formatNumber(datasets.reduce((sum, d) => sum + d.rowCount, 0))}
                <span className="ml-2 text-sm font-normal text-text-muted">行</span>
              </p>
            </div>
            <div className="rounded-[2px] border border-border bg-surface-2 p-3 transition-colors">
              <p className="text-sm uppercase tracking-[0.08em] text-text-muted mb-1">对 比 案 例</p>
              <p className="font-mono tabular-nums text-xl font-semibold text-text">
                4
                <span className="ml-2 text-sm font-normal text-text-muted">组</span>
              </p>
            </div>
          </div>

          <p className="mb-3 text-sm leading-relaxed text-text-muted">
            新建的文件夹只保存在当前浏览器。
          </p>

          {/* 面包屑导航 */}
          <div className="mb-2 flex items-center gap-2 text-base">
            <button
              onClick={() => { setCurrentFolderId(null); setSearchQuery(''); }}
              className={`px-2 py-1 rounded-[2px] transition-colors ${currentFolderId === null ? 'text-accent font-medium' : 'text-text-secondary hover:text-accent'}`}
            >
              <svg
                className="mr-2 inline-block h-4 w-4 align-[-2px] text-accent"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2.5 2.5 9.9V21h6.5v-6h6v6h6.5V9.9L12 2.5zM12 5.02l7.5 6.08V19h-4.5v-6H9v6H4.5V11.1L12 5.02z" />
              </svg>
              首页
            </button>
            {currentFolderId !== null && (
              <>
                <span className="text-text-muted">/</span>
                <span className="px-2 py-1 text-accent font-medium">
                  📁 {folders.find(f => f.id === currentFolderId)?.name ?? '未知文件夹'}
                </span>
                <button
                  type="button"
                  onClick={() => { setCurrentFolderId(null); setSearchQuery(''); }}
                  className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-[15px] font-medium rounded-[2px] border border-border text-accent hover:border-border-strong transition-colors"
                >
                  <i className="ri-arrow-go-back-line text-base" aria-hidden="true"></i>
                  返回首页
                </button>
              </>
            )}
          </div>

          {/* 文件夹卡片网格（仅根目录显示） */}
          {currentFolderId === null && folders.length > 0 && (
            <div className="mb-3">
              <h3 className="text-sm uppercase tracking-[0.08em] text-text-muted mb-2 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                文件夹
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
                {folders.map(folder => (
                  <div
                    key={folder.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/x-folder-id', folder.id);
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    onDragEnd={() => setDragOverFolderId(null)}
                    className={`group relative flex items-center gap-3 rounded-[2px] border p-2 transition-colors cursor-pointer ${dragOverFolderId === folder.id ? 'border-accent bg-accent-soft' : 'border-border bg-surface-2 hover:border-border-strong'}`}
                    onClick={() => { setCurrentFolderId(folder.id); setSearchQuery(''); }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = 'move';
                      setDragOverFolderId(folder.id);
                    }}
                    onDragLeave={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        setDragOverFolderId(null);
                      }
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      const sourceFolderId = e.dataTransfer.getData('application/x-folder-id');
                      const datasetId = e.dataTransfer.getData('text/plain');
                      setDragOverFolderId(null);
                      if (sourceFolderId) {
                        void handleReorderFolders(sourceFolderId, folder.id);
                      } else if (datasetId) {
                        void handleMoveToFolder(datasetId, folder.id);
                      }
                    }}
                  >
                    <span className="text-2xl">📁</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-medium text-text group-hover:text-accent truncate">{folder.name}</p>
                      <p className="text-sm text-text-muted font-mono tabular-nums">{datasets.filter(d => d.folderId === folder.id).length} 个数据集</p>
                    </div>
                    {/* 重命名按钮 */}
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); handleOpenRenameFolder(folder); }}
                      className="absolute top-1.5 right-7 p-1 rounded-[2px] text-text-muted hover:text-accent hover:bg-accent-soft transition-colors opacity-0 group-hover:opacity-100"
                      aria-label="重命名文件夹"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    {/* 删除按钮 */}
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setDeletingFolder(folder); }}
                      className="absolute top-1.5 right-1.5 p-1 rounded-[2px] text-text-muted hover:text-danger hover:bg-danger/10 transition-colors opacity-0 group-hover:opacity-100"
                      aria-label="删除文件夹"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 根目录下"未分类"标题 */}
          {currentFolderId === null && (
            <h3 className="text-sm uppercase tracking-[0.08em] text-text-muted mb-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              未分类的数据集
            </h3>
          )}

          {/* 搜索输入框 */}
          <div className="mb-3">
            <div className="relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="搜索数据集名称或文件名..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-2 bg-surface-2 border border-border rounded-[2px] focus:outline-none focus:border-accent-line focus:ring-2 focus:ring-accent/20 text-text placeholder-text-muted transition-colors text-base"
              />
            </div>
          </div>

          {/* 数据集列表 */}
          {datasets.length > 0 ? (
            filteredDatasets.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
                {filteredDatasets.map((dataset) => (
                  <Link
                    key={dataset.id}
                    to={`/project/${dataset.id}`}
                    className={`group relative overflow-hidden bg-surface rounded-[2px] border border-border p-3 transition-colors hover:border-border-strong cursor-pointer ${dragOverDatasetId === dataset.id ? 'ring-1 ring-accent' : ''}`}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', dataset.id);
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    onDragEnd={() => setDragOverDatasetId(null)}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = 'move';
                      setDragOverDatasetId(dataset.id);
                    }}
                    onDragLeave={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        setDragOverDatasetId(null);
                      }
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      const sourceDatasetId = e.dataTransfer.getData('text/plain');
                      setDragOverDatasetId(null);
                      if (sourceDatasetId) {
                        void handleReorderDatasets(sourceDatasetId, dataset.id);
                      }
                    }}
                  >
                    {/* 卡片顶部色条 */}
                    <div
                      className="absolute top-0 left-0 right-0 h-px bg-accent opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-text group-hover:text-accent line-clamp-1 min-w-0">
                        {dataset.name}
                      </h3>
                      <div className="relative flex items-center gap-2 shrink-0">
                        {/* 移动到文件夹按钮 */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setMovingDatasetId(movingDatasetId === dataset.id ? null : dataset.id);
                          }}
                          className="p-1.5 rounded-[2px] text-text-muted hover:text-accent hover:bg-accent-soft transition-colors opacity-0 group-hover:opacity-100"
                          aria-label="移动到文件夹"
                          title="移动到文件夹"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                          </svg>
                        </button>
                        {/* 删除按钮 */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setDeleteTarget(dataset);
                          }}
                          className="p-1.5 rounded-[2px] text-text-muted hover:text-danger hover:bg-danger/10 transition-colors opacity-0 group-hover:opacity-100"
                          aria-label="删除数据集"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                        <span
                          className={`shrink-0 text-[13px] px-2 py-0.5 rounded-[2px] font-medium ${dataset.fileType === 'csv' ? 'bg-accent-soft text-accent' : 'bg-surface-2 text-text-secondary'}`}
                        >
                          {dataset.fileType.toUpperCase()}
                        </span>
                        {/* 移动到文件夹下拉菜单 */}
                        {movingDatasetId === dataset.id && (
                          <div
                            className="absolute right-0 top-full mt-1 z-10 bg-surface border border-border rounded-[2px] py-1 w-40"
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                          >
                            <button
                              type="button"
                              onClick={() => handleMoveToFolder(dataset.id, null)}
                              className={`w-full text-left px-3 py-1.5 text-sm hover:bg-accent-soft transition-colors ${!dataset.folderId ? 'text-accent' : 'text-text-secondary'}`}
                            >
                              未分类
                            </button>
                            {folders.map(folder => (
                              <button
                                key={folder.id}
                                type="button"
                                onClick={() => handleMoveToFolder(dataset.id, folder.id)}
                                className={`w-full text-left px-3 py-1.5 text-sm hover:bg-accent-soft transition-colors truncate ${dataset.folderId === folder.id ? 'text-accent' : 'text-text-secondary'}`}
                              >
                                📁 {folder.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-base text-text-secondary flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                        <span className="font-mono tabular-nums">{formatNumber(dataset.rowCount)}</span> 行数据
                      </p>
                      <p className="text-[13px] text-text-muted flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        导入于 <span className="font-mono tabular-nums">{formatDate(dataset.createdAt)}</span>
                      </p>
                    </div>
                    {/* 卡片底部箭头指示 */}
                    <div className="mt-3 pt-2 border-t border-border flex items-center justify-between text-sm text-text-muted group-hover:text-accent transition-colors">
                      <span>查看详情</span>
                      <svg
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-14 bg-surface-2 rounded-[2px] border border-dashed border-border">
                <div className="text-text-muted text-5xl mb-3">🔍</div>
                <p className="text-text-secondary">未找到匹配的数据集</p>
              </div>
            )
          ) : (
            <div className="text-center py-16 bg-surface-2 rounded-[2px] border border-dashed border-border">
              <div className="text-text-muted text-6xl mb-4">📁</div>
              <p className="text-text text-lg mb-2 font-medium">暂无数据集</p>
              <p className="text-text-muted text-base mb-6">开始导入你第一个数据作品吧</p>
              <button
                onClick={handleImport}
                disabled={isImporting || dbLoading}
                className="h-10 px-4 rounded-[2px] border border-accent-line bg-accent-soft text-accent text-sm font-medium hover:bg-accent/15 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isImporting ? '导入中...' : '导 入 第 一 个 数 据 集'}
              </button>
            </div>
          )}
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mt-8 py-8 text-center text-xs text-text-muted border-t border-border"
          >
            <p>© 2026 Data Portfolio · 用数据记录成长 · Python 数据处理 · ECharts 可视化</p>
          </motion.div>
        </div>
      </section>

      {/* 删除确认对话框 */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={() => setDeleteTarget(null)}>
          <div className="bg-surface rounded-[2px] border border-border w-full max-w-sm mx-4 p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-text">确认删除</h3>
            <p className="mt-2 text-sm text-text-secondary">
              确定要删除 {deleteTarget.name} 吗？此操作不可撤销。
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 text-sm font-medium bg-danger text-white rounded-[2px] hover:opacity-90 transition-opacity"
              >
                确认删除
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium bg-surface-2 border border-border text-text-secondary rounded-[2px] hover:border-border-strong hover:text-text transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 新建/重命名文件夹弹窗 */}
      {showFolderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={() => setShowFolderModal(false)}>
          <div
            className="bg-surface rounded-[2px] border border-border w-full max-w-sm mx-4 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-text">
              {folderModalMode === 'create' ? '新建文件夹' : '重命名文件夹'}
            </h3>
            <input
              type="text"
              value={folderNameInput}
              onChange={(e) => setFolderNameInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleConfirmFolder(); }}
              placeholder="输入文件夹名称"
              className="mt-4 w-full px-4 py-2.5 bg-surface-2 border border-border rounded-[2px] text-text placeholder-text-muted focus:outline-none focus:border-accent-line focus:ring-2 focus:ring-accent/20 transition-colors"
              autoFocus
            />
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleConfirmFolder}
                disabled={!folderNameInput.trim()}
                className="px-4 py-2 text-sm font-medium rounded-[2px] border border-accent-line bg-accent-soft text-accent hover:bg-accent/15 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {folderModalMode === 'create' ? '创建' : '保存'}
              </button>
              <button
                type="button"
                onClick={() => setShowFolderModal(false)}
                className="px-4 py-2 text-sm font-medium bg-surface-2 border border-border text-text-secondary rounded-[2px] hover:border-border-strong hover:text-text transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 删除文件夹确认弹窗 */}
      {deletingFolder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={() => setDeletingFolder(null)}>
          <div
            className="bg-surface rounded-[2px] border border-border w-full max-w-sm mx-4 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-text">删除文件夹</h3>
            <p className="mt-2 text-sm text-text-secondary">
              确定要删除文件夹「{deletingFolder.name}」吗？文件夹必须为空才能删除。
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleConfirmDeleteFolder}
                className="px-4 py-2 text-sm font-medium bg-danger text-white rounded-[2px] hover:opacity-90 transition-opacity"
              >
                确认删除
              </button>
              <button
                type="button"
                onClick={() => setDeletingFolder(null)}
                className="px-4 py-2 text-sm font-medium bg-surface-2 border border-border text-text-secondary rounded-[2px] hover:border-border-strong hover:text-text transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
