import { Layout } from '../components/Layout';

const PROFILE = {
  name: '柯家仪',
  identity: '2027 届商务数据与应用专业毕业生，就读于广东科学技术职业学院。',
  target: '数据分析 / 商务数据分析相关岗位',
  github: 'https://github.com/ke-jiayi',
  email: '2964216837@qq.com',
};

const MAIL_HREF = `mailto:${PROFILE.email}?subject=${encodeURIComponent('数据分析岗位应聘咨询')}&body=${encodeURIComponent('您好，我在作品集网站看到您的联系方式，想进一步沟通。')}`;

const CASES = [
  {
    metric: '10 组',
    text: '国家统计局城乡 CPI 数据清洗与长表转换，输出 4 组城乡对比分析。',
  },
  {
    metric: '10 组',
    text: '城乡 CPI 数据使用 pandas + matplotlib 完成清洗与可视化，产出可复现的深色科技风图表。',
  },
  {
    metric: '10 个',
    text: '独立开发本数据分析作品集网站，内置演示数据集，支持 CSV / Excel 导入、清洗、对比分析与 IndexedDB 本地存储。',
  },
];

const SKILLS = ['Python', 'pandas', 'matplotlib', 'SQL', 'Excel', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Git'];

const cardClass =
  'bg-white dark:bg-[#26262C] rounded-lg border border-gray-200 dark:border-[#3A3A44] shadow-sm dark:shadow-[0_2px_12px_rgba(0,0,0,0.4)] p-4 md:p-5';

const headingClass = 'flex items-center text-2xl font-semibold text-gray-900 dark:text-[#E2E8F0] mb-3';

const iconClass =
  'w-7 h-7 text-2xl flex-shrink-0 inline-flex items-center justify-center mr-3 text-[#00B4D8] dark:text-[#6BC5E8]';

const bodyClass = 'text-lg text-gray-600 dark:text-purple-200/70 leading-8';

export function AboutPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-cyan-300 dark:drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]">
            关于我
          </h1>
        </div>

        <div className="space-y-3 md:space-y-4">
          {/* 我是谁 + 求职意向 */}
          <section className={cardClass}>
            <h2 className={headingClass}>
              <i className={`ri-user-3-fill ${iconClass}`}></i>
              我是谁
            </h2>
            <div className="space-y-3">
              <p className="text-2xl font-semibold text-gray-900 dark:text-[#E2E8F0]">{PROFILE.name}</p>
              <p className={bodyClass}>{PROFILE.identity}</p>
              <p className={bodyClass}>
                求职方向：
                <span className="font-medium text-[#00B4D8] dark:text-[#6BC5E8]">{PROFILE.target}</span>
              </p>
            </div>
          </section>

          {/* 我做过什么 */}
          <section className={cardClass}>
            <h2 className={headingClass}>
              <i className={`ri-briefcase-4-fill ${iconClass}`}></i>
              我做过什么
            </h2>
            <ul className="space-y-3">
              {CASES.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <span className="shrink-0 font-mono text-lg md:text-xl font-bold text-[#00B4D8] dark:text-[#6BC5E8]">
                    {item.metric}
                  </span>
                  <p className={`${bodyClass} flex-1`}>{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* 技能与联系方式 */}
          <section className={cardClass}>
            <h2 className={headingClass}>
              <i className={`ri-contacts-fill ${iconClass}`}></i>
              技能与联系方式
            </h2>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full text-base border bg-cyan-50 border-cyan-200 text-cyan-700 dark:bg-cyan-500/10 dark:border-cyan-400/30 dark:text-cyan-200"
                >
                  {skill}
                </span>
              ))}
            </div>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-lg text-cyan-700 dark:text-cyan-300 hover:underline transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  GitHub：{PROFILE.github}
                </a>
              </li>
              <li>
                <a
                  href={MAIL_HREF}
                  className="inline-flex items-center gap-2 text-lg text-cyan-700 dark:text-cyan-300 hover:underline transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  邮箱：{PROFILE.email}
                </a>
                <span className="mt-1 block text-base text-gray-700 dark:text-[#E2E8F0] select-all">或直接复制：{PROFILE.email}</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </Layout>
  );
}
