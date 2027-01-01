**2027/1/1**

今天学了inner join。。。on。。。

\-首先回顾了SQL执行顺序，所以先from后select



**-inner join：**

概念：内连接，用两表有关联的列，放入on里匹配，然后呈现出临时拼接起来的表

eg:

select(先内连接了，再从他们临时连接好的表里查询)

from XXX a(省略了as)，（哪个表在from里都行，不影响，只要条件匹配都会出现，不匹配都被丢弃）

inner join HHH b （和哪个表内连接）

on a.OO = b .OO(有关联的列)



select和inner join/from里的as关键词都可以省略

select不省略是怕搞混

inner join/from省略是为了方便



\-事实表其实就是放入数值（从长表里取）编号（从维表里取）的



\-表的总行数不用group by ，复盘了'OO' as IIII from XXX

'OO'是常量





