import { useState, useEffect, useCallback } from 'react';
import type { Dataset, DataRow, CleaningLog, ChartConfig, Folder } from '../utils/db';
import {
  initDB,
  createDataset,
  getDataset,
  getAllDatasets,
  updateDataset,
  deleteDataset,
  saveData,
  getData,
  saveCleaningLog,
  getCleaningLogs,
  saveChart,
  getCharts,
  updateChart,
  deleteChart,
  isDBEmpty,
  createFolder,
  getAllFolders,
  updateFolder,
  updateFolderName,
  deleteFolder,
  reorderFolders,
  reorderDatasets,
  getDatasetsByFolderId,
  seedPresetData,
} from '../utils/db';

type DatabaseOperation = (...args: never[]) => Promise<unknown>;

interface UseDBReturn {
  isLoading: boolean;
  error: Error | null;

  // 数据集操作
  createDataset: (dataset: Omit<Dataset, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Dataset>;
  getDataset: (id: string) => Promise<Dataset | undefined>;
  getAllDatasets: () => Promise<Dataset[]>;
  updateDataset: (dataset: Dataset) => Promise<void>;
  deleteDataset: (id: string) => Promise<void>;
  reorderDatasets: (orderedIds: string[]) => Promise<void>;

  // 文件夹操作
  createFolder: (name: string) => Promise<Folder>;
  getAllFolders: () => Promise<Folder[]>;
  updateFolder: (id: string, patch: Partial<Omit<Folder, 'id'>>) => Promise<void>;
  updateFolderName: (id: string, newName: string) => Promise<void>;
  deleteFolder: (id: string) => Promise<void>;
  reorderFolders: (orderedIds: string[]) => Promise<void>;
  getDatasetsByFolderId: (folderId: string | null) => Promise<Dataset[]>;

  // 数据操作
  saveData: (datasetId: string, data: DataRow[]) => Promise<void>;
  getData: (datasetId: string) => Promise<DataRow[]>;

  // 清洗日志操作
  saveCleaningLog: (log: Omit<CleaningLog, 'id' | 'timestamp'>) => Promise<CleaningLog>;
  getCleaningLogs: (datasetId: string) => Promise<CleaningLog[]>;

  // 图表操作
  saveChart: (chart: Omit<ChartConfig, 'id' | 'createdAt'>) => Promise<ChartConfig>;
  getCharts: (datasetId: string) => Promise<ChartConfig[]>;
  updateChart: (chart: ChartConfig) => Promise<void>;
  deleteChart: (chartId: string) => Promise<void>;

  // 其他
  isDBEmpty: () => Promise<boolean>;

  // 演示数据预置
  seedPresetData: (options?: { force?: boolean }) => Promise<boolean>;
}

export function useDB(): UseDBReturn {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // 初始化数据库
  useEffect(() => {
    initDB()
      .then(() => setIsLoading(false))
      .catch((err) => {
        setError(err instanceof Error ? err : new Error(String(err)));
        setIsLoading(false);
      });
  }, []);

  // 包装所有数据库操作，添加错误处理
  const wrapOperation = useCallback(<T extends DatabaseOperation>(operation: T): T => {
    return (async (...args: Parameters<T>) => {
      try {
        return await operation(...args);
      } catch (err) {
        setError(err instanceof Error ? err : new Error(String(err)));
        throw err;
      }
    }) as T;
  }, []);

  return {
    isLoading,
    error,

    // 数据集操作
    createDataset: wrapOperation(createDataset),
    getDataset: wrapOperation(getDataset),
    getAllDatasets: wrapOperation(getAllDatasets),
    updateDataset: wrapOperation(updateDataset),
    deleteDataset: wrapOperation(deleteDataset),
    reorderDatasets: wrapOperation(reorderDatasets),

    // 文件夹操作
    createFolder: wrapOperation(createFolder),
    getAllFolders: wrapOperation(getAllFolders),
    updateFolder: wrapOperation(updateFolder),
    updateFolderName: wrapOperation(updateFolderName),
    deleteFolder: wrapOperation(deleteFolder),
    reorderFolders: wrapOperation(reorderFolders),
    getDatasetsByFolderId: wrapOperation(getDatasetsByFolderId),

    // 数据操作
    saveData: wrapOperation(saveData),
    getData: wrapOperation(getData),

    // 清洗日志操作
    saveCleaningLog: wrapOperation(saveCleaningLog),
    getCleaningLogs: wrapOperation(getCleaningLogs),

    // 图表操作
    saveChart: wrapOperation(saveChart),
    getCharts: wrapOperation(getCharts),
    updateChart: wrapOperation(updateChart),
    deleteChart: wrapOperation(deleteChart),

    // 其他
    isDBEmpty: wrapOperation(isDBEmpty),

    // 演示数据预置
    seedPresetData: wrapOperation(seedPresetData),
  };
}
