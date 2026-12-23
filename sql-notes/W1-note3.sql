use portfolio;

select `指标`,`2026年5月`as row_id
from raw_rural_5
where `指标` like '%鲜果%'
order by row_id desc
limit 6;


/*找好用的数据*/
USE portfolio;

DROP TABLE IF EXISTS demo_sales;

CREATE TABLE demo_sales (
    id INT PRIMARY KEY,
    region VARCHAR(30),
    category VARCHAR(50),
    ym VARCHAR(10),        
    amount DOUBLE,
    status VARCHAR(20)
);

INSERT INTO demo_sales (id, region, category, ym, amount, status) VALUES
(1, 'Shenzhen', 'Food', '2026-05', 101.5, 'active'),
(2, 'Shenzhen', 'Food', '2026-04', 99.2, 'active'),
(3, 'Shenzhen', 'Transport', '2026-05', 105.3, 'active'),
(4, 'Shenzhen', 'Housing', '2026-05', 98.8, 'inactive'),
(5, 'Guangzhou', 'Food', '2026-05', 100.2, 'active'),
(6, 'Guangzhou', 'Transport', '2026-05', 96.6, 'active'),
(7, 'Beijing', 'Food', '2026-05', 102.1, 'active'),
(8, 'Beijing', 'Housing', '2026-05', 99.9, 'active'),
(9, '上海', '食品烟酒', '2026-05', 101.3, 'active'),
(10, '上海', '交通通信', '2026-05', 105.3, 'active'),
(11, '深圳', '食品烟酒', '2026-05', 99.2, 'inactive'),
(12, '广州', '居住', '2026-05', 98.8, 'active');

SELECT * FROM demo_sales;
-- 模糊查询like %，_
select id,region,category,amount
from demo_sales
where region like '%shenzhen%'
order by amount desc 
limit 2;

-- 精准查询
select category,ym
from demo_sales
where category = 'Food'
order by ym
limit 5;

select region as `城市`,status,max(amount)
from demo_sales
group by `城市`,status
having max(amount)>100
order by max(amount)
limit 2;

SELECT * FROM demo_sales;

select region,category,avg(amount)
from demo_sales
where category like '%oo%'
group by region,category
having avg(amount)>80
order by avg(amount) desc
limit 5

select region,category,avg(amount)
from demo_sales
where category like '%oo%'
group by region,category
having avg(amount)>100.2

SELECT * FROM demo_sales;

/*查出 amount > 100 的记录，只显示 id、region、amount 三列，按 amount 从高到低排序，只取前 3 条。*/
select id,region,amount
from demo_sales
order by amount desc
limit 3;
-- 少了where amount > 100

/*查出 region 是 Shenzhen 且 status 是 active 的所有记录，显示全部列。*/
select region,status
from demo_sales
where region = 'shenzhen' and status = 'active'
-- 应该是select *

/*查出 category 里包含中文 “食品” 的所有记录，按 amount 从小到大排序。*/
select category,amount
from demo_sales
where category like '%食品%'
order by amount;

/*按 region 分组，统计每个城市：
一共有多少条记录（别名 cnt）
最高金额是多少（别名 max_amt）
显示城市、cnt、max_amt，并按最高金额从高到低排序。*/
select region,count(*) as cnt,max(amount) as max_amt
from demo_sales
group by region
order by max_amt desc;

/*只看 status = 'active' 的行，按 category 分组，算每个类别的平均金额（别名 avg_amt），只保留平均金额 > 100 的类别，最后按平均金额从高到低排序。*/
select category, avg(amount) as avg_amt, status
from demo_sales
where status = 'active'
group by category
having avg_amt > 100
order by avg_amt desc;
/*去掉status*/


/*SELECT region, amount AS amt
FROM demo_sales
WHERE amt > 100
ORDER BY amt DESC;*/

SELECT region, amount AS amt
FROM demo_sales
WHERE amount > 100
ORDER BY amt DESC;
-- 解：where得用原始列名，它在select前