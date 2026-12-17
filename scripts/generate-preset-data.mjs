// 演示数据生成脚本：读取 seed-data/ 下 10 个 CPI Excel（表头在第 3 行），
// 生成随应用打包的静态预置数据模块 src/data/presetDatasets.ts。
// 用法：npm run gen:preset
import xlsxModule from 'xlsx';

// xlsx 是 CommonJS 包，ESM 下需要兼容 default 导出
const XLSX = xlsxModule.default ?? xlsxModule;
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const SEED_DIR = resolve(process.cwd(), 'seed-data');
const OUT_FILE = resolve(process.cwd(), 'src/data/presetDatasets.ts');

// 固定顺序：城市1-5、农村1-5，分别归入「城市」「农村」
const SOURCES = [
  ...Array.from({ length: 5 }, (_, i) => ({ name: `城市${i + 1}`, folderName: '城市' })),
  ...Array.from({ length: 5 }, (_, i) => ({ name: `农村${i + 1}`, folderName: '农村' })),
];

const HEADER_ROW_INDEX = 2; // 第 3 行是表头

function normalizeCell(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'boolean') return value;
  const text = String(value).trim();
  if (text === '') return null;
  // 数值单元格（如 "101.3"）转 number，便于图表直接计算
  const numeric = Number(text.replace(/,/g, ''));
  if (!Number.isNaN(numeric) && /^-?[\d,]+(\.\d+)?$/.test(text)) return numeric;
  return text;
}

function parseWorkbook(filePath) {
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) throw new Error(`${filePath} 没有工作表`);
  const sheet = workbook.Sheets[sheetName];
  const matrix = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: null, raw: true });

  const headerRow = matrix[HEADER_ROW_INDEX] ?? [];
  const headers = headerRow.map((cell) => (cell === null || cell === undefined ? '' : String(cell).trim()));

  // 去掉尾部空列，保留中间空列占位（按索引对齐数据）
  let lastColumnIndex = -1;
  headers.forEach((header, index) => {
    if (header !== '') lastColumnIndex = index;
  });

  const columns = headers.slice(0, lastColumnIndex + 1).filter((header) => header !== '');
  const rows = [];

  for (let i = HEADER_ROW_INDEX + 1; i < matrix.length; i++) {
    const rawRow = matrix[i] ?? [];
    // 跳过表尾脚注行（如「注：…」「数据来源：国家统计局」）
    const firstCell = rawRow.find((cell) => cell !== null && cell !== undefined && String(cell).trim() !== '');
    if (firstCell !== undefined && /^(注[:：]|数据来源[:：]|资料来源[:：])/.test(String(firstCell).trim())) continue;

    const row = {};
    let hasValue = false;
    headers.slice(0, lastColumnIndex + 1).forEach((header, index) => {
      if (!header) return;
      const value = normalizeCell(rawRow[index]);
      if (value !== null) hasValue = true;
      row[header] = value;
    });
    if (hasValue) rows.push(row);
  }

  if (columns.length === 0) throw new Error(`${filePath} 第 3 行没有表头`);
  if (rows.length === 0) throw new Error(`${filePath} 没有数据行`);

  return { columns, rows };
}

function buildModule() {
  const datasets = SOURCES.map(({ name, folderName }) => {
    const fileName = `${name}.xlsx`;
    const { columns, rows } = parseWorkbook(resolve(SEED_DIR, fileName));
    console.log(`${name}: ${rows.length} 行 × ${columns.length} 列`);
    return { name, fileName, folderName, columns, rows, rowCount: rows.length };
  });

  const body = JSON.stringify(datasets, null, 2);
  return `// 本文件由 scripts/generate-preset-data.mjs 自动生成，请勿手动修改。
// 数据来源：seed-data/城市1-5.xlsx、seed-data/农村1-5.xlsx（表头在第 3 行）。

export interface PresetDataset {
  name: string;
  fileName: string;
  folderName: '城市' | '农村';
  columns: string[];
  rows: Array<Record<string, string | number | boolean | null>>;
  rowCount: number;
}

export const PRESET_DATASETS: PresetDataset[] = ${body};
`;
}

const moduleSource = buildModule();
mkdirSync(dirname(OUT_FILE), { recursive: true });
writeFileSync(OUT_FILE, moduleSource, 'utf8');
console.log(`已生成 ${OUT_FILE}`);
