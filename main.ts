import fs from'node:fs';
const E=e=>({e}),J=v=>v&&v.e!==undefined,_f=Number.isFinite,_n=Number.isNaN,_a=Math.min,_x=Math.max,_l=Math.floor;
const _v='#VALUE!',_m='#NUM!',_g='#DIV/0!',_A='#N/A',_r='#REF!',_N='#NAME?';
function N(v){if(v===undefined)return 0;if(J(v))return v;if(typeof v!='string')return+v;const t=v.trim(),u=t.replace(/%$/,''),x=+u;if(u===''||_n(x))return E(_v);return t.endsWith('%')?x/100:x}
function T(v){if(J(v))return v;if(typeof v=='number')return''+(+v.toPrecision(15));return v===undefined?'':typeof v=='string'?v:v?'TRUE':'FALSE'}
function B(v){if(J(v))return v;if(typeof v!='string')return!!v;const t=v.toLowerCase();return t=='true'?true:t=='false'?false:E(_v)}
function K(a,b){if(J(a))return a;if(J(b))return b;const z=(v,w)=>v??(typeof w=='number'?0:typeof w=='string'?'':false);a=z(a,b);b=z(b,a);const x=(typeof a)[0],y=(typeof b)[0];if(x!==y)return"nsb".indexOf(x)-"nsb".indexOf(y);if(x=='s'){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
function P(f,cc,rr){
const t=f.match(/"(?:[^"]|"")*"|[A-Za-z$]+\d*|\d*\.?\d+|<=|>=|<>|=|<|>|[&+\-*/^%(),:]/g)||[];
let i=0;const pk=()=>t[i],nx=()=>t[i++];
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function rc(x){return[x.charCodeAt(x[0]=='$'?1:0)-65,+x.replace(/\D/g,'')]}
function pr(){const x=nx();
if(x=='('){const e=ex(0);nx();return e}
if(x===undefined)return['x'];
if(x[0]=='"')return['v',x.slice(1,-1).replaceAll('""','"')];
if(x[0]>='0'&&x[0]<='9'||x[0]=='.')return['v',+x];
if(/\d$/.test(x)){const q=rc(x);let n=['r',q[0],q[1],q[0],q[1]];if(pk()==':'){nx();const z=rc(nx());n=['g',_a(n[1],z[0]),_a(n[2],z[1]),_x(n[1],z[0]),_x(n[2],z[1])]}if(cc>=n[1]&&cc<=n[3]&&rr>=n[2]&&rr<=n[4])SF=1;return n}
const w=x.toUpperCase();
if(pk()=='('){nx();const a=[];while(pk()!=')'){a.push(ex(0));if(pk()==',')nx()}nx();return['f',w,a]}
return w=='TRUE'?['v',true]:w=='FALSE'?['v',false]:['x']}
function un(){const x=pk();if(x=='+'){nx();return un()}if(x=='-'){nx();return['u','-',un()]}let e=pr();while(pk()=='%'){nx();e=['u','%',e]}return e}
function ex(b){let e=un();for(;;){const o=pk(),p=BP[o];if(p===undefined||p<b)break;nx();const r=ex(p+1);e=['o',o,e,r]}return e}
return ex(0)}
let Y,Z,VS,SF;
function V(k){const c=Y[k];if(!c)return undefined;if(!c.f)return c.v;if(k in Z)return Z[k];if(VS[k])return E('#CIRC!');VS[k]=1;const v=W(c.f);delete VS[k];Z[k]=v;return v}
function R(a){const o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)o.push(V(c*1000+r));return o}
function GB(t){if(!t||t[0]!=='r'&&t[0]!=='g')return E(_v);return t.slice(1)}
function L(v,l,ty){let b=-1,i=0;for(const c of l){i++;if(c===undefined||J(c)||typeof c!==typeof v)continue;const d=K(c,v);if(ty===0){if(d===0)return i}else{if(d*ty>0)break;b=i}}if(ty===0||b<0)return E(_A);return b}
function G(o,l,r){
if(o=='&'){const x=T(l),y=T(r);if(J(x))return x;if(J(y))return y;return x+y}
if('+-*/^'.includes(o)){const x=N(l),y=N(r);if(J(x))return x;if(J(y))return y;let v;if(o=='/'){if(y===0)return E(_g);v=x/y}else if(o=='^'){if(x===0&&y<=0)return E(y?_g:_m);v=x**y;if(_n(v))return E(_m)}else v=o=='+'?x+y:o=='-'?x-y:x*y;if(!_f(v))return E(_m);return v||0}
const c=K(l,r);if(J(c))return c;return eval('c'+(o=='='?'==':o=='<>'?'!=':o)+'0')}
function A(k,a){
if(!a.length)return E(_v);
let s=0,n=0,lo=1/0,hi=-1/0,o='';
const ad=y=>{s+=y;n++;if(y<lo)lo=y;if(y>hi)hi=y};
for(const x of a){
const rf=x[0]=='r'||x[0]=='g',vs=rf?R(x):[W(x)];
for(const v of vs){
if(k==5){const t=T(v);if(J(t))return t;o+=t;continue}
if(k==4){if(typeof v=='number'||!rf&&(typeof v=='boolean'||typeof v=='string'&&!J(N(v))))n++;continue}
if(J(v))return v;
if(rf){if(typeof v=='number')ad(v)}
else{const y=N(v);if(J(y))return y;ad(y)}}}
if(k==5)return o;
if(k==4)return n;
return k==0?(_f(s)?s||0:E(_m)):k==1?(n?(_f(s)?s/n||0:E(_m)):E(_g)):k==2?(n?lo:0):n?hi:0}
function EN(a){const o=[];for(const x of a){const v=N(W(x));if(J(v))return v;o.push(v)}return o}
function F(n,a){
const g='SUM,AVERAGE,MIN,MAX,COUNT,CONCAT'.split(',').indexOf(n);
if(g>=0)return A(g,a);
if(n=='IF'){const b=B(W(a[0]));if(J(b))return b;if(b)return W(a[1]);return a.length===3?W(a[2]):false}
if(n=='VLOOKUP'||n=='MATCH'){
const v=W(a[0]);if(J(v))return v;if(v===undefined)return E(_A);
const b=GB(a[1]);if(J(b))return b;
if(n=='VLOOKUP'){
const c=N(W(a[2]));if(J(c))return c;
const ap=a.length<4?true:B(W(a[3]));if(J(ap))return ap;
const ci=c|0;if(ci<1)return E(_v);if(ci>b[2]-b[0]+1)return E(_r);
const p=L(v,R(['g',b[0],b[1],b[0],b[3]]),ap?1:0);if(J(p))return p;
return V((b[0]+ci-1)*1000+b[1]+p-1)}
let ty=1;if(a.length===3){const x=N(W(a[2]));if(J(x))return x;const z=x|0;ty=z>0?1:z<0?-1:0}
if(b[3]>b[1]&&b[2]>b[0])return E(_A);
return L(v,R(a[1]),ty)}
if(n=='INDEX'){
const b=GB(a[0]);if(J(b))return b;
const h=b[3]-b[1]+1,w=b[2]-b[0]+1;
const x=N(W(a[1]));if(J(x))return x;
let row=x|0,col=1;
if(a.length===2){if(h===1&&w>1){col=row;row=1}}
else{const y=N(W(a[2]));if(J(y))return y;col=y|0}
if(row<1||row>h||col<1||col>w)return E(row<1||col<1?_v:_r);
return V((b[0]+col-1)*1000+b[1]+row-1)}
if(n=='LEFT'||n=='RIGHT'){
const t=T(W(a[0]));if(J(t))return t;
const x=a.length===2?N(W(a[1])):1;if(J(x))return x;const k=x|0;
if(k<0)return E(_v);
return n=='LEFT'?t.slice(0,k):k?t.slice(-k):''}
if(n=='LEN'){const t=T(W(a[0]));if(J(t))return t;return t.length}
if(n=='DATE'){
if(a.length!==3)return E(_v);
const y=a.map(x=>N(W(x))),e=y.find(J);if(e)return e;
const Yr=y[0]|0;if(Yr<1900||Yr>9999)return E(_m);
const m=y[1]|0,d=y[2]|0,q=new Date(0);q.setUTCFullYear(Yr+_l((m-1)/12),((m-1)%12+12)%12,d);const t=q.getTime()/864e5,s=t+25569-(t<-25508);if(s<61||s>2958465)return E(_m);
return s}
const h='YEAR,MONTH,DAY'.split(',').indexOf(n);
if(h>=0){if(a.length!==1)return E(_v);const y=a.map(x=>N(W(x))),e=y.find(J);if(e)return e;const s=_l(y[0]);if(s<61||s>2958465)return E(_m);const q=new Date((s-25569)*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][h]}
return E(_N)}
function W(a){a=a||['g'];switch(a[0]){
case'v':return a[1];
case'x':case'g':return E(a[0]=='x'?_N:_v);
case'r':return V(a[1]*1000+a[2]);
case'u':{const v=W(a[2]),x=N(v);if(J(x))return x;return a[1]=='%'?x/100:x===0?0:-x}
case'o':return G(a[1],W(a[2]),W(a[3]))
case'f':return F(a[1],a[2])}}
function LT(c){return c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:!isNaN(+c)&&c!==''?+c:c}
function FM(v){return v===undefined?'0':typeof v=='number'?''+v:typeof v=='string'?'"'+v+'"':typeof v=='boolean'?(v?'TRUE':'FALSE'):v.e}
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I)){
Y={};const fk=[];VS={};
for(const ln of(fs.readFileSync(I+'/'+id+'/workbook.txt')+'').split('\n')){const[rf,ct]=ln.split('\t');if(ct===undefined)continue;const cc=rf.charCodeAt(0)-65,rr=+rf.slice(1),k=cc*1000+rr;if(ct[0]=='='){SF=0;Y[k]={f:P(ct.slice(1),cc,rr)};fk.push([k,rf]);if(SF)VS[k]=1}else Y[k]={v:LT(ct)}}
Z={};
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',fk.map(([k,r])=>r+'\t'+FM(V(k))+'\n').join(''))}
