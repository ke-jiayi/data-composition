**2026/12/28**

\-首先通过做题回顾了W1所学知识，加深了一下内容：

where不能接聚合函数。

where和having多条件只能用and/or(两者满足其中之一)

\-然后开启W2

先学了union（连接内容，去重，慢）和union all（连接内容，不去重，快）的区别

拼接内容一般用union all ，因为防止不同来源同内容删除和表一般都是不同内容

\-宽转长（cpi-long）

1、先查看表的列名有哪些，行数（select \*)有哪些

2、建表 create  table if not exists XXX (内容自已填写)，double是包含小数的数字

3、插入数据 

insert into XXX(自已填写的内容)

select 把要的数据依次放入，记住可以放常量（单引号），放表数据就是（反引号）；as是单独跑select才需要临时别名，方便阅读

from

union all

.........重复

小插叙：truncate table XXX是直接删除导入的数据，一般不用

4、检查导入的数据

\-检查行数

