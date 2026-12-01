import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c})),Y=v=>E.includes(v);
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function R(s,q){const t=[];let a=0;while(a<s.length){T.lastIndex=a;const m=T.exec(s);if(!m)break;a=T.lastIndex;t.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[8,m[3].replaceAll('$','')]:m[4]?[9,m[4].toUpperCase()]:[10,m[5]])}let i=0;const o=v=>t[i]&&t[i][0]==10&&t[i][1]==v,x=()=>{if(!o(')'))throw 0;i++},P={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},d=(p=0)=>{let a=c();while(t[i]&&P[t[i][1][0]]>p){const k=t[i++][1];a=[7,k,a,d(P[k[0]])]}return a},f=()=>{const g=t[i++];if(!g)throw 0;if(g[0]==0)return g;if(g[0]==8){const s=g[1].split(':'),a=s.map(x=>[x.charCodeAt(0)-64,+x.slice(1)]),n=s[1]==undefined?[1,...a[0]]:[2,Math.min(a[0][0],a[1][0]),Math.min(a[0][1],a[1][1]),Math.max(a[0][0],a[1][0]),Math.max(a[0][1],a[1][1])];q.push(n);return n}if(g[0]==9){if(o('(')){i++;const a=[];if(!o(')')){do a.push(d());while(o(',')&&i++>-1)}x();return[6,g[1],a]}if(g[1]=='TRUE'||g[1]=='FALSE')return[0,g[1]=='TRUE'];return[3,g[1]]}if(g[1]=='('){const k=d();x();return k}throw 0},u=()=>{if(o('-')||o('+')){const k=t[i++][1];return[4,k,u()]}return f()},c=()=>{let a=u();while(o('%')){i++;a=[5,a]}return a},r=d();if(t[i])throw 0;return r}
function U(text){
const mp=new Map();
for(const l of text.split('\n'))if(l){const t=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,t),ct=l.slice(t+1),f=ct[0]=='=',q=[];mp.set(r*32+c,{ref:l.slice(0,t),c,r,formula:f,ast:f?R(ct.slice(1),q):null,refs:q,value:f?undefined:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct})}
const fs=[...mp.values()].filter(x=>x.formula),dp=new Map();
for(const f of fs){const o=new Set();for(const n of f.refs){if(n[0]==1){const g=mp.get(n[2]*32+n[1]);if(g&&g.formula)o.add(g)}else for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}dp.set(f,[...o])}
const ci=new Set();
for(const f of fs){const sn=new Set([f]),st=[...dp.get(f)];while(st.length){const g=st.pop();if(g==f){ci.add(f);break}if(sn.has(g))continue;sn.add(g);st.push(...dp.get(g))}}
const fi=x=>Number.isFinite(x)?x:E[5];
const cv=(c,r)=>{const x=mp.get(r*32+c);if(!x)return null;if(!x.formula)return x.value;if(ci.has(x))return E[6];if(x.value==undefined)x.value=ev(x.ast)??0;return x.value};
const tn=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(Y(v))return v;if(typeof v=='boolean')return v?1:0;const m=N.exec(v);return m==null?E[1]:m[2]=='%'?+m[1]/100:+m[1]};
const tx=v=>typeof v=='string'?v:v==null?'':Y(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const tb=v=>typeof v=='boolean'?v:Y(v)?v:v==null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:E[1];
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a-b};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const cl=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const nm=args=>{const o=[];for(const a of args){const q=rc(a);if(q!=null){for(const v of cl(q)){if(Y(v))return v;typeof v=='number'&&o.push(v)}}else{const v=tn(ev(a));if(Y(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||Y(x)||Y(v)||rk(x)!==rk(v))continue;const o=od(x,v);if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return k;f=k}else if(t!==0)break}return f};
const wn=n=>{const v=tn(ev(n));return Y(v)?v:Math.trunc(v)};
const G=(l,h,f)=>a=>a.length>=l&&a.length<=h?f(a):E[1];
const sd=(a,l)=>{const t=tx(ev(a[0]));if(Y(t))return t;const n=a.length==2?wn(a[1]):1;if(Y(n))return n;if(n<0)return E[1];return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{let n=tn(ev(a[0]));if(Y(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E[5];const d=new Date((n-25569)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()};
const sa=(a,av)=>{const x=nm(a);if(Y(x))return x;if(av&&!x.length)return E[0];let s=0;for(const v of x)s+=v;return fi(av?s/x.length:s)};
const mm=(a,s)=>{const x=nm(a);if(Y(x))return x;let m=x.length?x[0]:0;for(const v of x)if((v-m)*s>0)m=v;return m};
const FN={
SUM:a=>sa(a,0),AVERAGE:a=>sa(a,1),MIN:a=>mm(a,-1),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);if(q!=null){for(const v of cl(q))typeof v=='number'&&n++;continue}const v=ev(g);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!Y(tn(v))))n++}return n},
IF:G(2,3,a=>{const c=tb(ev(a[0]));if(Y(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false}),
VLOOKUP:G(3,4,a=>{const v=ev(a[0]);if(Y(v))return v;if(v==null)return E[4];const q=rc(a[1]);if(q==null)return E[1];const c=wn(a[2]);if(Y(c))return c;const p=a.length==4?tb(ev(a[3])):true;if(Y(p))return p;if(c<1)return E[1];if(c>q[3]-q[1]+1)return E[2];const k=lk(v,cl([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return E[4];return cv(q[1]+c-1,q[2]+k)}),
INDEX:G(2,3,a=>{const q=rc(a[0]);if(q==null)return E[1];let r=wn(a[1]);if(Y(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(Y(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E[1];if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E[2];return cv(q[1]+c-1,q[2]+r-1)}),
MATCH:G(2,3,a=>{const v=ev(a[0]);if(Y(v))return v;if(v==null)return E[4];const q=rc(a[1]);if(q==null)return E[1];let t=1;if(a.length==3){t=wn(a[2]);if(Y(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return E[4];const k=lk(v,cl(q),t);return k<0?E[4]:k+1}),
CONCAT:a=>{let s='';for(const g of a){const q=rc(g);for(const v of q!=null?cl(q):[ev(g)]){const t=tx(v);if(Y(t))return t;s+=t}}return s},
LEFT:G(1,2,a=>sd(a,true)),RIGHT:G(1,2,a=>sd(a,false)),
LEN:G(1,1,a=>(t=>Y(t)?t:t.length)(tx(ev(a[0])))),
DATE:G(3,3,a=>{const p=[];for(const g of a){const x=wn(g);if(Y(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return E[5];const s=Math.floor(Date.UTC(y,m-1,d)/864e5)+25569;if(!(s>=61&&s<=2958465))return E[5];return s}),
YEAR:G(1,1,a=>pt(a,0)),MONTH:G(1,1,a=>pt(a,1)),DAY:G(1,1,a=>pt(a,2))};
function ev(n){switch(n[0]){case 0:return n[1];case 1:return cv(n[1],n[2]);case 2:return E[1];case 3:return E[3];case 4:{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return Y(x)?x:x==0?0:-x}case 5:{const x=tn(ev(n[1]));return Y(x)?x:x/100}case 6:{const f=FN[n[1]];return f==undefined?E[3]:f(n[2])}case 7:return bi(n[1],ev(n[2]),ev(n[3]))}}
function bi(op,a,b){if(op=='&'){const s=tx(a),t=tx(b);return Y(s)?s:Y(t)?t:s+t}if('+-*/^'.includes(op)){const x=tn(a);if(Y(x))return x;const y=tn(b);if(Y(y))return y;if(op=='/')return y==0?E[0]:fi(x/y);if(op=='^'){if(x==0)return y==0?E[5]:y<0?E[0]:0;const p=Math.pow(x,y);return Number.isNaN(p)?E[5]:fi(p)}return fi(op=='+'?x+y:op=='-'?x-y:x*y)}if(Y(a))return a;if(Y(b))return b;const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const fm=v=>Y(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':String(v);
return fs.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const a=I+'/'+id,b=O+'/'+id;fs.mkdirSync(b,{recursive:true});fs.writeFileSync(b+'/values.txt',U(fs.readFileSync(a+'/workbook.txt','utf8')))}
