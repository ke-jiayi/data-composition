import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';

type ComparisonKey = 'city1' | 'city2' | 'city3' | 'city4' | 'city5';

const COMPARISON_DATA = {
  city1: {
    title: '城市1 vs 农村1',
    leftImage: '/images/城乡1_对比图.png',
    leftDesc: '交通通信类城乡均破105，食品类均低于100，体现宏观通胀共性。',
    rightImage: '/images/城乡1_WorkBuddy对比图.png',
    rightDesc: '1-5月城乡总指数走势高度一致，农村总指数略微低于城市。',
    insights: [
      '交通通信类涨幅领跑：城乡两地该类指数均突破105，说明成本上涨是普遍趋势。',
      '食品烟酒类城乡倒挂：城市食品类指数99.2，农村98.8，均低于荣枯线。',
      '其他服务类差异显著：城市110.0高于农村109.7，城市服务消费价格压力更大。',
    ],
  },
  city2: {
    title: '城市2 vs 农村2',
    leftImage: '/images/城乡2_对比图.png',
    leftDesc: '其他用品及服务类城乡双双领涨（城市117.8、农村115.4），交通通信类城乡同处100以下，呈现「服务涨、交通跌」的结构性分化。',
    rightImage: '/images/城乡2_WorkBuddy对比图.png',
    rightDesc: '城乡总指数全年围绕荣枯线100窄幅震荡，农村整体略低于城市，年末随食品价格回暖同步回升。',
    insights: [
      '其他用品及服务类城乡同步冲高：城市由2025年4月106.7升至12月117.8，累计上涨11.1个百分点；农村由年初106.1升至115.4，均为各自涨幅最大的分类，服务类成本上行是城乡共同趋势。',
      '交通通信类是城乡唯一稳定低于100的类别：城市12月97.4且全年未曾回到荣枯线以上，农村全年在96–98区间徘徊，反映通信资费与油价下行对城乡的普遍影响。',
      '食品烟酒类走势同频但节奏错位：城市呈V型（5月100.4→9月97.6→12月101.0），农村8月触底96.9后12月重回100上方，农村见底更早、反弹幅度更小。',
    ],
  },
  city3: {
    title: '城市3 vs 农村3',
    leftImage: '/images/城乡3_对比图.png',
    leftDesc: '城乡均以食品烟酒类为年内最大波动源：农村该类自年中高点113.5回落至年底101.0，城市同类同步走低；交通通信类城乡同处低位。',
    rightImage: '/images/城乡3_WorkBuddy对比图.png',
    rightDesc: '城乡总指数全年走势基本同步，食品价格回落主导下半年方向，城乡差距整体收窄。',
    insights: [
      '食品烟酒类是城乡共同的最大波动源：农村该类从年中高点113.5跌至年底101.0，累计回落12.5个百分点，城市同类同步走低，是拖累总指数的首要因素。',
      '交通通信类持续低位运行：农村该类全年维持在95–97区间，城乡均明显低于100荣枯线，反映交通与通信成本同步下行。',
      '医疗保健类逆势微涨：在多数品类回落的情况下，农村医疗保健类稳定在102左右，刚需消费价格保持刚性，是城乡共同的「稳定项」。',
    ],
  },
  city4: {
    title: '城市4 vs 农村4',
    leftImage: '/images/城乡4_对比图.png',
    leftDesc: '分类走势高度同频：烟酒及用品类城乡同步领涨（农村104.2，居各分类之首），交通和通讯类城乡均低于100。',
    rightImage: '/images/城乡4_WorkBuddy对比图.png',
    rightDesc: '单月截面数据对比，城乡分类排序基本一致，价差主要出现在服务与居住相关项。',
    insights: [
      '烟酒及用品类领涨：农村该类指数104.2居各分类之首，城市同类同样处于高位，价格上行压力在城乡表现一致。',
      '交通和通讯类是唯一明显低于荣枯线的类别：农村98.5，城乡同步下行，交通通讯成本回落特征明确。',
      '居住类平稳偏弱：农村居住类99.5略低于100，城市居住类同样缺乏上行动力，住房相关成本未成为涨价推手。',
    ],
  },
  city5: {
    title: '城市5 vs 农村5',
    leftImage: '/images/城乡5_对比图.png',
    leftDesc: '食品内部剧烈分化：鲜菜类城乡均走出「暴涨—回落」过山车（城市年内最高118.1、最低84.8），畜肉类城乡长期低位。',
    rightImage: '/images/城乡5_WorkBuddy对比图.png',
    rightDesc: '城乡总指数走势高度一致，食品价格大起大落主导方向，畜肉类持续拖累城乡总指数。',
    insights: [
      '鲜菜类呈现过山车行情：城市年内最高118.1、最低84.8，农村则从84.9冲高至118.8，季节与气候扰动是城乡食品价格最大的不稳定源。',
      '畜肉类长期低位拖累：城市2026年5月仅93.1，农村全年多数月份低于95，城乡同步承压，是食品类指数的主要拖累项。',
      '蛋类与粮食类形成两端对照：蛋类从农村年初86.0一路升至107.7，波动剧烈；粮食类则在98.5–99.8的极窄区间运行，城乡刚性需求支撑明显。',
    ],
  }
} as const;

