**2026/12/21学习-W1**

MySQL：

导入步骤：

\-先把Excel变成CSV-UTF8（逗号分隔）

\-去掉无意义数据，第一行为top

\-文件>表>导入数据（改名）

GitHub：

记录学习过程：

\-保存出来sql文件放入sql-notes文件夹里

\-在trae终端输入三步骤



**2026/12/22学习-W1**

导入了全部CPI；



重新复盘了学习语言：

\-（机器顺序）from-where-group by-having-select-order by-limit

\-（人为顺序）select-from-where-group by-having-order by-limit

其中：

as只是命名最近的

select+聚合函数（只是不把不要的纸显示出来，压缩成一个数字）

where不能用聚合函数（sum,max,min,count,avg），只去行（去掉盒子里的纸）

group by是分组

having可用聚合函数（扔盒子）

order by desc（从高到低）



反引号``一般用于名字（表明等）

单/双引号''/""用于字符串



补充：

select+聚合函数，只能把它压缩成一个数

eg:  select max(金额) from sale,不管有几行，都显示一个最大数；

&#x20;     而 select 地区，max(金额) from sale写法错误，金额压缩，地区没被压缩-------所以需要group by

eg: select 地区，max(金额) from sale

&#x20;     group by 地区

注意：select里的非聚合函数（地区）一定要在group by 里出现；

但是group by里出现的，并不一定在select里出现，

select max(金额) from sale

&#x20;    group by 地区（就是不显示地区）



group by 是分类汇总，只能有一行，不能一个标签下多行

