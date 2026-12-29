use portfolio;
-- 城市3
select count(*) from raw_city_3;
desc raw_city_3;

insert into cpi_long (region,ym,category,cpi_index,source_table)
select '城市','2020年12月',`指标`,`2020年12月`,'raw_city_3'
from raw_city_3
union all
select '城市','2020年11月',`指标`,`2020年11月`,'raw_city_3'
from raw_city_3
union all
select '城市','2020年10月',`指标`,`2020年10月`,'raw_city_3'
from raw_city_3
union all
select '城市','2020年9月',`指标`,`2020年9月`,'raw_city_3'
from raw_city_3
union all
select '城市','2020年8月',`指标`,`2020年8月`,'raw_city_3'
from raw_city_3
union all
select '城市','2020年7月',`指标`,`2020年7月`,'raw_city_3'
from raw_city_3
union all
select '城市','2020年6月',`指标`,`2020年6月`,'raw_city_3'
from raw_city_3
union all
select '城市','2020年5月',`指标`,`2020年5月`,'raw_city_3'
from raw_city_3
union all
select '城市','2020年4月',`指标`,`2020年4月`,'raw_city_3'
from raw_city_3;

select * from cpi_long
where source_table = 'raw_city_3';

select count(*),ym from cpi_long
where source_table = 'raw_city_3'
group by ym
order by ym;

-- 城市4
select count(*) from raw_city_4;
desc raw_city_4;

insert into cpi_long (region,ym,category,cpi_index,source_table)
select '城市','2015年12月',`指标`,`2015年12月`,'raw_city_4' 
from raw_city_4;

select * from cpi_long
where source_table = 'raw_city_4';

select source_table,count(*) from cpi_long
group by source_table;

-- 城市5
select count(*) from raw_city_5;
desc raw_city_5;

insert into cpi_long (region,ym,category,cpi_index,source_table)
select '城市','2026年5月',`指标`,`2026年5月`,'raw_city_5'
from raw_city_5
union all
select '城市','2026年4月',`指标`,`2026年4月`,'raw_city_5'
from raw_city_5
union all
select '城市','2026年3月',`指标`,`2026年3月`,'raw_city_5'
from raw_city_5
union all
select '城市','2026年2月',`指标`,`2026年2月`,'raw_city_5'
from raw_city_5
union all
select '城市','2026年1月',`指标`,`2026年1月`,'raw_city_5'
from raw_city_5
union all
select '城市','2025年12月',`指标`,`2025年12月`,'raw_city_5'
from raw_city_5
union all
select '城市','2025年11月',`指标`,`2025年11月`,'raw_city_5'
from raw_city_5
union all
select '城市','2025年10月',`指标`,`2025年10月`,'raw_city_5'
from raw_city_5
union all
select '城市','2025年9月',`指标`,`2025年9月`,'raw_city_5'
from raw_city_5
union all
select '城市','2025年8月',`指标`,`2025年8月`,'raw_city_5'
from raw_city_5
union all
select '城市','2025年7月',`指标`,`2025年7月`,'raw_city_5'
from raw_city_5
union all
select '城市','2025年6月',`指标`,`2025年6月`,'raw_city_5'
from raw_city_5
union all
select '城市','2025年5月',`指标`,`2025年5月`,'raw_city_5'
from raw_city_5;

select count(*),ym from cpi_long
where source_table = 'raw_city_5'
group by ym
order by ym;

-- 农村1
select * from raw_rural_1

select count(*) from raw_rural_1;
desc raw_rural_1;

insert into cpi_long (region,ym,category,cpi_index,source_table)
select '农村','2026年5月',`指标`,`2026年5月`,'raw_rural_1'
from raw_rural_1
union all
select '农村','2026年4月',`指标`,`2026年4月`,'raw_rural_1'
from raw_rural_1
union all
select '农村','2026年3月',`指标`,`2026年3月`,'raw_rural_1'
from raw_rural_1
union all
select '农村','2026年2月',`指标`,`2026年2月`,'raw_rural_1'
from raw_rural_1
union all
select '农村','2026年1月',`指标`,`2026年1月`,'raw_rural_1'
from raw_rural_1

select count(*),ym from cpi_long
where source_table = 'raw_rural_1'
group by ym
order by ym;

