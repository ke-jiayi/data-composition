import { openDB, type IDBPDatabase } from 'idb';
import { v4 as uuidv4 } from 'uuid';
import { PRESET_DATASETS } from '../data/presetDatasets';

// 文件夹
export interface Folder {
  id: string;
  name: string;
  createdAt: number;
  order?: number;
}

// 数据集元信息
export interface Dataset {
  id: string;
  name: string;
  description?: string;
  fileName: string;
  fileType: 'csv' | 'json' | 'xlsx' | 'xls';
  columns: string[];
  rowCount: number;
  createdAt: number;
  updatedAt: number;
  tags?: string[];
  code?: string;
  conclusions?: string[];
  folderId?: string;
  order?: number;
}

// 数据行类型
export interface DataRow {
  [key: string]: string | number | boolean | null;
}

// 清洗日志
export interface CleaningLog {
  id: string;
  datasetId: string;
  operation: string;
  details: string;
  timestamp: number;
  beforeCount?: number;
  afterCount?: number;
}

// 图表配置
export interface ChartConfig {
  id: string;
  datasetId: string;
  title: string;
  chartType: 'bar' | 'line' | 'pie' | 'scatter';
  config: Record<string, unknown>;
  dataSource: 'raw' | 'cleaned';
  xAxisField?: string;
  yAxisField?: string;
  categoryField?: string;
  valueField?: string;
  createdAt: number;
}

// 数据库 schema
interface DBSchema {
  folders: {
    key: string;
    value: Folder;
  };
  datasets: {
    key: string;
    value: Dataset;
  };
  data: {
    key: string;
    value: DataRow & { datasetId: string; id: string };
    indexes: { 'by-dataset': string };
  };
  cleaningLogs: {
    key: string;
    value: CleaningLog;
    indexes: { 'by-dataset': string };
  };
  charts: {
    key: string;
    value: ChartConfig;
    indexes: { 'by-dataset': string };
  };
}

const DB_NAME = 'dataPortfolioDB';
const DB_VERSION = 3;

let dbInstance: IDBPDatabase<DBSchema> | null = null;

// ==================== 进程内内存缓存 ====================
// 目的：消除详情页重复进入、切换 Tab 时的重复 IndexedDB 读取。
// 失效时机：所有写 datasets / data store 的函数在写入成功后同步更新或清除对应缓存，
// 保证不会读到旧数据；getAllDatasets 等列表查询仍走实时读取，不受缓存影响。
const datasetCache = new Map<string, Dataset>();
const dataCache = new Map<string, DataRow[]>();

// 初始化数据库
export async function initDB(): Promise<IDBPDatabase<DBSchema>> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB<DBSchema>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      // 如果是旧版本数据库，删除旧对象仓库
      if (oldVersion < 2) {
        const oldStores = ['projects', 'rawData', 'cleanedData'];
        oldStores.forEach(storeName => {
          if (db.objectStoreNames.contains(storeName)) {
            db.deleteObjectStore(storeName);
          }
        });
      }

      // 创建 datasets store
      if (!db.objectStoreNames.contains('datasets')) {
        db.createObjectStore('datasets', { keyPath: 'id' });
      }

      // 创建 data store
      if (!db.objectStoreNames.contains('data')) {
        const dataStore = db.createObjectStore('data', { keyPath: 'id' });
        dataStore.createIndex('by-dataset', 'datasetId');
      }

      // 创建 cleaningLogs store
      if (!db.objectStoreNames.contains('cleaningLogs')) {
        const logStore = db.createObjectStore('cleaningLogs', { keyPath: 'id' });
        logStore.createIndex('by-dataset', 'datasetId');
      }

      // 创建 charts store
      if (!db.objectStoreNames.contains('charts')) {
        const chartStore = db.createObjectStore('charts', { keyPath: 'id' });
        chartStore.createIndex('by-dataset', 'datasetId');
      }

      // 创建 folders store
      if (!db.objectStoreNames.contains('folders')) {
        db.createObjectStore('folders', { keyPath: 'id' });
      }
    },
  });

  return dbInstance;
}

// ==================== Dataset CRUD ====================

export async function createDataset(dataset: Omit<Dataset, 'id' | 'createdAt' | 'updatedAt'>): Promise<Dataset> {
  const db = await initDB();
  const now = Date.now();
  const newDataset: Dataset = {
    ...dataset,
    id: uuidv4(),
    createdAt: now,
    updatedAt: now,
  };
  await db.put('datasets', newDataset);
  // 写入成功后直接预热缓存
  datasetCache.set(newDataset.id, newDataset);
  return newDataset;
}

