export interface SqlCase {
  id: string;
  title: string;
  businessQuestion: string;
  sql: string;
  insight: string;
  image?: string;
  tags?: string[];
}

export const sqlCases: SqlCase[] = [];
