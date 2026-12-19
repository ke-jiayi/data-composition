import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { sqlCases } from '../data/sqlCases';

export function SqlPage() {
  const [preview, setPreview] = useState<string | null>(null);

  // 无案例时不提供入口
  if (sqlCases.length === 0) {
    return <Navigate to="/home" replace />;
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <Link
          to="/home"
          className="inline-flex items-center rounded-[2px] border border-border px-3.5 py-1.5 text-[15px] text-accent transition-colors hover:border-border-strong"
        >
          ← 返回首页
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-text">
          <i className="ri-database-2-line mr-2 text-accent"></i>
          SQL 查询实战
        </h1>
        <p className="mt-1 text-sm text-text-muted">业务问题、SQL 查询与结论的完整过程</p>

        <div className="space-y-4 mt-4">
          {sqlCases.map((c) => (
            <article key={c.id} className="rounded-[2px] border border-border bg-surface p-4 md:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-semibold text-text">{c.title}</h2>
                {c.tags && c.tags.length > 0 &&
                  c.tags.map((tag) => (
                    <span key={tag} className="rounded-[2px] border border-border px-2 py-0.5 text-xs text-text-muted">
                      {tag}
                    </span>
                  ))}
              </div>

              <p className="mt-3 text-xs uppercase tracking-[0.08em] text-text-muted">业务问题</p>
              <p className="mt-1 text-base text-text-secondary">{c.businessQuestion}</p>

              <p className="mt-3 text-xs uppercase tracking-[0.08em] text-text-muted">SQL 查询</p>
              <pre className="mt-2 rounded-[2px] border border-border bg-surface-2 p-4 font-mono text-sm leading-relaxed text-text whitespace-pre-wrap break-words">{c.sql}</pre>

              <p className="mt-3 text-xs uppercase tracking-[0.08em] text-text-muted">查询结论</p>
              <p className="mt-1 text-base text-text-secondary">{c.insight}</p>

              {c.image && (
                <button
                  type="button"
                  onClick={() => setPreview(c.image!)}
                  className="group mt-4 block w-full border border-border rounded-[2px] overflow-hidden transition-colors hover:border-border-strong"
                >
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="w-full max-h-[420px] object-contain bg-surface-2"
                  />
                </button>
              )}
            </article>
          ))}
        </div>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 cursor-zoom-out"
          onClick={() => setPreview(null)}
        >
          <img src={preview} alt="SQL 案例截图" className="max-h-full max-w-full object-contain" />
        </div>
      )}
    </Layout>
  );
}
