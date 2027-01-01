use portfolio;

select 'dim_region' as table_name, count(*) as rows_count 
from dim_region
union all
select 'dim_ym', count(*) 
from dim_ym
union all
select 'dim_category', count(*) 
from dim_category
union all
select 'dim_source', count(*) 
from dim_source
union all
select 'fact_cpi', count(*) 
from fact_cpi;

desc fact_cpi;

-- inner jion 内连接
insert into fact_cpi(region_id, ym_id, category_id, source_id, cpi_index)
select
  r.region_id,
  y.ym_id,
  c.category_id,
  s.source_id,
  l.cpi_index
from cpi_long l
inner join dim_region r 
on l.region = r.region_name
inner join dim_ym y 
on l.ym = y.ym_name
inner join dim_category c 
on l.category = c.category_name
inner join dim_source s 
on l.source_table = s.source_name;

insert into fact_cpi(region_id, ym_id, category_id, source_id, cpi_index)
select 
r.region_id
y.ym_id
c.category_id
s.source_id
l.cpi_index
from cpi_long l
inner jion dim_region r on l.region = r.region_name
inner jion dim_ym y on l.ym =y.ym_name
inner jion dim_category c on l.catrgory =c.category_name
inner jion dim_source on l.source_table= s.source_name;


/*有两张表：
订单表 orders：id、user_id、amount
用户表 users：user_id、user_name
要求：用 inner join 查出 能对上的 订单的 user_name 和 amount。
请你写一句 SQL；同时回答：为什么 user_id 最好写成 o.user_id / u.user_id，而不是只写 user_id？*/
select user_name,amount
from '订单表' a
inner jion '用户表' b on a.user_id = b. user_id
-- 因为方便，取别名就不用写原始的名字，不直接写user_id是因为两表都有这列，会报错，不知道取哪一个