export async function getDataset(id: string): Promise<Dataset | undefined> {
  // 命中缓存直接返回
  const cached = datasetCache.get(id);
  if (cached) return cached;

  const db = await initDB();
  const dataset = await db.get('datasets', id);
  // 仅缓存查到的结果，未找到时不缓存 undefined
  if (dataset) datasetCache.set(id, dataset);
  return dataset;
}

export async function getAllDatasets(): Promise<Dataset[]> {
  const db = await initDB();
  const datasets = await db.getAll('datasets');
  return datasets.sort((a, b) => b.createdAt - a.createdAt);
}

export async function reorderDatasets(orderedIds: string[]): Promise<void> {
  const db = await initDB();
  const datasets = await db.getAll('datasets');
  const datasetMap = new Map(datasets.map(dataset => [dataset.id, dataset]));
  const tx = db.transaction('datasets', 'readwrite');
  await Promise.all(
    orderedIds.map((id, index) => {
      const dataset = datasetMap.get(id);
      return dataset ? tx.store.put({ ...dataset, order: index }) : Promise.resolve();
    })
  );
  await tx.done;
  // 直接改写了 order 字段，逐条失效对应 dataset 缓存（下次读取回源，拿到最新 order）
  orderedIds.forEach(id => datasetCache.delete(id));
}

export async function updateDataset(dataset: Dataset): Promise<void> {
  const db = await initDB();
  dataset.updatedAt = Date.now();
  await db.put('datasets', dataset);
  // 用最新对象覆盖缓存（浅拷贝，避免外部继续修改传入对象污染缓存）
  datasetCache.set(dataset.id, { ...dataset });
}

export async function deleteDataset(id: string): Promise<void> {
  const db = await initDB();

  // 删除数据集
  await db.delete('datasets', id);
  // 同时清除该数据集的元信息与数据行缓存
  datasetCache.delete(id);
  dataCache.delete(id);

  // 删除关联的数据
  const dataTx = db.transaction('data', 'readwrite');
  const dataStore = dataTx.objectStore('data');
  const dataIndex = dataStore.index('by-dataset');
  const dataKeys = await dataIndex.getAllKeys(id);
  for (const key of dataKeys) {
    await dataStore.delete(key);
  }
  await dataTx.done;

  // 删除关联的清洗日志
  const logTx = db.transaction('cleaningLogs', 'readwrite');
  const logStore = logTx.objectStore('cleaningLogs');
  const logIndex = logStore.index('by-dataset');
  const logKeys = await logIndex.getAllKeys(id);
  for (const key of logKeys) {
    await logStore.delete(key);
  }
  await logTx.done;

  // 删除关联的图表配置
  const chartTx = db.transaction('charts', 'readwrite');
  const chartStore = chartTx.objectStore('charts');
  const chartIndex = chartStore.index('by-dataset');
  const chartKeys = await chartIndex.getAllKeys(id);
  for (const key of chartKeys) {
    await chartStore.delete(key);
  }
  await chartTx.done;
}

// ==================== Folder CRUD ====================

export async function createFolder(name: string): Promise<Folder> {
  const db = await initDB();
  const existingFolders = await getAllFolders();
  const newFolder: Folder = {
    id: uuidv4(),
    name,
    createdAt: Date.now(),
    order: existingFolders.length,
  };
  await db.put('folders', newFolder);
  return newFolder;
}

export async function getAllFolders(): Promise<Folder[]> {
  const db = await initDB();
  const folders = await db.getAll('folders');
  const sorted = folders.sort(
    (a, b) => (a.order ?? a.createdAt) - (b.order ?? b.createdAt) || a.createdAt - b.createdAt
  );
  const needsNormalize = sorted.some((folder, index) => folder.order !== index);
  if (needsNormalize) {
    const tx = db.transaction('folders', 'readwrite');
    await Promise.all(
      sorted.map((folder, index) => tx.store.put({ ...folder, order: index }))
    );
    await tx.done;
  }
  return sorted.map((folder, index) => ({ ...folder, order: index }));
}

export async function updateFolder(id: string, patch: Partial<Omit<Folder, 'id'>>): Promise<void> {
  const db = await initDB();
  const folder = await db.get('folders', id);
  if (!folder) {
    throw new Error(`Folder with id ${id} not found`);
  }
  const updatedFolder: Folder = {
    ...folder,
    ...patch,
  };
  await db.put('folders', updatedFolder);
}

export async function updateFolderName(id: string, newName: string): Promise<void> {
  return updateFolder(id, { name: newName });
}

