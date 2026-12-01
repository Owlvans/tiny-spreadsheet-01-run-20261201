import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[A,B,C,D,F,G,H]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),J=v=>v?.e,db=()=>{throw B};
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s,rf){
 const t=[];let m,i=0;R.lastIndex=0;
 while((m=R.exec(s)))t.push(m);
 const o=v=>t[i]?.[5]===v;
 const pr=x=>[x.charCodeAt(0)-64,+x.slice(1)];
 const b=(n,x)=>()=>{let a=n();while(x.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a;};
 const r=()=>{
  const e=t[i++];
  if(e[1])return['l',+e[1]];
  if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')];
  if(e[3]){
   const a=e[3].replaceAll('$','').split(':'),p=pr(a[0]),q=a[1]?pr(a[1]):p;
   return rf[rf.length]=['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1]),p[0]===q[0]&&p[1]===q[1]];
  }
  if(e[4]){
   const w=e[4].toUpperCase();
   if(o('(')){
    const a=[];i++;
    while(!o(')')){a.push(c());if(o(','))i++;}
    i++;return['f',w,a];
   }
   if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];
   return['n',w];
  }
  const a=c();return i++,a;
 };
 const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:r();
 const p=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;};
 const c=b(b(b(b(b(p,'^'),'*/'),'+-'),'&'),'=<><><=>=');
 return c();
}
function W(t){
 const s={},h=[];
 for(const l of t.split('\n'))if(l){
  const[r,x]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),cell={c,r:n,k:r};
  if(x[0]==='='){cell.rf=[];cell.ast=P(x.slice(1),cell.rf);h.push(cell);}
  else cell.v=x[0]==="'"?x.slice(1):({TRUE:true,FALSE:false})[x]??(/^-?\d+(\.\d+)?$/.test(x)?+x:x);
  s[n*32+c]=cell;
 }
 for(const f of h){
  f.dp=[];
  for(const n of f.rf){
   if(n[5]){const g=s[n[2]*32+n[1]];g&&g.ast&&f.dp.push(g);}
   else for(const x of h)if(x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4])f.dp.push(x);
  }
 }
 for(const f of h){
  const st=[...f.dp];
  let c=0;
  while(!c&&st.length){const n=st.pop();n===f?(f.ci=1,c=1):n.vt===f||(n.vt=f,st.push(...n.dp));}
 }
 const fi=x=>isFinite(x)?x:th(G);
 const nn=(v,w)=>v??({number:0,string:'',boolean:false})[typeof w];
 const th=x=>{if(J(x))throw x;return x;};
 const v=(a,b)=>{
  const x=s[b*32+a];
  if(!x)return null;
  if(!x.ast)return x.v;
  if(x.ci)return H;
  if(x.v==null){try{x.v=E(x.ast)??0}catch(e){x.v=e}}
  return x.v;
 };
 const N=x=>typeof x==='number'?x:x==null?0:typeof x==='boolean'?+x:(m=>m?m[2]==='%'?+m[1]/100:+m[1]:db())(/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(x));
 const S=x=>typeof x==='string'?x:x==null?'':typeof x==='boolean'?(x?'TRUE':'FALSE'):''+ +x.toPrecision(15);
 const Q=x=>typeof x==='boolean'?x:x==null?false:typeof x==='number'?!!x:({TRUE:true,FALSE:false})[x.toUpperCase()]??db();
 const k=x=>typeof x==='number'?0:typeof x==='string'?1:2;
 const Z=(a,b)=>{
  const x=k(a),y=k(b);
  if(x!==y)return x<y?-1:1;
  if(x===1){a=a.toLowerCase(),b=b.toLowerCase();}
  return(a>b)-(a<b);
 };
 const q=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(v(c,r));return o;};
 const u=a=>{const o=[];for(const n of a)for(const y of n[0]==='g'?q(n):[N(E(n))]){th(y);if(typeof y==='number')o.push(y);}return o;};
 const l=(x,a,t)=>{if(x==null||J(x))return -1;let f=-1;for(let n=0;n<a.length;n++){const y=a[n];if(y==null||J(y)||k(y)!==k(x))continue;if(!t){if(!Z(y,x))return n;}else if(t>0?Z(y,x)<=0:Z(y,x)>=0)f=n;else break;}return f;};
 const iw=x=>Math.trunc(N(E(x)));
 const j=(a,x,y)=>a.length>=x&&a.length<=y;
 function L(a,f){
  if(!j(a,1,2))throw B;
  const t=S(E(a[0])),n=a.length===2?iw(a[1]):1;
  if(n<0)throw B;
  return f?t.slice(0,n):n?t.slice(-n):'';
 }
 function U(a,k){
  if(!j(a,1,1))throw B;
  let n=Math.floor(N(E(a[0])));
  if(n<61||n>2958465)throw G;
  return+new Date((n-25569)*864e5).toISOString().slice([0,5,8][k],[4,7,10][k]);
 }
 const M={
  SUM:a=>fi(u(a).reduce((s,v)=>s+v,0)),
  AVERAGE:a=>{const x=u(a);if(!x.length)throw A;return fi(x.reduce((s,v)=>s+v,0)/x.length);},
  MIN:a=>{const x=u(a);return x.length?Math.min(...x):0;},
  MAX:a=>{const x=u(a);return x.length?Math.max(...x):0;},
  COUNT:a=>{let n=0;for(const x of a){if(x[0]==='g'){for(const v of q(x))typeof v==='number'&&n++;continue;}let v;try{v=E(x)}catch(e){v=e}if(typeof v==='string')try{v=N(v)}catch(e){v=B}typeof v==='number'||typeof v==='boolean'?n++:0;}return n;},
  IF:a=>{if(!j(a,2,3))throw B;if(Q(E(a[0])))return E(a[1]);return a.length===3?E(a[2]):false;},
  VLOOKUP:a=>{if(!j(a,3,4))throw B;const x=E(a[0]);if(x==null)throw F;const t=a[1];if(t[0]!=='g')throw B;const c=iw(a[2]),p=a.length===4?Q(E(a[3])):true;if(c<1)throw B;if(c>t[3]-t[1]+1)throw C;const i=l(x,q(['g',t[1],t[2],t[1],t[4]]),p?1:0);if(i<0)throw F;return v(t[1]+c-1,t[2]+i);},
  INDEX:a=>{if(!j(a,2,3))throw B;const t=a[0];if(t[0]!=='g')throw B;let r=iw(a[1]),c=a.length===3?iw(a[2]):1;if(a.length<3&&t[2]===t[4]&&t[3]>t[1])c=r,r=1;if(r<1||c<1)throw B;if(r>t[4]-t[2]+1||c>t[3]-t[1]+1)throw C;return v(t[1]+c-1,t[2]+r-1);},
  MATCH:a=>{if(!j(a,2,3))throw B;const x=E(a[0]);if(x==null)throw F;const t=a[1];if(t[0]!=='g')throw B;let n=a.length===3?Math.sign(iw(a[2])):1;if(t[2]!==t[4]&&t[1]!==t[3])throw F;const i=l(x,q(t),n);if(i<0)throw F;return i+1;},
  CONCAT:a=>{let s='';for(const x of a){const y=x[0]==='g'?q(x):[E(x)];for(const v of y)s+=S(th(v));}return s;},
  LEFT:a=>L(a,1),
  RIGHT:a=>L(a,0),
  LEN:a=>{if(!j(a,1,1))throw B;return S(E(a[0])).length;},
  DATE:a=>{if(!j(a,3,3))throw B;const p=a.map(iw);if(p[0]<1900||p[0]>9999)throw G;const w=new Date(0);w.setUTCFullYear(p[0],p[1]-1,1);const s=w/864e5+p[2]-1+25569;if(s<61||s>2958465)throw G;return s;},
  YEAR:a=>U(a,0),
  MONTH:a=>U(a,1),
  DAY:a=>U(a,2),
 };
 const E=n=>{
  const k=n[0];
  if(k==='l')return n[1];
  if(k==='g'){if(!n[5])throw B;return th(v(n[1],n[2]));}
  if(k==='n')throw D;
  if(k==='u')return n[1]==='+'?E(n[2]):-N(E(n[2]))||0;
  if(k==='p')return N(E(n[1]))/100;
  if(k==='f')return th((M[n[1]]||(()=>{throw D})())(n[2]));
  const o=n[1];let a=E(n[2]),b=E(n[3]);
  if(o==='&')return S(a)+S(b);
  if('=<>'.includes(o[0])){
   a=nn(a,b);b=nn(b,a);
   const x=Z(a,b);
   return{'=':x===0,'<>':x!==0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o];
  }
  let x=N(a);const y=N(b);
  if(o==='/')return y===0?th(A):fi(x/y);
  if(o==='^'){
   if(x===0)return y===0?th(G):y<0?th(A):0;
   return isNaN(x=Math.pow(x,y))?th(G):fi(x);
  }
  return fi(o==='+'?x+y:o==='-'?x-y:x*y);
 };
 const g=x=>J(x)?x.e:typeof x==='boolean'?(x?'TRUE':'FALSE'):typeof x==='number'?''+x:JSON.stringify(x);
 return h.map(x=>x.k+'\t'+g(v(x.c,x.r))+'\n').join``;
}
for(const i of fs.readdirSync(I))fs.mkdirSync(O+'/'+i,{recursive:true}),fs.writeFileSync(O+'/'+i+'/values.txt',W(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')));
