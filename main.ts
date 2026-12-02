import*as F from'fs'
let[,,I='/input',O='/output']=process.argv,M=Math,T=M.trunc,Z={},J=e=>{throw e},X=c=>J(Z[c]??={e:c}),Y=v=>v?.e,
L=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']],C=s=>[s.charCodeAt()-64,+s.slice(1)],
NR=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i,
P=s=>{let t=[],i=0,j=0,m,R=/\s*(?:(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|\S))/y
for(;m=(R.lastIndex=i,R.exec(s));i=R.lastIndex)t.push(m[1]?{k:'l',v:+m[1]}:m[2]!=null?{k:'l',v:m[2].replace(/""/g,'"')}:m[3]?((x,[p,q=p]=x.replace(/\$/g,'').split(':'),[a,b]=C(p),[c,d]=C(q))=>({k:q!=p||x.includes(':')?'g':'r',c1:M.min(a,c),r1:M.min(b,d),c2:M.max(a,c),r2:M.max(b,d)}))(m[3]):m[4]?{w:m[4].toUpperCase()}:{o:m[5]})
let is=o=>t[j]?.o==o&&++j,B=l=>{let a;if(l>4){for(a=U();is('%');)a={k:'%',a};return a}for(a=B(l+1);L[l].includes(t[j]?.o);)a={k:'b',o:t[j++].o,a,b:B(l+1)};return a},
U=(x=t[j++],g=[])=>x.k?x:x.w?is('(')?(is(')')||(()=>{do g.push(B(0));while(is(','));is(')')})(),{k:'f',f:x.w,g}):x.w=='TRUE'||x.w=='FALSE'?{k:'l',v:x.w=='TRUE'}:{k:'n'}:x.o=='-'||x.o=='+'?{k:'u',o:x.o,a:U()}:(x=B(0),is(')'),x)
return B(0)},
D=(y,m,d)=>{y-=m<3;let a=M.floor(y/400),e=y-a*400;return a*146097+e*365+(e>>2)-T(e/100)+T((153*(m+(m>2?-3:9))+2)/5)+d-1},
G=z=>{let a=T(z/146097),o=z-a*146097,e=T((o-T(o/1460)+T(o/36524)-T(o/146096))/365),y=o-(365*e+(e>>2)-T(e/100)),p=T((5*y+2)/153),m=p+(p<10?3:-9);return[e+a*400+(m<3),m,y-T((153*p+2)/5)+1]},
EP=D(1899,12,30),
N=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:(v=NR.exec(v))?v[1]/(v[5]?100:1):X('#VALUE!'),
S=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15),
Q=v=>typeof v=='boolean'?v:v==null?!1:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'||(v=='FALSE'?!1:X('#VALUE!')),
K=v=>typeof v=='number'?0:typeof v=='string'?1:2,
W=(a,b)=>(a??=[0,'',!1][K(b)],b??=[0,'',!1][K(a)],K(a)-K(b)||(typeof a=='string'?(a=a.toLowerCase(),b=b.toLowerCase()):(a=+a,b=+b),a<b?-1:a>b?1:0)),
H=x=>isFinite(x)?x:X('#NUM!'),
A2=(g,a,b)=>(g.length<a||g.length>b)&&X('#VALUE!'),
R=s=>{let A={},Fs=[],n=0,St=[],z,
nm=(n,o)=>(n.c1?o.push(n):[n.a,n.b,...n.g||[]].map(a=>a&&nm(a,o)),o),
vis=v=>{v.i=v.o=n++;St.push(v);v.s=1;for(let w of v.d)w.i==null?(vis(w),v.o=M.min(v.o,w.o)):w.s&&(v.o=M.min(v.o,w.i));if(v.o==v.i){let p=[],w;do w=St.pop(),w.s=0,p.push(w);while(w!=v);if(p[1]||v.d.includes(v))p.map(x=>x.c=1)}},
cv=(x,y)=>(x=A[x*1e3+y])?x.c?Z['#CIRC!']??={e:'#CIRC!'}:'v'in x?x.v:x.v=Tr(x.t)??0:null,
Cs=q=>{let o=[];for(let y=q.r1;y<=q.r2;y++)for(let x=q.c1;x<=q.c2;x++)o.push(cv(x,y));return o},
Ns=g=>{let o=[];for(let a of g)for(let v of a.c1?Cs(a):[N(E(a))])Y(v)?J(v):typeof v=='number'&&o.push(v);return o},
Sm=g=>H(g.reduce((s,x)=>s+x,0)),
Iv=a=>T(N(E(a))),
Lk=(v,l,t)=>{let f=-1,k=0,o;for(let x of l){if(x!=null&&!Y(x)&&K(x)==K(v)){o=W(x,v);if(!t){if(!o)return k}else if(t>0?o<1:o>-1)f=k;else break}k++}return f},
Sd=(g,l)=>{A2(g,1,2);let t=S(E(g[0])),n=g[1]?Iv(g[1]):1;n<0&&X('#VALUE!');return l?t.slice(0,n):n?t.slice(-n):''},
Pt=(g,k)=>(A2(g,1,1),g=M.floor(N(E(g[0]))),g<61||g>2958465?X('#NUM!'):G(g+EP)[k]),
FN={SUM:g=>Sm(Ns(g)),
AVERAGE:g=>(g=Ns(g)).length?H(Sm(g)/g.length):X('#DIV/0!'),
MIN:g=>(g=Ns(g)).length?M.min(...g):0,
MAX:g=>(g=Ns(g)).length?M.max(...g):0,
COUNT:g=>{let n=0,v;for(let a of g)if(a.c1)for(v of Cs(a))n+=typeof v=='number';else try{v=E(a);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v)}catch{}return n},
IF:g=>(A2(g,2,3),Q(E(g[0]))?E(g[1]):g[2]?E(g[2]):!1),
VLOOKUP:g=>{A2(g,3,4);let v=E(g[0]),q=g[1],c,a,k;v??X('#N/A');q.c1||X('#VALUE!');c=Iv(g[2]);a=g[3]?Q(E(g[3])):1;c<1&&X('#VALUE!');c>q.c2-q.c1+1&&X('#REF!');k=Lk(v,Cs({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),+a);return k<0?X('#N/A'):cv(q.c1+c-1,q.r1+k)},
INDEX:g=>{A2(g,2,3);let q=g[0],r,c=1;q.c1||X('#VALUE!');r=Iv(g[1]);g[2]?c=Iv(g[2]):q.r1==q.r2&&q.c2>q.c1&&(c=r,r=1);(r<1||c<1)&&X('#VALUE!');return r>q.r2-q.r1+1||c>q.c2-q.c1+1?X('#REF!'):cv(q.c1+c-1,q.r1+r-1)},
MATCH:g=>{A2(g,2,3);let v=E(g[0]),q=g[1],t=1,k;v??X('#N/A');q.c1||X('#VALUE!');g[2]&&(t=M.sign(Iv(g[2])));q.r1!=q.r2&&q.c1!=q.c2&&X('#N/A');k=Lk(v,Cs(q),t);return k<0?X('#N/A'):k+1},
CONCAT:g=>g.map(a=>(a.c1?Cs(a):[E(a)]).map(v=>Y(v)?J(v):S(v)).join('')).join(''),
LEFT:g=>Sd(g,1),RIGHT:g=>Sd(g,0),
LEN:g=>(A2(g,1,1),S(E(g[0])).length),
DATE:g=>{A2(g,3,3);let[y,m,d]=g.map(Iv),s;(y<1900||y>9999)&&X('#NUM!');m+=y*12-1;y=M.floor(m/12);s=D(y,m-y*12+1,1)+d-1-EP;return s<61||s>2958465?X('#NUM!'):s},
YEAR:g=>Pt(g,0),MONTH:g=>Pt(g,1),DAY:g=>Pt(g,2)},
Ev=(n,k=n.k,o=n.o,a,b)=>{if(k=='l')return n.v;if(k=='r')return cv(n.c1,n.r1);if(k=='g')X('#VALUE!');if(k=='n')X('#NAME?');if(k=='f')return Object.hasOwn(FN,n.f)?FN[n.f](n.g):X('#NAME?');a=E(n.a);if(k=='u')return o=='+'?a:-N(a)||0;if(k=='%')return N(a)/100
b=Tr(n.b);if('+-*/^'.includes(o))a=N(a);Y(b)&&J(b);if(o=='&')return S(a)+S(b)
if(L[0].includes(o))return b=W(a,b),o=='='?!b:o=='<>'?!!b:o=='<'?b<0:o=='>'?b>0:o=='<='?b<1:b>-1
b=N(b);return o=='+'?H(a+b):o=='-'?H(a-b):o=='*'?H(a*b):o=='/'?b?H(a/b):X('#DIV/0!'):a||b?a||b>=0?H(a**b):X('#DIV/0!'):X('#NUM!')},
E=n=>(n=Ev(n),Y(n)?J(n):n),
Tr=n=>{try{return E(n)}catch(e){return e}}
for(let l of s.split('\n'))if(l){let[r,c]=l.split('\t'),[x,y]=C(r);z={r,x,y};c[0]=='='?(z.t=P(c.slice(1)),Fs.push(z)):z.v=c[0]=="'"?c.slice(1):c=='TRUE'||(c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c);A[x*1e3+y]=z}
for(z of Fs){let q=nm(z.t,[]);z.d=Fs.filter(g=>q.some(n=>g.x>=n.c1&&g.x<=n.c2&&g.y>=n.r1&&g.y<=n.r2))}
for(z of Fs)z.i==null&&vis(z)
return Fs.map(f=>(z=cv(f.x,f.y),f.r+'\t'+(Y(z)?z.e:z===!0?'TRUE':z===!1?'FALSE':typeof z=='string'?JSON.stringify(z):''+(z||0))+'\n')).join('')}
for(let d of F.readdirSync(I))F.mkdirSync(O+'/'+d,{recursive:!0}),F.writeFileSync(O+`/${d}/values.txt`,R(F.readFileSync(I+`/${d}/workbook.txt`,'utf8')))