export async function reorderFolders(orderedIds: string[]): Promise<void> {
  const db = await initDB();
  const folders = await db.getAll('folders');
  const folderMap = new Map(folders.map(folder => [folder.id, folder]));
  const tx = db.transaction('folders', 'readwrite');
  await Promise.all(
    orderedIds.map((id, index) => {
      const folder = folderMap.get(id);
      return folder ? tx.store.put({ ...folder, order: index }) : Promise.resolve();
    })
  );
  await tx.done;
}

export async function deleteFolder(id: string): Promise<void> {
  const db = await initDB();
  await db.delete('folders', id);
}

export async function getDatasetsByFolderId(folderId: string | null): Promise<Dataset[]> {
  const db = await initDB();
  const allDatasets = await db.getAll('datasets');
  const filtered = folderId === null
    ? allDatasets.filter(ds => !ds.folderId)
    : allDatasets.filter(ds => ds.folderId === folderId);
  return filtered.sort((a, b) => b.createdAt - a.createdAt);
}

// ==================== Data Operations ====================

export async function saveData(datasetId: string, data: DataRow[]): Promise<void> {
  const db = await initDB();
  const tx = db.transaction('data', 'readwrite');
  const store = tx.objectStore('data');

  // 先删除旧数据
  const oldKeys = await store.index('by-dataset').getAllKeys(datasetId);
  for (const key of oldKeys) {
    await store.delete(key);
  }

  // 添加新数据
  for (let i = 0; i < data.length; i++) {
    await store.put({
      ...data[i],
      datasetId,
      id: `${datasetId}-${i}`,
    });
  }

  await tx.done;
  // 数据已整体替换，清除该数据集的行缓存，避免读到旧行
  dataCache.delete(datasetId);
}

export async function getData(datasetId: string): Promise<DataRow[]> {
  // 命中缓存直接返回（调用方请按只读处理该数组）
  const cached = dataCache.get(datasetId);
  if (cached) return cached;

  const db = await initDB();
  const data = await db.getAllFromIndex('data', 'by-dataset', datasetId);
  const rows = data.map(row => {
    const { datasetId, id, ...dataRow } = row;
    return dataRow as DataRow;
  });
  dataCache.set(datasetId, rows);
  return rows;
}

// ==================== CleaningLog Operations ====================

export async function saveCleaningLog(log: Omit<CleaningLog, 'id' | 'timestamp'>): Promise<CleaningLog> {
  const db = await initDB();
  const newLog: CleaningLog = {
    ...log,
    id: uuidv4(),
    timestamp: Date.now(),
  };
  await db.put('cleaningLogs', newLog);
  return newLog;
}

export async function getCleaningLogs(datasetId: string): Promise<CleaningLog[]> {
  const db = await initDB();
  const logs = await db.getAllFromIndex('cleaningLogs', 'by-dataset', datasetId);
  return logs.sort((a, b) => a.timestamp - b.timestamp);
}

// ==================== Chart Operations ====================

export async function saveChart(chart: Omit<ChartConfig, 'id' | 'createdAt'>): Promise<ChartConfig> {
  const db = await initDB();
  const newChart: ChartConfig = {
    ...chart,
    id: uuidv4(),
    createdAt: Date.now(),
  };
  await db.put('charts', newChart);
  return newChart;
}

export async function getCharts(datasetId: string): Promise<ChartConfig[]> {
  const db = await initDB();
  return db.getAllFromIndex('charts', 'by-dataset', datasetId);
}

export async function updateChart(chart: ChartConfig): Promise<void> {
  const db = await initDB();
  await db.put('charts', chart);
}

export async function deleteChart(chartId: string): Promise<void> {
  const db = await initDB();
  await db.delete('charts', chartId);
}

// ==================== Utility ====================

export async function isDBEmpty(): Promise<boolean> {
  const db = await initDB();
  const datasets = await db.getAll('datasets');
  return datasets.length === 0;
}

// ==================== 演示数据预置 ====================

// 写入成功后记录，避免重复灌入
export const PRESET_SEED_KEY = 'preset_seeded_v2';
const PRESET_SEED_LEGACY_KEY = 'preset_seeded_v1';

const PRESET_FOLDER_IDS: Record<'城市' | '农村', string> = {
  城市: 'preset-folder-city',
  农村: 'preset-folder-rural',
};

const PRESET_FOLDER_ORDER: Record<'城市' | '农村', number> = {
  城市: 0,
  农村: 1,
};