-- 农村2
select count(*) from raw_rural_2;
desc raw_rural_2;
insert into cpi_long (region,ym,category,cpi_index,source_table)
select '农村','2025年12月',`指标`,`2025年12月`,'raw_rural_2' from raw_rural_2
union all
select '农村','2025年11月',`指标`,`2025年11月`,'raw_rural_2' from raw_rural_2
union all
select '农村','2025年10月',`指标`,`2025年10月`,'raw_rural_2' from raw_rural_2
union all
select '农村','2025年9月',`指标`,`2025年9月`,'raw_rural_2' from raw_rural_2
union all
select '农村','2025年8月',`指标`,`2025年8月`,'raw_rural_2' from raw_rural_2
union all
select '农村','2025年7月',`指标`,`2025年7月`,'raw_rural_2' from raw_rural_2
union all
select '农村','2025年6月',`指标`,`2025年6月`,'raw_rural_2' from raw_rural_2
union all
select '农村','2025年5月',`指标`,`2025年5月`,'raw_rural_2' from raw_rural_2
union all
select '农村','2025年4月',`指标`,`2025年4月`,'raw_rural_2' from raw_rural_2;

-- 农村3
select count(*) from raw_rural_3;
desc raw_rural_3;
insert into cpi_long (region,ym,category,cpi_index,source_table)
select '农村','2020年12月',`指标`,`2020年12月`,'raw_rural_3' from raw_rural_3
union all
select '农村','2020年11月',`指标`,`2020年11月`,'raw_rural_3' from raw_rural_3
union all
select '农村','2020年10月',`指标`,`2020年10月`,'raw_rural_3' from raw_rural_3
union all
select '农村','2020年9月',`指标`,`2020年9月`,'raw_rural_3' from raw_rural_3
union all
select '农村','2020年8月',`指标`,`2020年8月`,'raw_rural_3' from raw_rural_3
union all
select '农村','2020年7月',`指标`,`2020年7月`,'raw_rural_3' from raw_rural_3
union all
select '农村','2020年6月',`指标`,`2020年6月`,'raw_rural_3' from raw_rural_3
union all
select '农村','2020年5月',`指标`,`2020年5月`,'raw_rural_3' from raw_rural_3
union all
select '农村','2020年4月',`指标`,`2020年4月`,'raw_rural_3' from raw_rural_3;

-- 农村4
select count(*) from raw_rural_4;
desc raw_rural_4;
insert into cpi_long (region,ym,category,cpi_index,source_table)
select '农村','2015年12月',`指标`,`2015年12月`,'raw_rural_4' from raw_rural_4;

-- 农村5
select count(*) from raw_rural_5;
desc raw_rural_5;
insert into cpi_long (region,ym,category,cpi_index,source_table)
select '农村','2026年5月',`指标`,`2026年5月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2026年4月',`指标`,`2026年4月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2026年3月',`指标`,`2026年3月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2026年2月',`指标`,`2026年2月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2026年1月',`指标`,`2026年1月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2025年12月',`指标`,`2025年12月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2025年11月',`指标`,`2025年11月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2025年10月',`指标`,`2025年10月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2025年9月',`指标`,`2025年9月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2025年8月',`指标`,`2025年8月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2025年7月',`指标`,`2025年7月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2025年6月',`指标`,`2025年6月`,'raw_rural_5' from raw_rural_5
union all
select '农村','2025年5月',`指标`,`2025年5月`,'raw_rural_5' from raw_rural_5;

select source_table,count(*) as cnt
from cpi_long
group by source_table
order by source_table;

select count(*) as total_rows from cpi_long;

select region,count(*) as cnt from cpi_long group by region;

select count(*) as null_index_rows
from cpi_long
where cpi_index is null;

select count(*) as null_ym_rows
from cpi_long
where ym is null or category is null or region is null;

select region, ym, category, source_table, count(*) as cnt
from cpi_long
group by region, ym, category, source_table
having count(*) > 1;

select category
from cpi_long
where source_table = 'raw_city_1'
limit 5;

select `指标`, `2026年5月`
from raw_city_1
limit 5;

select category, cpi_index
from cpi_long
where source_table = 'raw_city_1'
  and ym = '2026年5月'
limit 5;



/*查 demo_nulls：总行数、amount 非空行数、amount 平均值。
查 demo_sales：按 region 汇总总金额，只要状态不是异常/或者按你表里实际 status，用 where 筛普通行，再用 group by、order by。
写一句 having：找总金额大于某个值的地区。
记住：where 不能放聚合函数；查空值用 is null，不是 = null。*/
select count(*),count(amount),avg(amount)
from demo_nulls;

select * from demo_sales;

select region,status,sum(amount)
from demo_sales
where status = 'active'
group by region
having sum(amount) > 100
order by sum(amount) desc;

