import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '../components/Layout';
import { useDB } from '../hooks/useDB';
import { parseFile } from '../utils/fileParser';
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
  email: 'ke-jiayi@users.noreply.github.com',
  github: 'https://github.com/ke-jiayi',
};

export function HomePage() {
  const { isLoading: dbLoading, createDataset, saveData, getAllDatasets, deleteDataset, getAllFolders, createFolder, updateFolderName, deleteFolder, updateDataset, reorderFolders, reorderDatasets } = useDB();
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState(false);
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

  // 加载数据集列表和文件夹
  useEffect(() => {
    if (!dbLoading) {
      loadFolders();
      loadDatasets();
    }
  }, [dbLoading]);

  // 当 currentFolderId 变化时重新加载数据集
  useEffect(() => {
    if (!dbLoading) {
      loadDatasets();
    }
  }, [dbLoading, currentFolderId]);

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
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#12151c] px-5 py-4 md:px-10 md:py-6">
          <div className="relative">
            <Link
              to="/"
              className="absolute right-0 top-0 inline-flex items-center rounded-lg border border-purple-500/40 bg-purple-500/10 px-3.5 py-1.5 md:px-4 md:py-2 text-sm md:text-base transition-[background-color,border-color] hover:bg-purple-500/20 hover:border-purple-400/60"
              style={{ color: '#B084DC', textShadow: '0 0 6px #7B4B9E, 0 0 12px #7B4B9E, 0 0 24px rgba(123, 75, 158, 0.6)' }}
            >
              ← 返回封面
            </Link>
            <h1 className="text-2xl md:text-4xl font-bold text-white pr-32">{PROFILE.name}</h1>
            <p className="mt-1.5 text-sm md:text-lg text-purple-100/85">{PROFILE.title}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <Link
                to="/comparison"
                className="inline-flex h-9 md:h-10 items-center rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-4 text-sm font-medium text-cyan-200 transition-colors hover:bg-cyan-500/20"
              >
                直接看对比分析
              </Link>
              <a href={`mailto:${PROFILE.email}`} className="inline-flex h-9 md:h-10 items-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-4 text-sm text-cyan-200 transition-colors hover:bg-cyan-500/20">
                邮箱联系
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 md:h-10 items-center rounded-lg border border-purple-400/30 px-4 text-sm text-purple-100/80 transition-colors hover:bg-purple-500/10"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 精选案例 ============ */}
      <section id="cases" className="max-w-6xl mx-auto mb-4 scroll-mt-24">
        <div className="mb-2.5">
          <h2 className="text-lg md:text-xl font-bold text-cyan-200">精选案例</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-3">
          <Link
            to="/comparison"
            className="group flex flex-col rounded-xl border border-purple-500/20 bg-white/[0.04] p-4 transition-colors hover:border-cyan-400/45 hover:bg-white/[0.06]"
          >
            <span className="self-start rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">对比分析</span>
            <h3 className="mt-2.5 text-base font-semibold text-cyan-100 group-hover:text-white">城乡 CPI 对比分析</h3>
            <p className="mt-1.5 flex-1 text-sm font-medium text-purple-100/85">
              城市与农村 CPI 按分类逐项对比。
            </p>
            <p className="mt-3 text-xs text-cyan-300/80">查看详情 →</p>
          </Link>
          <Link
            to="/projects"
            className="group flex flex-col rounded-xl border border-purple-500/20 bg-white/[0.04] p-4 transition-colors hover:border-cyan-400/45 hover:bg-white/[0.06]"
          >
            <span className="self-start rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs text-purple-200">数据集</span>
            <h3 className="mt-2.5 text-base font-semibold text-cyan-100 group-hover:text-white">城市 / 农村 CPI 数据集</h3>
            <p className="mt-1.5 flex-1 text-sm font-medium text-purple-100/85">
              把 10 组城乡 CPI 月度数据整理成可用长表。
            </p>
            <p className="mt-3 text-xs text-cyan-300/80">查看详情 →</p>
          </Link>
          <Link
            to={featuredHref}
            className="group flex flex-col rounded-xl border border-purple-500/20 bg-white/[0.04] p-4 transition-colors hover:border-cyan-400/45 hover:bg-white/[0.06]"
          >
            <span className="self-start rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3 py-1 text-xs text-fuchsia-200">数据处理</span>
            <h3 className="mt-2.5 text-base font-semibold text-cyan-100 group-hover:text-white">Python 清洗与可视化</h3>
            <p className="mt-1.5 flex-1 text-sm font-medium text-purple-100/85">
              从原始宽表到可复现的图表脚本。
            </p>
            <p className="mt-3 text-xs text-cyan-300/80">查看详情 →</p>
          </Link>
        </div>
      </section>

      {/* ============ 数据集区域 ============ */}
      <section id="datasets">
        <div className="max-w-6xl mx-auto">
          <div className="mb-2">
            <p className="text-xs md:text-sm text-purple-200/50">以下是支撑案例的原始数据集，可点开查看明细。</p>
          </div>
          {/* 主内容卡片容器 */}
          <div className="bg-white/5 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.1)] border border-purple-500/20 p-2 md:p-3">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <div>
                <h2 className="text-lg font-bold text-cyan-200 flex items-center gap-2">
                  <span className="w-1 h-5 bg-gradient-to-b from-cyan-500 to-purple-500 rounded-full inline-block" />
                  我的数据
                </h2>
                <p className="mt-1 text-sm text-purple-200/60">已导入 {datasets.length} 个数据集</p>
              </div>
              <div className="grid grid-cols-2 gap-4 w-full max-w-sm sm:ml-auto">
                <Link
                  to="/comparison"
                  className="w-full h-10 px-4 flex items-center justify-center text-sm font-medium whitespace-nowrap rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white hover:shadow-lg hover:shadow-purple-500/30 hover:scale-[1.02] transition-[transform,box-shadow]"
                >
                  <i className="ri-bar-chart-box-line mr-1"></i>对比分析
                </Link>
                <button
                  onClick={handleOpenCreateFolder}
                  disabled={dbLoading}
                  className="w-full h-10 px-4 flex items-center justify-center text-sm font-medium whitespace-nowrap rounded-lg border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400/60 transition-colors"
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
            <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <p className="text-green-300 font-medium">✓ 数据导入成功！</p>
            </div>
          )}

          {/* 导入失败提示 */}
          {importError && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex justify-between items-center">
              <p className="text-red-300 font-medium">✗ {importError}</p>
              <button
                onClick={() => setImportError(null)}
                className="text-red-400 hover:text-red-300"
              >
                ✕
              </button>
            </div>
          )}

          {/* 统计卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3 mb-3">
            <div className="relative overflow-hidden bg-white/5 rounded-xl border border-purple-500/20 p-2 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:-translate-y-0.5 transition-[transform,box-shadow,border-color] duration-300">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-cyan-600" />
              <p className="text-xs text-purple-200/60 mb-1 tracking-wider">总 数 据 集</p>
              <p className="text-lg font-bold bg-gradient-to-r from-cyan-200 to-purple-200 bg-clip-text text-transparent">
                {formatNumber(datasets.length)}
                <span className="ml-2 text-sm font-medium text-purple-200/50">个</span>
              </p>
            </div>
            <div className="relative overflow-hidden bg-white/5 rounded-xl border border-purple-500/20 p-2 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:-translate-y-0.5 transition-[transform,box-shadow,border-color] duration-300">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-400 to-purple-600" />
              <p className="text-xs text-purple-200/60 mb-1 tracking-wider">总 数 据 行</p>
              <p className="text-lg font-bold bg-gradient-to-r from-cyan-200 to-purple-200 bg-clip-text text-transparent">
                {formatNumber(datasets.reduce((sum, d) => sum + d.rowCount, 0))}
                <span className="ml-2 text-sm font-medium text-purple-200/50">行</span>
              </p>
            </div>
            <div className="relative overflow-hidden bg-white/5 rounded-xl border border-purple-500/20 p-2 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:-translate-y-0.5 transition-[transform,box-shadow,border-color] duration-300">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-fuchsia-400 to-cyan-500" />
              <p className="text-xs text-purple-200/60 mb-1 tracking-wider">对 比 案 例</p>
              <p className="text-lg font-bold bg-gradient-to-r from-cyan-200 to-purple-200 bg-clip-text text-transparent">
                4
                <span className="ml-2 text-sm font-medium text-purple-200/50">组</span>
              </p>
            </div>
          </div>

          <p className="mb-3 text-[11px] md:text-xs leading-relaxed text-purple-200/45">
            新建的文件夹只保存在当前浏览器。
          </p>

          {/* 面包屑导航 */}
          <div className="mb-2 flex items-center gap-2 text-sm">
            <button
              onClick={() => { setCurrentFolderId(null); setSearchQuery(''); }}
              className={`px-2 py-1 rounded transition-colors ${currentFolderId === null ? 'text-cyan-300 font-medium' : 'text-purple-200/60 hover:text-cyan-300'}`}
            >
              <svg
                className="mr-2 inline-block h-4 w-4 align-[-2px] text-[#00B4D8] dark:text-[#6BC5E8]"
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
                <span className="text-purple-300/40">/</span>
                <span className="px-2 py-1 text-cyan-300 font-medium">
                  📁 {folders.find(f => f.id === currentFolderId)?.name ?? '未知文件夹'}
                </span>
                <button
                  type="button"
                  onClick={() => { setCurrentFolderId(null); setSearchQuery(''); }}
                  className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-[background-color,border-color,box-shadow]"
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
              <h3 className="text-sm font-medium text-purple-200/60 mb-2 flex items-center gap-2">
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
                    className={`group relative flex items-center gap-3 bg-white/5 rounded-xl border border-purple-500/20 p-2 hover:border-cyan-400/60 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:-translate-y-0.5 transition-[transform,box-shadow,border-color] duration-300 cursor-pointer${dragOverFolderId === folder.id ? ' border-cyan-400 bg-cyan-500/10 shadow-[0_0_35px_rgba(34,211,238,0.35)] scale-[1.02]' : ''}`}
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
                    <span className="text-2xl group-hover:scale-110 transition-transform">📁</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-cyan-100 group-hover:text-cyan-200 truncate">{folder.name}</p>
                      <p className="text-xs text-purple-200/50">{datasets.filter(d => d.folderId === folder.id).length} 个数据集</p>
                    </div>
                    {/* 重命名按钮 */}
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); handleOpenRenameFolder(folder); }}
                      className="absolute top-1.5 right-7 p-1 rounded text-purple-300/50 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors opacity-0 group-hover:opacity-100"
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
                      className="absolute top-1.5 right-1.5 p-1 rounded text-purple-300/50 hover:text-red-400 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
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
            <h3 className="text-sm font-medium text-purple-200/60 mb-2 flex items-center gap-2">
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
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-300/60"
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
                className="w-full pl-12 pr-4 py-2 bg-white/5 border border-purple-500/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-cyan-400/50 text-gray-100 placeholder-purple-200/40 transition-[border-color,box-shadow] text-sm"
              />
            </div>
          </div>

          {/* 数据集列表 */}
          {datasets.length > 0 ? (
            filteredDatasets.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
                {filteredDatasets.map((dataset, idx) => (
                  <Link
                    key={dataset.id}
                    to={`/project/${dataset.id}`}
                    className={`group relative overflow-hidden bg-gradient-to-b from-white/5 to-purple-500/5 rounded-xl border border-purple-500/20 p-2 hover:shadow-lg hover:border-cyan-400/60 hover:-translate-y-1 transition-[transform,box-shadow,border-color] duration-300 cursor-pointer ${dragOverDatasetId === dataset.id ? 'ring-2 ring-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.35)]' : ''}`}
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
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{
                        backgroundImage:
                          idx % 3 === 0
                            ? 'linear-gradient(to right, #22d3ee, #06b6d4)'
                            : idx % 3 === 1
                            ? 'linear-gradient(to right, #a78bfa, #8b5cf6)'
                            : 'linear-gradient(to right, #38bdf8, #0ea5e9)',
                      }}
                    />
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-base font-semibold text-cyan-100 group-hover:text-cyan-200 line-clamp-1 min-w-0">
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
                          className="p-1.5 rounded-lg text-purple-300/50 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors opacity-0 group-hover:opacity-100"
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
                          className="p-1.5 rounded-lg text-purple-300/50 hover:text-red-400 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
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
                          className="shrink-0 text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{
                            backgroundColor:
                              dataset.fileType === 'csv'
                                ? 'rgba(34, 211, 238, 0.1)'
                                : 'rgba(167, 139, 250, 0.1)',
                            color:
                              dataset.fileType === 'csv' ? '#0891b2' : '#7c3aed',
                          }}
                        >
                          {dataset.fileType.toUpperCase()}
                        </span>
                        {/* 移动到文件夹下拉菜单 */}
                        {movingDatasetId === dataset.id && (
                          <div
                            className="absolute right-0 top-full mt-1 z-10 bg-[#0f1424] border border-purple-500/30 rounded-lg shadow-lg py-1 w-40"
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                          >
                            <button
                              type="button"
                              onClick={() => handleMoveToFolder(dataset.id, null)}
                              className={`w-full text-left px-3 py-1.5 text-sm hover:bg-cyan-500/10 transition-colors ${!dataset.folderId ? 'text-cyan-300' : 'text-purple-100/80'}`}
                            >
                              未分类
                            </button>
                            {folders.map(folder => (
                              <button
                                key={folder.id}
                                type="button"
                                onClick={() => handleMoveToFolder(dataset.id, folder.id)}
                                className={`w-full text-left px-3 py-1.5 text-sm hover:bg-cyan-500/10 transition-colors truncate ${dataset.folderId === folder.id ? 'text-cyan-300' : 'text-purple-100/80'}`}
                              >
                                📁 {folder.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-purple-100/80 flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-purple-300/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                        {formatNumber(dataset.rowCount)} 行数据
                      </p>
                      <p className="text-xs text-purple-200/50 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        导入于 {formatDate(dataset.createdAt)}
                      </p>
                    </div>
                    {/* 卡片底部箭头指示 */}
                    <div className="mt-3 pt-2 border-t border-purple-500/10 flex items-center justify-between text-xs text-purple-200/40 group-hover:text-cyan-300 transition-colors">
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
              <div className="text-center py-14 bg-white/5 rounded-xl border border-purple-500/20 border-dashed">
                <div className="text-purple-300/40 text-5xl mb-3">🔍</div>
                <p className="text-purple-200/60">未找到匹配的数据集</p>
              </div>
            )
          ) : (
            <div className="text-center py-16 bg-white/5 rounded-xl border border-purple-500/20 border-dashed">
              <div className="text-purple-300/40 text-6xl mb-4">📁</div>
              <p className="text-cyan-200 text-lg mb-2 font-medium">暂无数据集</p>
              <p className="text-purple-200/50 text-sm mb-6">开始导入你第一个数据作品吧</p>
              <button
                onClick={handleImport}
                disabled={isImporting || dbLoading}
                className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-cyan-500/20 transition-[box-shadow]"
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
            className="mt-8 py-8 text-center text-sm text-purple-200/40 border-t border-purple-500/10"
          >
            <p>© 2026 Data Portfolio · 用数据记录成长 · Python 数据处理 · ECharts 可视化</p>
          </motion.div>
        </div>
      </section>

      {/* 删除确认对话框 */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={() => setDeleteTarget(null)}>
          <div className="bg-[#0f1424] rounded-xl shadow-[0_0_40px_rgba(168,85,247,0.3)] border border-purple-500/30 w-full max-w-sm mx-4 p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-cyan-200">确认删除</h3>
            <p className="mt-2 text-sm text-purple-100/80">
              确定要删除 {deleteTarget.name} 吗？此操作不可撤销。
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
              >
                确认删除
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium text-purple-200 bg-white/5 hover:bg-white/10 border border-purple-500/20 rounded-lg transition-colors"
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
            className="bg-[#0f1424] rounded-xl shadow-[0_0_40px_rgba(168,85,247,0.3)] border border-purple-500/30 w-full max-w-sm mx-4 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-cyan-200">
              {folderModalMode === 'create' ? '新建文件夹' : '重命名文件夹'}
            </h3>
            <input
              type="text"
              value={folderNameInput}
              onChange={(e) => setFolderNameInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleConfirmFolder(); }}
              placeholder="输入文件夹名称"
              className="mt-4 w-full px-4 py-2.5 bg-white/5 border border-purple-500/20 rounded-lg text-cyan-100 placeholder-purple-200/40 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400/50"
              autoFocus
            />
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleConfirmFolder}
                disabled={!folderNameInput.trim()}
                className="px-4 py-2 text-sm font-medium text-white bg-cyan-500 rounded-lg hover:bg-cyan-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {folderModalMode === 'create' ? '创建' : '保存'}
              </button>
              <button
                type="button"
                onClick={() => setShowFolderModal(false)}
                className="px-4 py-2 text-sm font-medium text-purple-200 bg-white/5 hover:bg-white/10 border border-purple-500/20 rounded-lg transition-colors"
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
            className="bg-[#0f1424] rounded-xl shadow-[0_0_40px_rgba(168,85,247,0.3)] border border-purple-500/30 w-full max-w-sm mx-4 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-cyan-200">删除文件夹</h3>
            <p className="mt-2 text-sm text-purple-100/80">
              确定要删除文件夹「{deletingFolder.name}」吗？文件夹必须为空才能删除。
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleConfirmDeleteFolder}
                className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
              >
                确认删除
              </button>
              <button
                type="button"
                onClick={() => setDeletingFolder(null)}
                className="px-4 py-2 text-sm font-medium text-purple-200 bg-white/5 hover:bg-white/10 border border-purple-500/20 rounded-lg transition-colors"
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
