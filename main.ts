import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const err=c=>({e:c}),isE=v=>v&&typeof v=='object'&&v.e!==undefined,e0='#DIV/0!',e1='#VALUE!',e2='#REF!',e3='#NAME?',e4='#N/A',e5='#NUM!',e6='#CIRC!';
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NM=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function C(s){return s[0]=="'"?s.slice(1):s=='TRUE'||s!='FALSE'&&(/^-?\d+(\.\d+)?$/.test(s)?+s:s);}
function wb(text){
const T=[],y=[];
for(const line of text.split('\n')){if(line==='')continue;const tb=line.indexOf('\t'),ref=line.slice(0,tb),c=ref.charCodeAt(0)-64,r=+ref.slice(1),ct=line.slice(tb+1),f=ct[0]=='=';T.push(y[r*32+c]={ref,c,r,f,src:f?ct.slice(1):null,v:f?undefined:C(ct)});}
const k=[];
function E(c,r){const x=y[r*32+c];if(x===undefined)return null;if(!x.f)return x.v;if(x.v!==undefined)return x.v;if(k.includes(x)){k.slice(k.indexOf(x)).forEach(z=>z.circ=1);return err(e6);}k.push(x);let v=V(Q(x.src));v==null&&(v=0);k.pop();if(x.circ)v=err(e6);x.v=v;return v;}
const V=v=>Array.isArray(v)?v[0]=='c'?E(v[1],v[2]):err(e1):v;
const N=v=>{v=V(v);if(typeof v!='string')return v===null?0:isE(v)?v:typeof v=='boolean'?(v?1:0):v;const m=NM.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:err(e1);};
const S=v=>{v=V(v);if(typeof v=='string'||v===null||isE(v))return v===null?'':v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+(+v.toPrecision(15));};
const U=v=>{v=V(v);if(typeof v=='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'||u!='FALSE'&&err(e1);};
const O=(a,b)=>{a=V(a);b=V(b);a===null&&(a=typeof b=='number'?0:typeof b=='string'&&'');b===null&&(b=typeof a=='number'?0:typeof a=='string'&&'');if(typeof a!==typeof b)return typeof a=='number'||typeof b=='boolean'?-1:1;if(typeof a=='string'){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0;}return a<b?-1:a>b?1:0;};
const G=n=>Array.isArray(n)?n[0]=='g'?n:n[0]=='c'?['g',n[1],n[2],n[1],n[2]]:null:null;
const A=([,a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(E(x,r));return o;};
const W=x=>isFinite(x)?x:err(e5);
const H=(a,z)=>{const o=[];for(const x of a){const q=G(x);if(q!==null){for(const v of A(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(x);if(isE(v))return v;o.push(v);}}let s=0;for(const v of o)s+=v;if(z<2)return z?o.length?W(s/o.length):err(e0):W(s);let m=o.length?o[0]:0;for(const v of o)if(z==2?v<m:v>m)m=v;return m;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||isE(x)||isE(v)||typeof x!==typeof v)continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const I=a=>{const v=N(a);return isE(v)?v:v|0;};
function D(a,l){const t=S(a[0]);if(isE(t))return t;const n=a.length==2?I(a[1]):1;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function P(a,k){const n=N(a[0])|0;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const F={
SUM:a=>H(a,0),
AVERAGE:a=>H(a,1),
MIN:a=>H(a,2),
MAX:a=>H(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=G(x);if(q!==null){for(const v of A(q))if(typeof v=='number')n++;continue;}const v=V(x);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!isE(N(v))))n++;}return n;},
IF:a=>{const c=U(a[0]);if(isE(c))return c;if(c)return a[1];return a.length==3&&a[2];},
VLOOKUP:a=>{const v=V(a[0]);const q=G(a[1]),col=I(a[2]),ap=a.length!=4||U(a[3]);if(col>q[3]-q[1]+1)return err(e2);const k=L(v,A(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?err(e4):E(q[1]+col-1,q[2]+k);},
INDEX:a=>{const q=G(a[0]);let row=I(a[1]);if(isE(row))return row;let col=1;if(a.length==3)col=I(a[2]);if(row<1||col<1)return err(e1);if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return err(e2);return E(q[1]+col-1,q[2]+row-1);},
MATCH:a=>{const v=V(a[0]);const q=G(a[1]);let t=1;if(a.length==3)t=I(a[2]);const k=L(v,A(q),t);return k<0?err(e4):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=G(x);for(const v of q!==null?A(q):[x]){const t=S(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>D(a,true),
RIGHT:a=>D(a,false),
LEN:a=>{const t=S(a[0]);return isE(t)?t:t.length;},
DATE:a=>{const y=I(a[0]),m=I(a[1]),d=I(a[2]);if(y<1900||y>9999)return err(e5);const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:err(e5);},
YEAR:a=>P(a,0),
MONTH:a=>P(a,1),
DAY:a=>P(a,2),
};
function B(op,a,b){a=V(a);b=V(b);if(op=='&'){const s=S(a);if(isE(s))return s;const t=S(b);return isE(t)?t:s+t;}if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(isE(a))return a;if(isE(b))return b;const o=O(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;let p;return op=='+'?W(x+y):op=='-'?W(x-y):op=='*'?W(x*y):op=='/'?y==0?err(e0):W(x/y):x==0?y==0?err(e5):y<0?err(e0):0:Number.isNaN(p=Math.pow(x,y))?err(e5):W(p);}
function Q(src){let p=0;const nx=()=>{if(p>=src.length)return;if(!src.slice(p).trim())return;R.lastIndex=p;const m=R.exec(src);if(m===null)throw 0;p=R.lastIndex;if(m[1]!==undefined)return['l',+m[1]];if(m[2]!==undefined)return['l',m[2].slice(1,-1).replaceAll('""','"')];if(m[3]!==undefined)return['r',m[3].replaceAll('$','')];if(m[4]!==undefined)return['w',m[4].toUpperCase()];return['o',m[5]];};let T=nx();
const is=v=>T!==undefined&&T[0]=='o'&&T[1]==v;
const ex=v=>{if(!is(v))throw 0;T=nx();};
const cell=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function prim(){const x=T;T=nx();if(x===undefined)throw 0;if(x[0]=='l')return x[1];if(x[0]=='r'){const p=x[1].split(':'),a=cell(p[0]),b=cell(p[1]||p[0]);return p.length==1?['c',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}if(x[0]=='w'){if(is('(')){T=nx();const A=[];while(!is(')'))A.push(cmp()),is(',')&&(T=nx());ex(')');const f=F[x[1]];return f===undefined?err(e3):f(A);}return x[1]=='TRUE'||x[1]!='FALSE'&&err(e3);}if(x[1]=='('){const e=cmp();ex(')');return e;}throw 0;}
const un=()=>{if(is('-')||is('+')){const o=T[1];T=nx();const v=un();if(o=='+')return V(v);const x=N(v);return isE(x)?x:-x||0;}return prim();};
const pc=()=>{let a=un();while(is('%')){T=nx();const x=N(a);a=isE(x)?x:x/100;}return a;};
const bin=(f,ops)=>()=>{let a=f();while(T?.[0]=='o'&&ops.includes(T[1])){const o=T[1];T=nx();a=B(o,a,f());}return a;};
let cmp=pc;for(const ops of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cmp=bin(cmp,ops);
const z=cmp();if(T!==undefined)throw 0;return z;}
return T.map(x=>x.f?x.ref+'\t'+fmt(E(x.c,x.r))+'\n':'').join('');
}
for(const id of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
