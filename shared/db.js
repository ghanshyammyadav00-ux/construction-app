/* Shared data layer. Dono app (contractor + admin) isi se data padhte/likhte hain.
   Abhi: browser localStorage (same domain par dono app sync). Baad me: yahi functions
   Firebase/Firestore + Cloudflare R2 se badal dein, baaki app ka code nahi badlega. */
(function(){
const P='sk_',L=new Set(),day=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const DB={
 PL:{Basic:{p:499,mb:2000,u:3},Pro:{p:999,mb:10000,u:10},Premium:{p:1999,mb:30000,u:30}},
 get(k,d){try{const v=localStorage.getItem(P+k);return v?JSON.parse(v):d}catch(x){return d}},
 set(k,v){const s=JSON.stringify(v);try{if(localStorage.getItem(P+k)!==s)localStorage.setItem(P+k,s);return true}catch(x){alert('Storage bhar gaya. Backup lekar purani file hatayein.');return false}},
 del(k){localStorage.removeItem(P+k)},
 on(f){L.add(f)},
 reset(){Object.keys(localStorage).filter(k=>k.startsWith(P)).forEach(k=>localStorage.removeItem(k))},
 accounts(){let a=DB.get('acc');if(!a){a=[
  {id:1,n:'Sharma Constructions',vil:'Tilda',ph:'98270 11111',pl:'Pro',blk:false,till:day(12),email:'owner@sharma.in',pw:'1234'},
  {id:2,n:'Verma Builders',vil:'Kharora',ph:'98270 22222',pl:'Basic',blk:false,till:day(1),email:'owner@verma.in',pw:'1234'},
  {id:3,n:'Yadav & Sons',vil:'Neora',ph:'98270 33333',pl:'Premium',blk:false,till:day(25),email:'owner@yadav.in',pw:'1234'},
  {id:4,n:'Patel Infra',vil:'Tilda',ph:'98270 44444',pl:'Basic',blk:true,till:day(-5),email:'owner@patel.in',pw:'1234'}];DB.set('acc',a)}return a}
};
addEventListener('storage',ev=>{if(ev.key&&ev.key.indexOf(P)==0)L.forEach(f=>f(ev.key.slice(P.length)))});
window.DB=DB})();
