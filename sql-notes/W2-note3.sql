use portfolio;

select region, cpi_index,
case 
	when cpi_index >102 then '高'
	when cpi_index <100 then '低'
	else '平'
end as level
from cpi_long 
limit 15;

/*用 cpi_long 表：
只选出 region 和 cpi_index
再加一列，列名叫 level
规则：cpi_index >= 100 标 '达标'，否则标 '未达标'
只看前 5 行*/
select region, cpi_index,
case
	when cpi_index >=100 then '达标'
	else '未达标'
end as level
from cpi_long
limit 5;

/*还是用 cpi_long：
规则用回刚才的：cpi_index > 102 标 '高'，< 100 标 '低'，其余标 '平'
统计“高、低、平”各有多少行
结果显示两列：level 和 cnt
按 cnt 从大到小排序*/
select count(*) as cnt,
case
	when cpi_index >102 then '高'
	when cpi_index <100 then '低'
	else '平'
end as level
from cpi_long
group by level
order by cnt desc;

/*distinct直接给你去重结果，看不到是否有去重和重复数*/
select distinct region,ym,cpi_index,category
from cpi_long
limit 10;

/*group by+having count(*)>1可以看到重复数*/
select count(*) as cnt,region,ym,cpi_index,category
from cpi_long
group by region,ym,cpi_index,category
having count(*) >1
limit 10;

/*distinct 去重展示
用 cpi_long：
只看 region、source_table、ym 这三个不同组合
用 distinct 去重
只显示前 5 行*/
select distinct region,source_table,ym
from cpi_long
limit 5;

/*group by + having 找多次出现
用 cpi_long：
按 region、ym 分组
找出每组记录数 大于 5 的组合
显示 region、ym、count(*) as cnt
按 cnt 从大到小排
只显示前 5 行*/
select region,ym,count(*) as cnt
from cpi_long
group by region,ym
having count(*) >5
order by cnt desc
limit 5;