export function ComparisonPage() {
  const [selectedKey, setSelectedKey] = useState<ComparisonKey>('city1');
  const [chartError, setChartError] = useState(false);
  const [trendError, setTrendError] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const data = COMPARISON_DATA[selectedKey];

  useEffect(() => {
    setChartError(false);
    setTrendError(false);
  }, [selectedKey]);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        {/* 顶部区域 */}
        <div className="flex flex-col gap-3 md:grid md:grid-cols-[auto_1fr_auto] md:items-center mb-4">
          <div className="min-w-0">
            <Link
              to="/home"
              className="inline-flex items-center text-sm md:text-base transition-all px-3 py-1.5 rounded-lg border border-purple-500/40 bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-400/60 text-purple-700 dark:text-[#B084DC]"
            >
              ← 返回首页
            </Link>
          </div>

          <div className="min-w-0">
            <h1 className="text-xl md:text-2xl font-bold text-[#00B4D8] dark:text-[#6BC5E8] dark:drop-shadow-[0_0_15px_rgba(34,211,238,0.4)] text-center">
              {data.title}
            </h1>
            <div className="mt-2 mx-auto w-24 h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-sky-500 rounded-full" />
          </div>

          {/* 对比组切换 */}
          <div className="md:justify-self-end">
            <select
              value={selectedKey}
              onChange={(e) => setSelectedKey(e.target.value as ComparisonKey)}
              aria-label="选择对比组"
              className="px-3 py-2 pr-9 rounded-lg bg-white dark:bg-[#1E1E24] text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 text-sm focus:outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-500/30 transition-colors cursor-pointer"
            >
              <option value="city1">城市1 vs 农村1</option>
              <option value="city2">城市2 vs 农村2</option>
              <option value="city3">城市3 vs 农村3</option>
              <option value="city4">城市4 vs 农村4</option>
              <option value="city5">城市5 vs 农村5</option>
            </select>
          </div>
        </div>

        <div key={selectedKey} className="animate-fade-in">
          {/* 主体展示区 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4 items-stretch">
            {/* 左栏：各分类指数对比 */}
            <div className="h-full flex flex-col bg-white dark:bg-[#26262C] rounded-lg border border-gray-200 dark:border-[#3A3A44] shadow-sm dark:shadow-[0_2px_12px_rgba(0,0,0,0.4)] p-3 md:p-4">
              <h2 className="flex shrink-0 items-center text-base md:text-lg font-semibold text-gray-900 dark:text-[#E2E8F0] mb-3">
                <span className="w-1 h-5 bg-gradient-to-b from-cyan-500 to-purple-500 rounded-full inline-block mr-2" />
                各分类指数对比
              </h2>
              <div className="w-full aspect-[16/10] bg-[#0B1220] rounded-lg overflow-hidden flex items-center justify-center">
                {chartError ? (
                  <p className="flex items-center justify-center w-full h-full text-sm md:text-base text-gray-500 dark:text-[#9CA3AF]">暂无图表</p>
                ) : (
                  <img
                    src={data.leftImage}
                    alt={`${data.title} 各分类指数城乡对比图`}
                    className="max-h-full max-w-full object-contain cursor-zoom-in transition hover:brightness-110"
                    onClick={() => setPreviewImage(data.leftImage)}
                    onError={() => setChartError(true)}
                  />
                )}
              </div>
              <p className="shrink-0 text-sm md:text-base text-gray-600 dark:text-purple-200/70 mt-4">
                {data.leftDesc}
              </p>
            </div>

            {/* 右栏：总指数趋势对比 */}
            <div className="h-full flex flex-col bg-white dark:bg-[#26262C] rounded-lg border border-gray-200 dark:border-[#3A3A44] shadow-sm dark:shadow-[0_2px_12px_rgba(0,0,0,0.4)] p-3 md:p-4">
              <h2 className="flex shrink-0 items-center text-base md:text-lg font-semibold text-gray-900 dark:text-[#E2E8F0] mb-3">
                <span className="w-1 h-5 bg-gradient-to-b from-cyan-500 to-purple-500 rounded-full inline-block mr-2" />
                总指数趋势对比
              </h2>
              <div className="w-full aspect-[16/10] bg-[#0B1220] rounded-lg overflow-hidden flex items-center justify-center">
                {trendError ? (
                  <p className="flex items-center justify-center w-full h-full text-sm md:text-base text-gray-500 dark:text-[#9CA3AF]">暂无图表</p>
                ) : (
                  <img
                    src={data.rightImage}
                    alt={`${data.title} 城乡总指数趋势对比图`}
                    className="max-h-full max-w-full object-contain cursor-zoom-in transition hover:brightness-110"
                    onClick={() => setPreviewImage(data.rightImage)}
                    onError={() => setTrendError(true)}
                  />
                )}
              </div>
              <p className="shrink-0 text-sm md:text-base text-gray-600 dark:text-purple-200/70 mt-4">
                {data.rightDesc}
              </p>
            </div>
          </div>

          {/* 底部结论区 */}
          <div className="mt-6 bg-white dark:bg-[#26262C] rounded-lg border border-gray-200 dark:border-[#3A3A44] shadow-sm dark:shadow-[0_2px_12px_rgba(0,0,0,0.4)] p-3 md:p-4">
            <h2 className="flex items-center text-base md:text-lg font-semibold text-gray-900 dark:text-[#E2E8F0] mb-3">
              <span className="w-1 h-5 bg-gradient-to-b from-cyan-500 to-purple-500 rounded-full inline-block mr-2" />
              核心数据洞察
            </h2>
            <div className="mb-3 w-full h-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-sky-500 rounded-full" />
            <ul className="space-y-2">
              {data.insights.map((insight, index) => (
                <li key={`${selectedKey}-${index}`} className="flex items-start gap-2">
                  <span className="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-purple-500/15 text-purple-700 dark:text-[#B084DC] text-xs font-medium flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span className="text-sm md:text-base text-gray-600 dark:text-purple-200/70 leading-relaxed">
                    {insight}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {previewImage && (
          <div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center backdrop-blur-sm cursor-zoom-out"
            onClick={() => setPreviewImage(null)}
          >
            <img
              src={previewImage}
              alt="全屏预览"
              className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg"
              onClick={() => setPreviewImage(null)}
            />
          </div>
        )}
      </div>
    </Layout>
  );
}
