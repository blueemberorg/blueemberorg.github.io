/* sektör bölümlerinin işlemleri: telefon da panel de aynı işlemi çağırır */
const MD=(()=>{const g=(k,i)=>S[k].find(x=>(x.no||x.id)===i),yid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const sonNo=(k,o)=>o+'-'+(1+Math.max(0,...S[k].map(x=>+(/(\d+)$/.exec(x.no)||[0,0])[1])));
const bugun=()=>'Bugün '+saat();
const har=(u,q,n,k)=>{S.hr.unshift([bugun(),u,q,n,k||'Murat Kaya']);S.hr=S.hr.slice(0,60)};
return {g,yid,sonNo,bugun,har,
/* üretim */
ptD:p=>p.gc?'Geri çağrıldı':p.a>5?'Tamamlandı':p.a?'Üretimde':'Planlandı',
ptY:p=>Math.min(100,Math.round((p.a+(p.a===3&&p.sure?p.gec/p.sure:0))/6*100)),
ptIleri(p,not){if(p.a>5)return;const k=p.a;if(not)p.lg[k]=not;else if(!/\d\d:\d\d/.test(p.lg[k]))p.lg[k]=(p.lg[k]?p.lg[k]+', ':'')+saat();p.a++;if(p.a===4)p.gec=p.sure;const t=`${p.no}: ${low(ASM[k][0])} tamamlandı`;bildir('factory',t,p.u,'uretim/'+p.no);return t},
ptEkle(x){const p=Object.assign({no:sonNo('pt','P-2611'),rc:'',g:BOSF,br:0,net:0,fire:0,a:0,bas:bugun(),hed:'Yarın 17:00',hat:'Fırın 1',us:'',isi:160,sure:40,gec:0,lg:['','','','','',''],dg:[],gc:0},x);S.pt.unshift(p);return p},
geri(p){p.gc=1;const n=p.dg.filter(d=>d[0]).length;bildir('warning',`${p.no} geri çağrıldı`,`${n} bayiye bildirim gitti`,'izle/'+p.no);return `${p.no} geri çağrıldı, ${n} bayiye bildirim gitti`},
/* tekstil */
vS:v=>v.se.reduce((a,b)=>a+b,0),vT:v=>v.rn.reduce((a,r)=>a+r[2].reduce((x,y)=>x+y,0),0),
rSeri:(v,r)=>Math.min(...r[2].map((q,i)=>Math.floor(q/v.se[i]))),
seriSat(v,c,M,kn,on){let n=0;const L=[];M.forEach((m,i)=>{const q=m.reduce((a,b)=>a+b,0);if(!q)return;n+=q;m.forEach((x,j)=>v.rn[i][2][j]=Math.max(0,v.rn[i][2][j]-x));L.push(v.rn[i][0]+' '+q)});const o=sipAc(c,null,kn,on,Math.round(n*v.f*1.1),n);o.nt=`${v.n}: ${L.join(', ')}`;o.kl=L.length;o.vr=[v.id,L.join(', '),n,v.f];return o},
irsKes(c,kl,ar,e=1){const x={no:sonNo('irs','IRS'),c,z:bugun(),ar,kl,e,d:1};S.irs.unshift(x);bildir('receipt_long',x.no+' irsaliyesi kesildi',C(c).n,'depo');return x},
/* depo */
sayim(rf,u,sa,k){const p=P(u),x={id:yid(),rf,u,si:p.st,sa,k,z:bugun(),d:p.st===sa?1:0};S.sy.unshift(x);bildir('inventory_2',`${rf} sayıldı`,x.d?'Fark yok':`${p.n}: ${sa-p.st>0?'+':''}${sa-p.st} ${p.b} fark`,'depo');return x},
sayimOnay(x){const p=P(x.u),f=x.sa-x.si;p.st=Math.max(0,p.st+f);x.d=1;har(x.u,f,'Sayım farkı, '+x.rf,x.k)},
iade(c,u,q,ne,f){const p=P(u),x={no:sonNo('ia','IAD'),c,u,q,ne,t:p.p*q,z:bugun(),d:0,f:f||''};S.ia.unshift(x);S.ony.unshift(['a'+yid(),'iade','İade talebi',C(c).n,`${q} ${p.b} ${p.n}, ${tl(x.t)}`,c,x.no]);bildir('assignment_return',C(c).n+' iade bildirdi',`${q} ${p.b} ${p.n}`,'depo');return x},
/* teklif */
tkT(t){const b=t.kl.reduce((a,k)=>a+k[2]*k[3],0),i=b*t.is/100,v=t.vn?2500:0,k=(b-i+v)*.2;return {b,i,v,k,t:b-i+v+k}},
tkD(t,d){t.d=d;const y=`${t.no} ${low(TKD[d])}`;bildir('request_quote',y,C(t.c).n,'teklif/'+t.no);if(d===2&&!t.sp){const o=sipAc(C(t.c),null,'Teklif',0,Math.round(MD.tkT(t).t),t.kl.reduce((a,k)=>a+Math.ceil(k[2]),0));o.nt=t.no+', '+t.pj;o.tk=t.no;t.sp=o.no}return y},
/* sevkiyat */
svIleri(s){if(s.d>2)return;s.d++;const a=bul(S.arc,s.ar);if(a){if(s.d===1){a.d='Yolda';a.dd=0;a.dt=s.gz.length}if(s.d===3){a.d='Depoda';a.dd=a.dt}}const t=`${s.no} ${low(SKD[s.d])}`;bildir('local_shipping',t,a?a.pl:'','sevk/'+s.no);return t},
/* servis */
ekN:i=>{const e=S.ekp.find(x=>x.id===i);return e?e.n:'Ekip atanmadı'},
isAta(x,e){x.e=e;const t=`${x.no}: ${MD.ekN(e)}${e?' atandı':''}`;bildir('engineering',t,x.m,'servis/'+x.no);return t},
isIleri(x){if(x.d>2)return;x.d++;if(x.d===3){x.kt=[1,1,1,1];if(!x.al){x.al=1;S.tahs+=x.t;S.th.unshift([x.m,x.t,/art/.test(x.od)?'Kart':/Hav/.test(x.od)?'Havale':'Nakit',saat(),MD.ekN(x.e)])}}const t=`${x.no} ${low(SVD[x.d])}`;bildir('engineering',t,x.m,'servis/'+x.no);return t},
/* abonelik ve tur */
abSip(b,q){S.dr.push({id:'d'+yid(),n:b.n,ad:b.ad,u:`${q} ${low(b.u)}`,q,t:b.od==='Jeton'?0:q*85,od:b.od,bs:b.bs,d:0,nt:'',f:''});if(b.od==='Jeton')b.jt=Math.max(0,b.jt-q);const t=`${b.n}: ${q} adet sipariş turda`;bildir('water_drop',t,b.ad,'abone');return t},
drTes(d,yok){d.d=yok?2:1;if(!yok){S.as2.dm=Math.max(0,S.as2.dm-d.q);S.as2.bo+=+d.bs||0;S.as2.th+=d.t;if(d.t){S.tahs+=d.t;S.th.unshift([d.n,d.t,/art/.test(d.od)?'Kart':'Nakit',saat(),'Dağıtım turu'])}}const t=`${d.n}: ${yok?'adreste yok':'teslim edildi'}`;bildir(yok?'info':'where_to_vote',t,d.u,'abone');return t},
/* mesaj */
msj(i,m,kim){let s=S.ms.find(x=>x.id===i);if(!s){const e=bul(S.ek,i)||C(i);s={id:i,n:e?e.n:i,r:e&&e.r||'Bayi',o:0,l:[]};S.ms.unshift(s)}s.l.push([kim,m,saat()]);if(kim==='k')s.o++;else s.q=(s.q||0)+1;S.ms=[s,...S.ms.filter(x=>x!==s)];return s},
/* faturalar siparişlerden çıkar, ayrıca girilmez */
fat:c=>S.sip.filter(o=>o.d&&o.d<4&&(!c||o.c===c)).map(o=>({no:'FAT-2026-'+o.no.slice(3),o,c:o.c,z:o.z,t:o.t,d:o.d===3?1:0})),
sepet(k,u,q){const L=S.spt[k],x=L.find(a=>a[0]===u);if(x)x[1]=Math.max(0,x[1]+q);else L.push([u,q]);S.spt[k]=L.filter(a=>a[1]>0&&bul(S.pr,a[0]))},
sepT(k){const L=S.spt[k].filter(a=>bul(S.pr,a[0])),b=L.reduce((a,[u,q])=>a+P(u).p*q,0),ko=L.reduce((a,x)=>a+x[1],0),km=S.km.find(m=>m.id==='m1'),i=km&&km.on&&ko>=15?km.is:0;return {L,b,ko,i,is:b*i/100,k:b*(1-i/100)*.2,t:b*(1-i/100)*1.2}},
sepSip(k,c,kn,nt){const T=MD.sepT(k);if(!T.L.length)return;const o=sipAc(c,T.L.map(([u,q])=>[u,q,Math.round(P(u).p*(1-T.i/100)*100)/100]),kn,1);o.nt=nt||'';if(T.i){const m=g('km','m1');m.ku++;m.cr+=o.t}S.spt[k]=[];bildir('shopping_cart',c.n+' sipariş verdi',`${o.ko} koli, ${tl(o.t)}`,'siparis/'+o.no);return o},
rota:()=>{const s=saha(),L=S.mu.filter(m=>m.rep===s);return L.map(m=>({m,z:(m.zy||0)}))}
}})();
