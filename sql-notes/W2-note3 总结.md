**2026/12/30**

今天结束W2学习

\-复习了case when（临时新起一列）

概念：如果。。。就。。。否则

eg: select A,B,

case

&#x20;	when xxx  <100 then '低'

&#x09;when xxx  >102 then '高'

&#x09;else '平'

end as level(取名)

from XXX;



\-distinct

概念：去重，但是不显示是否去重和重复数，单单给去重结果

select distinct XXX,XX

from YYY



\-group by+having count(\*)>1

概念：可以查到哪些组合重复，和重复数



\-limit5

意思是全部按要求做完只显示5行

