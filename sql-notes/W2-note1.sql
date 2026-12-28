USE portfolio;
SHOW TABLES;

/*在 demo_sales 里查：
status = 'active' 且 amount >= 100
只显示 region, category, amount
把 amount 起别名 amt
按 amt 从高到低排序
只取前 3 条*/
select region,category,amount as amt
from demo_sales
where status= 'active' and amount >=100
order by amt desc
limit 3;

/*在 demo_sales 里查 category 包含 Food 的记录，显示 id, category, amount，只取前 3 条。
再补一句：如果查 category 包含中文“食品”，LIKE 怎么写？*/
select id,category,amount
from demo_sales 
where category like '%food%'
limit 3;

select id,category,amount
from demo_sales 
where category like '%食品%'
limit 3;


/*在 demo_nulls 里，用一条 SQL 同时查出：
总行数，别名 count_all
amount 非空行数，别名 count_amount
平均金额，别名 avg_amount
再用一句话解释：为什么 count_all 和 count_amount 不一样？*/
select count(*) as count_all,count(amount) as count_amount,avg(amount) as avg_amount
from demo_nulls;
-- 只有count(*)是包含null值的，其他的一律都是不包含null值的。


/*在 demo_sales 里，按 region 分组，统计：
每个城市记录数，别名 cnt
每个城市最高金额，别名 max_amt
只保留 cnt >= 2 的城市
按 max_amt 从高到低排*/
SELECT * FROM demo_sales;
select region,count(*) as cnt, max(amount) as max_amt
from demo_sales
group by region
having count(*) >=2
order by max_amt desc;


/*SELECT category, status, AVG(amount) AS avg_amt
FROM demo_sales
GROUP BY category;*/
SELECT category, status, AVG(amount) AS avg_amt
FROM demo_sales
GROUP BY category,status;


/*SELECT region, SUM(amount) AS total_amount
FROM demo_sales;*/
SELECT region, SUM(amount) AS total_amount
FROM demo_sales
group by region;


/*SELECT region, amount AS amt
FROM demo_sales
WHERE amt > 100;*/
SELECT region, amount AS amt
FROM demo_sales
WHERE amount > 100;


/*在 raw_city_1 里：
查 指标 包含“食品”的记录
显示 指标 和 2026年5月，给 2026年5月 起别名 may_index
按 may_index 从高到低排序
取前 2 条*/
select `指标`,`2026年5月` as may_index
from raw_city_1
where `指标` like '%食品%'
order by may_index desc
limit 2;

select * from raw_city_1;


/*不用写代码，用大白话答：
SQL 的书写顺序和执行顺序分别是什么？
反引号 ` 和单引号 ' 分别包什么？
COUNT(*) 和 COUNT(列) 有什么区别？
WHERE 和 HAVING 分别筛什么？谁不能用 SELECT 别名？*/
-- 书写顺序：select --from--where--group by--having--order by limit
-- 执行顺序: from--where--group by--having--select--order by--limit
-- 反引号包列名，表名，别名；单引号包字符串，中文英文日期
-- count(*)包含null值，count(列)不包含null值
-- where筛选分组前的数据，having筛选分组后的数据，where不能用别名


/*在 demo_nulls 里：
查出 amount 是 NULL 的记录
再查出 amount 不是 NULL 的记录
注意不要写 = NULL。*/
select *from demo_nulls;

select amount
from demo_nulls
where amount is null;

select amount
from demo_nulls
where amount is not null;

-- 学习W2 --
select * from demo_sales;
/*不去重*/
SELECT id, region, category, ym, amount, status
FROM demo_sales
UNION ALL
SELECT id, region, category, ym, amount, status
FROM demo_sales;

/*去重*/
SELECT id, region, category, ym, amount, status
FROM demo_sales
UNION
SELECT id, region, category, ym, amount, status
FROM demo_sales;

SELECT region, category FROM demo_sales
UNION ALL
SELECT region, category FROM demo_sales;

SELECT region, category FROM demo_sales
UNION
SELECT region, category FROM demo_sales;

-- 看列名
select * from raw_city_1;
-- 建长表
CREATE TABLE IF NOT EXISTS cpi_long (
  region VARCHAR(20),
  ym VARCHAR(20),
  category VARCHAR(50),
  cpi_index DOUBLE,
  source_table VARCHAR(50)
);
-- 练习时用的，删除前面导入的数据
TRUNCATE TABLE cpi_long;
-- 插入数据
INSERT INTO cpi_long (region, ym, category, cpi_index, source_table)
SELECT '城市' AS region, '2026年5月' AS ym, `指标` AS category, `2026年5月` AS cpi_index, 'raw_city_1' AS source_table
FROM raw_city_1
UNION ALL
SELECT '城市', '2026年4月', `指标`, `2026年4月`, 'raw_city_1'
FROM raw_city_1
UNION ALL
SELECT '城市', '2026年3月', `指标`, `2026年3月`, 'raw_city_1'
FROM raw_city_1
UNION ALL
SELECT '城市', '2026年2月', `指标`, `2026年2月`, 'raw_city_1'
FROM raw_city_1
UNION ALL
SELECT '城市', '2026年1月', `指标`, `2026年1月`, 'raw_city_1'
FROM raw_city_1;

SELECT * FROM cpi_long LIMIT 15;
-- 看一共多少行
SELECT COUNT(*) AS cnt
FROM cpi_long
WHERE source_table = 'raw_city_1';
-- 看一个月份有多少行
SELECT ym, COUNT(*) AS cnt
FROM cpi_long
WHERE source_table = 'raw_city_1'
GROUP BY ym
ORDER BY ym;

USE portfolio;
DESC raw_city_2;

SELECT COUNT(*) AS raw_rows FROM raw_city_2;

insert into cpi_long(region,ym,category,cpi_index,source_table)
select '城市','2025年12月',`指标`,`2025年12月`,'raw_city_2'
from raw_city_2
union all
select '城市','2025年11月',`指标`,`2025年11月`,'raw_city_2'
from raw_city_2
union all
select '城市','2025年10月',`指标`,`2025年10月`,'raw_city_2'
from raw_city_2
union all
select '城市','2025年9月',`指标`,`2025年9月`,'raw_city_2'
from raw_city_2
union all
select '城市','2025年8月',`指标`,`2025年8月`,'raw_city_2'
from raw_city_2
union all
select '城市','2025年7月',`指标`,`2025年7月`,'raw_city_2'
from raw_city_2
union all
select '城市','2025年6月',`指标`,`2025年6月`,'raw_city_2'
from raw_city_2
union all
select '城市','2025年5月',`指标`,`2025年5月`,'raw_city_2'
from raw_city_2
union all
select '城市','2025年4月',`指标`,`2025年4月`,'raw_city_2'
from raw_city_2;

select * from cpi_long
where source_table = 'raw_city_2';

select ym, count(*)
from cpi_long
where source_table = 'raw_city_2'
group by ym
order by ym desc;

