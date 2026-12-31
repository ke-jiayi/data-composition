use portfolio;

select * from cpi_long;

select distinct region
from cpi_long;

select distinct source_table
from cpi_long
order by source_table;

-- 创建4个维表
create table if not exists dim_region(
region_id int primary key auto_increment,
region_name varchar(20) unique);

create table if not exists dim_ym(
ym_id int primary key auto_increment,
ym_name varchar(20) unique);

create table if not exists dim_category(
category_id int primary key auto_increment,
category_name varchar(50) unique);

create table if not exists dim_source(
source_id int primary key auto_increment,
source_name varchar(50) unique);

-- 把字符串当成字典值灌入维表里
insert into dim_region(region_name)
select distinct region
from cpi_long;

insert into dim_ym(ym_name)
select distinct ym
from cpi_long;

insert into dim_category(category_name)
select distinct category
from cpi_long;

insert into dim_source(source_name)
select distinct source_table 
from cpi_long;

-- 创建实表
create table if not exists fact_cpi(
fact_id int primary key auto_increment,
region_id int,
ym_id int,
category_id int,
source_id int,
cpi_index double);