// 不绑定文件夹、留在未分类的预置数据集
const PRESET_UNFILED_NAMES = new Set(['城市1', '农村1']);

const PRESET_CREATED_AT = new Date('2026-01-01T00:00:00Z').getTime();

// 预置数据集固定 id，如 城市3 对应 preset-city-3
function presetDatasetId(name: string): string {
  const prefix = name.startsWith('城市') ? 'city' : 'rural';
  return `preset-${prefix}-${name.replace(/\D/g, '')}`;
}

function isPresetName(name: string): boolean {
  return PRESET_DATASETS.some(preset => preset.name === name);
}

// 旧版种子只写入一列，按名称加列数识别，避免误删用户数据
function isLegacyPresetDataset(dataset: Dataset): boolean {
  return isPresetName(dataset.name) && dataset.columns.length <= 1;
}

async function removeLegacyPresetDatasets(): Promise<void> {
  const db = await initDB();
  const datasets = await db.getAll('datasets');
  const legacyDatasets = datasets.filter(isLegacyPresetDataset);
  for (const dataset of legacyDatasets) {
    await deleteDataset(dataset.id);
  }
}

export async function seedPresetData(options: { force?: boolean } = {}): Promise<boolean> {
  const { force = false } = options;

  try {
    const db = await initDB();
    const existing = await db.getAll('datasets');

    // 本地库为空时始终灌入，避免清空 IndexedDB 后因标记残留而永久空白
    if (!force && existing.length > 0) {
      if (localStorage.getItem(PRESET_SEED_KEY)) {
        localStorage.removeItem(PRESET_SEED_LEGACY_KEY);
        return false;
      }

      const hasLegacy = existing.some(isLegacyPresetDataset);
      if (!hasLegacy) {
        localStorage.setItem(PRESET_SEED_KEY, '1');
        localStorage.removeItem(PRESET_SEED_LEGACY_KEY);
        return false;
      }
    }

    // 先清理旧版种子的单列脏数据，用户自己的数据保持不动
    await removeLegacyPresetDatasets();

    const existingFolders = await db.getAll('folders');
    const folderIdMap = new Map<string, string>();
    const foldersToPut: Folder[] = [];

    (['城市', '农村'] as const).forEach(name => {
      const found = existingFolders.find(folder => folder.name === name);
      if (found) {
        folderIdMap.set(name, found.id);
        return;
      }
      const folder: Folder = {
        id: PRESET_FOLDER_IDS[name],
        name,
        createdAt: PRESET_CREATED_AT,
        order: PRESET_FOLDER_ORDER[name],
      };
      folderIdMap.set(name, folder.id);
      foldersToPut.push(folder);
    });

    const foldersTx = db.transaction('folders', 'readwrite');
    await Promise.all(foldersToPut.map(folder => foldersTx.store.put(folder)));
    await foldersTx.done;

    const orderByFolder = new Map<string, number>();
    const datasets: Dataset[] = PRESET_DATASETS.map(preset => {
      const useFolder = !PRESET_UNFILED_NAMES.has(preset.name);
      let folderId: string | undefined;
      let order: number | undefined;
      if (useFolder) {
        folderId = folderIdMap.get(preset.folderName);
        order = orderByFolder.get(preset.folderName) ?? 0;
        orderByFolder.set(preset.folderName, order + 1);
      }
      return {
        id: presetDatasetId(preset.name),
        name: preset.name,
        fileName: preset.fileName,
        fileType: 'xlsx',
        columns: preset.columns,
        rowCount: preset.rowCount,
        tags: ['XLSX'],
        folderId,
        order,
        createdAt: PRESET_CREATED_AT,
        updatedAt: PRESET_CREATED_AT,
      };
    });

    const datasetsTx = db.transaction('datasets', 'readwrite');
    await Promise.all(datasets.map(dataset => datasetsTx.store.put(dataset)));
    await datasetsTx.done;

    const dataRows = PRESET_DATASETS.flatMap(preset => {
      const datasetId = presetDatasetId(preset.name);
      return preset.rows.map((row, index) => ({
        ...row,
        datasetId,
        id: `${datasetId}-${index}`,
      }));
    });

    const dataTx = db.transaction('data', 'readwrite');
    await Promise.all(dataRows.map(row => dataTx.store.put(row)));
    await dataTx.done;

    datasetCache.clear();
    dataCache.clear();
    localStorage.setItem(PRESET_SEED_KEY, '1');
    localStorage.removeItem(PRESET_SEED_LEGACY_KEY);
    return true;
  } catch (err) {
    console.warn('演示数据预置失败，跳过：', err);
    return false;
  }
}
