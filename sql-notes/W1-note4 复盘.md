**2026/12/24**

今天首先回顾昨天内容

然后把最后W1计划的内容结尾：

\--select里只有聚合列或只有非聚合列就不用group by；

\--select只要出现聚合列+非聚合列的组合就要用group by



count(\*)是唯一一个记录null的，其余的像：count(列)和avg()都是不记录null的



暂时先回顾

create table (if not exists) 表名（

列名 数据类型，

列名，数据类型

）；



insert  into table(列名，列名) values(值，值);



按计划的W1总复盘：

W1 三个卡点

1\. 装环境：连接报 Public Key Retrieval is not allowed，改 allowPublicKeyRetrieval=true、useSSL=false 后解决。

2\. 导入：中文表名/CSV 没去说明行导致表头乱，重导；以后表名英文小写+下划线，CSV 只留真表头+数据。

3\. 语法：LIKE 用 % 不是 \&；AVG 别拼错；GROUP BY 后非分组列要套聚合函数；WHERE 不能用别名，ORDER BY 可以。

