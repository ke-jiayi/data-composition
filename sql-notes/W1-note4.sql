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
/*查 region = 'Shenzhen' 且 amount > 100 的记录，显示 region, category, amount，按金额从高到低*/
select region,category,amount
from demo_sales 
where region = 'shenzhen' and amount > 100
order by amount desc;
/*查 category 里包含 Food 的记录，显示 id, category, amount，只取前 3 条*/
select id,category,amount
from demo_sales
where category like '%food%'
limit 3;
/*按 status 分组，统计每组有多少条记录（别名 cnt）和平均金额（别名 avg_amt）*/
select status,count(*) as cnt, avg(amount) as avg_amt
from demo_sales
group by status;
/*SELECT region, SUM(amount) AS total_amount
FROM demo_sales;*/
SELECT region, SUM(amount) AS total_amount
FROM demo_sales
group by region;

-- 回顾结束

USE portfolio;

DROP TABLE IF EXISTS demo_nulls;

CREATE TABLE demo_nulls (
    id INT PRIMARY KEY,
    city VARCHAR(20),
    amount DOUBLE
);

INSERT INTO demo_nulls (id, city, amount) VALUES
(1, 'Shenzhen', 100),
(2, 'Shenzhen', NULL),
(3, 'Shenzhen', 200),
(4, 'Guangzhou', NULL),
(5, 'Guangzhou', 80),
(6, 'Beijing', 120);

SELECT COUNT(*) AS count_all,
       COUNT(amount) AS count_amount,
       AVG(amount) AS avg_amount
FROM demo_nulls;

SELECT city,
       COUNT(*) AS count_all,
       COUNT(amount) AS count_amount,
       AVG(amount) AS avg_amount
FROM demo_nulls
GROUP BY city;

drop table if exists demo_may;

show tables