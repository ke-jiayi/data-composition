use portfolio;

-- 城市4导入确定无误
select count(*) as row_count
from raw_city_4;
select *
from raw_city_4;
-- 城市5导入确定无误
select count(*) as row_count
from raw_city_5;
select *
from raw_city_5;
-- 农村1导入确定无误
select count(*) 
from raw_rural_1;
select *
from raw_rural_1;
-- 农村2导入确定无误
select count(*)
from raw_rural_2;
select *
from raw_rural_2;
-- 农村3导入确定无误
select count(*) 
from raw_rural_3;
select *
from raw_rural_3;
-- 农村4导入确定无误
select count(*) 
from raw_rural_4;
select *
from raw_rural_4;
-- 农村5导入确定无误
select count(*) 
from raw_rural_5;
select *
from raw_rural_5;
show tables;

/*语句学习与回顾*/
SELECT `指标`, `2026年5月` AS may_index
FROM raw_city_1
WHERE `2026年5月` > 100
ORDER BY may_index desc
LIMIT 5;

select `指标`,max(`2025年12月`) as 1_index
from raw_city_2
where `2025年12月`>100
group by `指标`
having max(`2025年12月`) > 100
order by 1_index desc
limit 6;