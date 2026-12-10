/* Level Up Finanzen – App-Logik. Klassisches Skript (kein Modul), alles in einem Block, damit nichts global wird. */
{
const CFG=self.APP_CONFIG||{NAME:'Level Up Finanzen',SHORT_NAME:'Level Up',VERSION:'dev'},APP_NAME=CFG.NAME,APP_VERSION=CFG.VERSION;document.title=APP_NAME;
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const p2=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const today=()=>dkey(new Date());
const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dkey(d)};
const eur=(n,dec)=>new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',maximumFractionDigits:dec??0,minimumFractionDigits:dec??0}).format(n||0);
const num=v=>{const n=parseFloat(String(v).replace(/\./g,'').replace(',','.'));return isFinite(n)?n:0};
const numIn=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:0};
const weekKey=()=>{const d=new Date();const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return dkey(d)};
const INC=[{id:'i1',name:'Nebenjob',color:'#0f9d6a',icon:'work'},{id:'i2',name:'Rückerstattung',color:'#00a6d6',icon:'refund'},{id:'i3',name:'Geschenk',color:'#e83a8f',icon:'gift'},{id:'i4',name:'Verkauf',color:'#ff8a00',icon:'coins'},{id:'i5',name:'Sonstiges',color:'#5b6280',icon:'tag'}];
const ICONS={cart:'<path d="M3 4h2l2.4 11h10.6l2-8H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
 home:'<path d="M3 11l9-7 9 7v9H4z"/><path d="M10 20v-5h4v5"/>',car:'<path d="M5 16v-5l2-5h10l2 5v5z"/><path d="M3 11h18M7 16v3M17 16v3"/>',
 bus:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M7 18v3M17 18v3"/>',bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 game:'<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4"/><circle cx="15.5" cy="12" r=".6"/><circle cx="17.5" cy="14.5" r=".6"/>',
 food:'<path d="M7 3v18M5 3v5a2 2 0 0 0 4 0V3M17 21V3c-2 0-3 2-3 6h3"/>',coffee:'<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2 2 0 0 1 0 4H16M8 3v3M12 3v3"/>',
 health:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',gift:'<rect x="4" y="10" width="16" height="10"/><rect x="3" y="7" width="18" height="3"/><path d="M12 7v13M12 7C10 3 6 4 7.5 7M12 7c2-4 6-3 4.5 0"/>',
 work:'<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V5h6v3M4 13h16"/>',coins:'<circle cx="12" cy="12" r="9"/><path d="M15 9.5A3 3 0 0 0 12 8c-1.7 0-3 .9-3 2s1.3 2 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-3-1.5M12 6.5V8M12 16v1.5"/>',
 refund:'<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>',receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
 travel:'<path d="M2 12l20-8-7 17-3-7z"/><path d="M12 14l10-10"/>',edu:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
 pet:'<circle cx="12" cy="15" r="4"/><circle cx="6" cy="10" r="1.8"/><circle cx="9.5" cy="6" r="1.8"/><circle cx="14.5" cy="6" r="1.8"/><circle cx="18" cy="10" r="1.8"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',shirt:'<path d="M8 3L3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M3 15h18M8 5v14M16 5v14"/>',
 sport:'<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',music:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
 piggy:'<path d="M4 12a7 6 0 0 1 12-4h3v3l2 1v3h-2l-2 3v3h-3v-2h-4v2H7v-3a6 6 0 0 1-3-6z"/><circle cx="15" cy="11" r=".6"/>',
 tools:'<path d="M15 4a5 5 0 0 0-4.6 6.9L3 18.3 5.7 21l7.4-7.4A5 5 0 0 0 20 9l-3 3-3-1-1-3z"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
 stocks:'<path d="M3 20h18"/><path d="M4 16l5-5 4 3 7-8"/><path d="M15 6h5v5"/>',crypto:'<circle cx="12" cy="12" r="9"/><path d="M9.5 7.5v9M9.5 8H13a2 2 0 0 1 0 4H9.5h4a2 2 0 0 1 0 4h-4M11 6v2M11 16v2"/>',
 building:'<rect x="5" y="3" width="14" height="18"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',gold:'<path d="M2 20l2.5-5h7l2.5 5z"/><path d="M10 20l2.5-5h7l2.5 5z"/><path d="M6 15l2.5-5h7l2.5 5"/>',
 bank:'<path d="M3 9l9-5 9 5z"/><path d="M5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20h18"/>',pension:'<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z"/><path d="M12 12v7a2 2 0 0 0 4 0"/>',
  flame:'<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4 1-6 1-9z"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',loan:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 17l6-6"/><circle cx="9.5" cy="11.5" r="1"/><circle cx="14.5" cy="16.5" r="1"/>',
 drop:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',tv:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 21h8M9 3l3 3 3-3"/>',wine:'<path d="M8 3h8l-1 6a3 3 0 0 1-6 0zM12 12v8M8 21h8"/>',beer:'<path d="M6 8h10v12H6zM16 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2M6 8a3 3 0 0 1 5-2.5A3 3 0 0 1 16 8"/>',pizza:'<path d="M12 21L3 6a14 14 0 0 1 18 0z"/><circle cx="10" cy="10" r="1"/><circle cx="14" cy="13" r="1"/>',train:'<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 10h12M9 21l1-4M15 21l-1-4"/><circle cx="9" cy="13.5" r=".8"/><circle cx="15" cy="13.5" r=".8"/>',bike:'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h5l3 8M10 8l3 8H6M14 5h2"/>',fuel:'<rect x="4" y="3" width="10" height="18" rx="1"/><path d="M4 10h10M14 8l3 2v8a1.5 1.5 0 0 0 3 0V9l-3-3"/>',parking:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 17V7h3a3 3 0 0 1 0 6h-3"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',sofa:'<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M2 18v-5a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5zM5 18v2M19 18v2"/>',bottle:'<path d="M9 3h6M10 3v3L8 9v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V9l-2-3V3M8 13h8"/>',pill:'<rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="M9.5 9.5l5 5"/>',glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 14h4M3 13l2-7h2M21 13l-2-7h-2"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8L20 19M8.5 16L20 5"/>',book:'<path d="M4 20V5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h14M8 7h8"/>',laptop:'<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M2 19h20l-2-4H4z"/>',headphones:'<path d="M4 16v-4a8 8 0 0 1 16 0v4"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',camera:'<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',ticket:'<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z"/><path d="M14 7v2M14 11v2M14 15v2"/>',plant:'<path d="M12 21v-9M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 11c0-4 2-7 7-7 0 4-3 7-7 7z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',cloud:'<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',wallet:'<path d="M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6"/><circle cx="16.5" cy="13.5" r="1.2"/>',euro:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5a4 4 0 1 0 0 7M7 11h6M7 13.5h6"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'};
const INV0=[['inv_boerse','Börse (Aktien/ETFs)','stocks','#2346ff'],['inv_krypto','Kryptowährung','crypto','#ff8a00'],['inv_immo','Immobilie','building','#0fb58f'],['inv_edel','Edelmetalle (Gold, Silber, Kupfer …)','gold','#c9a100'],['inv_tg','Tagesgeld/Festgeld','bank','#00a6d6'],['inv_av','Altersvorsorge','pension','#8a5cff'],['inv_sonst','Sonstige Vermögenswerte','coins','#6b7a90']];
const LIA0=[['lia_kredit','Kredit','loan','#e83a2a'],['lia_immo','Immobilienkredit','home','#e83a8f'],['lia_auto','Autokredit','car','#ff8a00'],['lia_rate','Ratenkauf/Kreditkarte','card','#8a5cff']];
const DEFICON={c1:'cart',c2:'game',c3:'car',c4:'bag',c5:'tag',i1:'work',i2:'refund',i3:'gift',i4:'coins',i5:'tag'};
const GUESS=[[/lebensmittel|einkauf|supermarkt/i,'cart'],[/wohn|miete|haus/i,'home'],[/auto|tank|mobil/i,'car'],[/bahn|bus|öpnv|ticket/i,'bus'],[/restaurant|essen|imbiss/i,'food'],[/café|cafe|kaffee/i,'coffee'],[/gesund|apotheke|arzt|drogerie/i,'health'],[/urlaub|reise/i,'travel'],[/tier|hund|katze/i,'pet'],[/kleid|mode|schuh/i,'shirt'],[/strom|energie|gas/i,'bolt'],[/kino|film|stream/i,'film'],[/sport|fitness/i,'sport'],[/bildung|schule|kurs|buch/i,'edu'],[/gehalt|lohn|job/i,'work'],[/geschenk/i,'gift'],[/handy|telefon|internet/i,'phone'],[/musik|konzert/i,'music'],[/spar/i,'piggy'],[/reparatur|werkzeug|baumarkt/i,'tools'],[/freizeit|spiel|hobby/i,'game'],[/shopping/i,'bag']];
const guessIcon=n=>(GUESS.find(([r])=>r.test(n))||[0,'tag'])[1];
const ico=(n,c,sz)=>`<span class="ci" style="background:${esc(c)}${sz?`;width:${sz}px;height:${sz}px`:''}" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[n]||ICONS.tag}</svg></span>`;
const COLORS=['#2346ff','#ff8a00','#0fb58f','#8a5cff','#e83a8f','#00a6d6','#c9a100'];
const SWATCH=[...COLORS,'#0f9d6a','#e83a2a','#5b6280'];
const fresh0=()=>({v:1,income:2400,cats:[
 {id:'c1',name:'Lebensmittel',budget:350,color:COLORS[0]},{id:'c2',name:'Freizeit',budget:150,color:COLORS[1]},
 {id:'c3',name:'Mobilität',budget:120,color:COLORS[2]},{id:'c4',name:'Shopping',budget:100,color:COLORS[4]},{id:'c5',name:'Sonstiges',budget:80,color:COLORS[3]}],
 fix:[],tx:[],goals:[],xp:0,streak:{last:'',count:0,best:0},days:[],claimed:{},ach:{},calc:{},deps:[],updated:0});
/* ---------- Regelmäßige Einnahmen & Fixkosten: Historie, Intervall, Laufzeit ----------
   Eintrag in S.incs / S.fix: {id, name, amt, hist:[{from:'JJJJ-MM', amt}], intervall, due, start, end, day}
   - hist: Betrag gilt ab Monat 'from' bis zum nächsten Eintrag. Vor dem ersten Eintrag gilt der erste Betrag (alte Monate bleiben so wie bisher).
     Ein Eintrag kann zusätzlich intervall/due tragen, wenn sich das Intervall ab diesem Monat geändert hat (sonst gelten die Werte des Postens).
   - intervall: 'monatlich' | 'vierteljaehrlich' | 'halbjaehrlich' | 'jaehrlich'; due = Fälligkeitsmonat 1–12 (nur bei nicht-monatlich)
   - start/end: erster bzw. letzter Monat ('JJJJ-MM', leer = unbegrenzt); day = Buchungstag (Prognose)
   - amt: immer der Betrag, der im aktuellen Monat gilt (für ältere Programmteile und Backups) */
const IV={monatlich:[1,'Monatlich','Monat'],vierteljaehrlich:[3,'Vierteljährlich','Quartal'],halbjaehrlich:[6,'Halbjährlich','Halbjahr'],jaehrlich:[12,'Jährlich','Jahr']};
const curM=()=>today().slice(0,7);
const ivN=x=>(IV[x.intervall]||IV.monatlich)[0];
function regAt(x,m){const h=x.hist;if(!Array.isArray(h)||!h.length)return{amt:x.amt||0};let v=h[0];for(const e of h){if(e.from<=m)v=e;else break}return v}
const regAmt=(x,m)=>regAt(x,m).amt||0;
function regIv(x,m){const e=regAt(x,m),iv=IV[e.intervall]?e.intervall:x.intervall;return{n:(IV[iv]||IV.monatlich)[0],due:e.intervall?e.due:x.due}}
function regDue(x,m){const c=regIv(x,m);if(c.n===1)return true;const d=c.due||+((x.start||(x.hist&&x.hist[0]&&x.hist[0].from)||m).slice(5,7));return((+m.slice(5,7)-d)%c.n+c.n)%c.n===0}
const regLive=(x,m)=>!(x.start&&m<x.start)&&!(x.end&&m>x.end);
const regFor=(x,m)=>regLive(x,m)&&regDue(x,m)?regAmt(x,m):0;
const regMonthly=(x,m)=>regLive(x,m)?regAmt(x,m)/regIv(x,m).n:0;// Rücklage pro Monat
const incFor=m=>S.incs.reduce((a,x)=>a+regFor(x,m),0);
const fixFor=m=>S.fix.reduce((a,x)=>a+regFor(x,m),0);
const incAvg=(m=curM())=>S.incs.reduce((a,x)=>a+regMonthly(x,m),0);
const fixAvg=(m=curM())=>S.fix.reduce((a,x)=>a+regMonthly(x,m),0);
const regActive=x=>!(x.end&&x.end<curM());
function regNorm(x,from){if(!x.id)x.id='r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);if(!IV[x.intervall])x.intervall='monatlich';
 if(!Array.isArray(x.hist)||!x.hist.length)x.hist=[{from:from||curM(),amt:Math.round((x.amt||0)*100)/100}];x.hist.sort((a,b)=>a.from.localeCompare(b.from));
 if(x.start===undefined)x.start='';if(x.end===undefined)x.end='';if(x.intervall!=='monatlich'&&!(x.due>=1&&x.due<=12))x.due=+((x.start||x.hist[0].from).slice(5,7));x.amt=regAmt(x,curM());return x}
function regSet(x,from,amt,iv,due){x.hist=x.hist.filter(h=>h.from!==from);const e={from,amt:Math.round(amt*100)/100};if(iv){e.intervall=iv;if(iv!=='monatlich')e.due=due}x.hist.push(e);x.hist.sort((a,b)=>a.from.localeCompare(b.from));x.amt=regAmt(x,curM())}
const mLong=m=>MNL[+m.slice(5,7)-1]+' '+m.slice(0,4);
function regLine(x){const m=curM(),n=ivN(x),a=regAmt(x,m),out=[];
 if(n>1)out.push(eur(a,2)+' pro '+IV[x.intervall][2]+' · '+eur(a/n,2)+'/Monat zurücklegen');
 if(n>1){const nx=[0,1,2,3,4,5,6,7,8,9,10,11].map(k=>mAdd(m,k)).find(k=>regLive(x,k)&&regDue(x,k));if(nx)out.push(nx===m?'fällig diesen Monat':'fällig im '+MNL[+nx.slice(5,7)-1])}
 if(x.start&&x.start>m)out.push('ab '+mLong(x.start));if(x.end)out.push(x.end<m?'beendet seit '+mLong(mAdd(x.end,1)):'bis '+mLong(x.end));
 return out.join(' · ')}
function regListHtml(k,all){const inc=k==='inc',arr=inc?S.incs:S.fix,m=curM(),list=arr.filter(x=>all||regActive(x));
 return list.map(x=>{const n=ivN(x),a=regAmt(x,m),ln=regLine(x),off=!regActive(x);return `<div class="kv reg"${off?' style="opacity:.6"':''}><button class="ibtn sp" data-rege="${k}:${esc(x.id)}" style="text-align:left;color:inherit;font:inherit;min-height:40px;flex:1">${esc(x.name)}${ln?`<span class="mute" style="display:block;font-size:13px">${esc(ln)}</span>`:''}</button><span class="num"${inc?' style="color:var(--ok)"':''}>${inc?'+':''}${eur(a,2)}</span><button class="mini" data-regx="${k}:${esc(x.id)}" aria-label="${esc(x.name)} beenden oder löschen">−</button></div>`}).join('')}
function monthOpts(sel,blank){const m=curM(),f=S.tx.map(t=>t.date.slice(0,7)).sort()[0],from=[f||m,mAdd(m,-24)].sort()[0],a=from<mAdd(m,-120)?mAdd(m,-120):from,out=[];
 for(let k=mAdd(m,36);k>=a;k=mAdd(k,-1))out.push(k);if(sel&&!out.includes(sel))out.push(sel);out.sort().reverse();
 return (blank?`<option value="">${blank}</option>`:'')+out.map(k=>`<option value="${k}" ${k===sel?'selected':''}>${mLong(k)}${k===m?' (aktuell)':''}</option>`).join('')}
/* Anlegen / Bearbeiten */
function regEditSheet(k,id){const inc=k==='inc',arr=inc?S.incs:S.fix,old=id&&arr.find(x=>x.id===id),m=curM();if(id&&!old)return;
 const x=old?JSON.parse(JSON.stringify(old)):{name:'',amt:0,hist:[],intervall:'monatlich',start:m,end:''};const a0=old?regAmt(old,m):0,c0=old?regIv(old,m):null;
 const changed=()=>{const a=numIn(q('#rga').value),n=IV[x.intervall][0];return !!old&&q('#rga').value.trim()!==''&&(Math.abs(a-a0)>=.005||n!==c0.n||(n>1&&+q('#rgd').value!==(c0.due||+m.slice(5,7))))};
 const s=sheet(`<h2 style="margin-top:0">${old?esc(old.name):inc?'Einnahme hinzufügen':'Fixkosten oder Abo hinzufügen'}</h2>
 <label for="rgn">Bezeichnung</label><input id="rgn" placeholder="${inc?'z. B. Kindergeld':'z. B. Fitnessstudio'}" value="${esc(x.name)}" maxlength="40" autocomplete="off">
 <label>Intervall</label><div class="chips">${Object.entries(IV).map(([v,[,n]])=>`<button class="chip" type="button" data-iv="${v}" aria-pressed="${x.intervall===v}">${n}</button>`).join('')}</div>
 <div class="grid2"><div><label for="rga" id="rgal"></label><input id="rga" inputmode="decimal" placeholder="0,00" value="${old?String(a0).replace('.',','):''}" autocomplete="off"></div><div id="rgdw"><label for="rgd">Fällig im</label><select id="rgd">${MNL.map((n,i)=>`<option value="${i+1}" ${(x.due||+m.slice(5,7))===i+1?'selected':''}>${n}</option>`).join('')}</select></div></div>
 ${old?`<div id="rgfw" hidden><label for="rgf">Ab wann gilt die Änderung?</label><select id="rgf">${monthOpts(m)}</select><p class="note" style="margin-top:4px">Monate davor behalten ihren bisherigen Betrag und ihr Intervall.</p></div>`:''}
 <div id="rgr" class="note"></div>
 <div class="grid2"><div><label for="rgs">Beginn (optional)</label><select id="rgs">${monthOpts(x.start,'Schon immer')}</select></div><div><label for="rge">Ende (optional)</label><select id="rge">${monthOpts(x.end,'Unbegrenzt')}</select></div></div>
 <label for="rgt">Tag der Buchung (optional)</label><input id="rgt" type="number" min="1" max="31" inputmode="numeric" placeholder="z. B. 1" value="${x.day||''}" style="max-width:120px">
 ${old&&old.hist.length>1?`<h2>Betragsverlauf</h2><div class="card" id="rgh"></div>`:''}
 <button class="btn full" id="rgok" style="margin-top:16px">${old?'Speichern':'Hinzufügen'}</button>
 ${old?`<button class="btn alt full" data-regx="${k}:${esc(old.id)}" style="margin-top:8px;color:var(--coral)">Beenden oder löschen</button>`:''}`,s=>{});
 const q=v=>s.querySelector(v);let hist=old?old.hist.map(h=>({...h})):[];
 const upd=()=>{const n=IV[x.intervall][0];q('#rgal').textContent='Betrag pro '+IV[x.intervall][2]+' (€)';q('#rgdw').style.visibility=n>1?'visible':'hidden';
  const a=numIn(q('#rga').value);q('#rgr').textContent=n>1&&a>0?'Entspricht '+eur(a/n,2)+' pro Monat zum Zurücklegen.':'';
  if(old)q('#rgfw').hidden=!changed();
  const h=q('#rgh');if(h)h.innerHTML=hist.slice().reverse().map(e=>`<div class="kv reg"><span class="sp">ab ${mLong(e.from)}${e.intervall&&e.intervall!=='monatlich'?' · '+IV[e.intervall][1].toLowerCase():''}</span><span class="num">${eur(e.amt,2)}</span>${hist.length>1?`<button class="mini" type="button" data-rgh="${e.from}" aria-label="Eintrag ab ${mLong(e.from)} entfernen">−</button>`:'<span class="mini-sp"></span>'}</div>`).join('')};
 upd();q('#rga').oninput=upd;q('#rgd').onchange=upd;
 s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!s.contains(b))return;
  if(b.dataset.iv){x.intervall=b.dataset.iv;s.querySelectorAll('[data-iv]').forEach(y=>y.setAttribute('aria-pressed',y===b));upd()}
  if(b.dataset.rgh){hist=hist.filter(h=>h.from!==b.dataset.rgh);upd()}
  if(b.dataset.regx){s.remove()}});
 q('#rgok').onclick=()=>{const n=q('#rgn').value.trim().slice(0,40),a=numIn(q('#rga').value),st=q('#rgs').value,en=q('#rge').value,dy=Math.round(+q('#rgt').value);
  if(!n||!(a>0)){toast('Bitte Bezeichnung und Betrag eingeben');return}if(st&&en&&en<st){toast('Das Ende liegt vor dem Beginn');return}
  const before=old?JSON.parse(JSON.stringify(old)):null,t=old||{};
  t.name=n;t.intervall=x.intervall;t.start=st;t.end=en;if(dy>=1&&dy<=31)t.day=dy;else delete t.day;
  if(x.intervall!=='monatlich')t.due=+q('#rgd').value;else delete t.due;
  if(old){const ch=changed();if(ch)hist.forEach(e=>{if(!e.intervall){e.intervall=before.intervall||'monatlich';if(before.due)e.due=before.due}});t.hist=hist;
   if(ch)regSet(t,q('#rgf').value||m,a,x.intervall,+q('#rgd').value);else t.amt=regAmt(t,m)}
  else{t.hist=[{from:st||m,amt:Math.round(a*100)/100}];regNorm(t);arr.push(t)}
  S.income=incFor(m);checkAch();save();s.remove();render();regRefresh();
  if(old)toast(n+' gespeichert',()=>{const i=arr.indexOf(t);if(i<0)return;arr[i]=before;S.income=incFor(curM());save();render();regRefresh()});else toast(n+' hinzugefügt')}}
/* Beenden (Historie bleibt) oder komplett löschen */
function regEndSheet(k,id,hydra){const inc=k==='inc',arr=inc?S.incs:S.fix,x=arr.find(y=>y.id===id),m=curM();if(!x)return;
 sheet(`<h2 style="margin-top:0">${hydra?'Gekündigt?':'„'+esc(x.name)+'“ beenden'}</h2>
 <p class="mute" style="margin-top:0">${hydra?'„'+esc(x.name)+'“ endet. Vergangene Monate behalten den Betrag.':'Beenden behält den Betrag in vergangenen Monaten, damit Auswertungen, Sparquoten und Badges stimmen.'}</p>
 <label for="ree">${inc?'Letzte Zahlung im':'Letzte Abbuchung im'}</label><select id="ree">${monthOpts(x.end&&x.end<=mAdd(m,36)?x.end:m)}</select>
 <button class="btn full" id="reok" style="margin-top:16px">${hydra?'Gekündigt · Kopf abschlagen':'Beenden'}</button>
 ${hydra?'':`<button class="btn alt full" id="redel" style="margin-top:8px;color:var(--coral)">Komplett löschen (auch aus vergangenen Monaten)</button>`}`,s=>{
  s.querySelector('#reok').onclick=()=>{const before=x.end,en=s.querySelector('#ree').value;if(x.start&&en<x.start){toast('Das Ende liegt vor dem Beginn');return}x.end=en;x.amt=regAmt(x,m);S.income=incFor(m);
   if(hydra){S.boss.sp.hydra.cut.push(x.name);ding('crit');save();s.remove();render();regRefresh();toast('Kopf abgeschlagen: '+x.name);return}
   save();s.remove();render();regRefresh();toast(x.name+' endet '+mLong(en),()=>{x.end=before;save();render();regRefresh()})};
  const d=s.querySelector('#redel');if(d)d.onclick=()=>{if(!d.dataset.sure){d.dataset.sure=1;d.textContent='Wirklich komplett löschen?';return}const i=arr.indexOf(x);if(i<0)return;arr.splice(i,1);S.income=incFor(m);save();s.remove();render();regRefresh();
   toast(x.name+' gelöscht',()=>{arr.splice(Math.min(i,arr.length),0,x);S.income=incFor(curM());save();render();regRefresh()})}})}
function regRefresh(){const a=document.querySelector('#layer #ix'),b=document.querySelector('#layer #fx');if(a)a.innerHTML=regListHtml('inc',1)||'<p class="mute" style="margin:6px 0 0">Noch keine.</p>';if(b)b.innerHTML=regListHtml('fix',1)||'<p class="mute" style="margin:6px 0 0">Noch keine.</p>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rege],[data-regx],[data-regadd]');if(!b)return;
 if(b.dataset.rege){const [k,id]=b.dataset.rege.split(':');regEditSheet(k,id);return}
 if(b.dataset.regx){const [k,id]=b.dataset.regx.split(':');regEndSheet(k,id);return}
 if(b.dataset.regadd)regEditSheet(b.dataset.regadd)});
const migrate=o=>{if(!Array.isArray(o.incs))o.incs=[{name:'Gehalt',amt:typeof o.income==='number'?o.income:2400}];if(!Array.isArray(o.incCats))o.incCats=INC.map(c=>({...c}));
 [...o.cats,...o.incCats].forEach(c=>{if(!ICONS[c.icon])c.icon=DEFICON[c.id]||guessIcon(c.name)});
 o.prefs=Object.assign({theme:'system',sound:true,anim:true},o.prefs||{});if(!o.badges)o.badges={};
 if(!Array.isArray(o.assets))o.assets=INV0.map(([id,name,icon,color])=>({id,name,icon,color,hist:[],src:{type:'manual'}}));
 if(!o.assets.some(a=>a.id==='inv_sonst')&&!o.migSonst){const [id,name,icon,color]=INV0.find(x=>x[0]==='inv_sonst');o.assets.push({id,name,icon,color,hist:[],src:{type:'manual'}})}o.migSonst=1;
 o.assets.forEach(a=>{if(a.id==='inv_edel'&&a.name==='Edelmetalle')a.name=INV0.find(x=>x[0]==='inv_edel')[1]});
 if(!Array.isArray(o.liabs))o.liabs=LIA0.map(([id,name,icon,color])=>({id,name,icon,color,hist:[],rate:0,zins:0,end:''}));
 o.goals.forEach(g=>{if(g.link===undefined)g.link=null;if(!g.ms)g.ms={};if(!g.icon)g.icon=g.fire?'sun':'piggy';if(!g.color)g.color=g.fire?'#c99400':'#8a5cff';if(g.doneAt&&g.xpOk===undefined)g.xpOk=true});
 if(!o.coll)o.coll={items:{},act:{}};if(!o.boss)o.boss={debt:{},month:{},sp:{}};if(!o.prefs.hint)o.prefs.hint={near:true,mstart:true,mend:true};if(!o.calcIn)o.calcIn={};if(!o.bk)o.bk={last:null,months:[],every:30,snooze:null};if(!Array.isArray(o.impTpl))o.impTpl=[];if(!o.impRules)o.impRules={};if(!Array.isArray(o.imports))o.imports=[];if(!Array.isArray(o.tags))o.tags=[];if(!o.rep)o.rep={seen:{},note:null};if(!o.fc)o.fc={bal:null,snap:{}};if(!Array.isArray(o.plans))o.plans=[];
 /* Schema 2 (Teil C): regelmäßige Posten bekommen id, Betragshistorie, Intervall, Beginn/Ende. Erster Historien-Monat = Monat der ersten Buchung, sonst aktueller Monat. Alte Monate rechnen unverändert. */
 const f0=(o.tx||[]).map(t=>t.date).filter(Boolean).sort()[0];[...o.incs,...o.fix].forEach(x=>regNorm(x,f0?f0.slice(0,7):today().slice(0,7)));
 const ids=new Set();[...o.incs,...o.fix].forEach(x=>{if(ids.has(x.id))x.id='r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);ids.add(x.id)});
 o.schema=Math.max(o.schema||1,2);return o};
const fresh=()=>migrate(fresh0());
const incomeSum=()=>incFor(curM());// Betrag im aktuellen Monat
let S=fresh();// wird in boot() aus dem Speicher geladen

/* ---------- Speicherschicht (store) ----------
   IndexedDB 'lvlfin_data': Object Store 'state' (Schlüssel 'main' = App-Stand S) und 'receipts' ({id, blob, ts}, Belege als Blob).
   Fallback ohne IndexedDB: localStorage ('lvlfin' bzw. 'lvlfin_r_<id>' als Data-URL) wie in früheren Versionen.
   Die App spricht nur über store.* mit dem Speicher. Ein späterer Cloud-Sync hängt sich an SYNC (siehe unten), nicht an store. */
const dataToBlob=u=>{const i=u.indexOf(','),mime=(u.slice(0,i).match(/data:([^;,]+)/)||[0,'application/octet-stream'])[1];return new Blob([unb64(u.slice(i+1))],{type:mime})};
const blobToData=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(r.error);r.readAsDataURL(b)});
const store={mode:null,db:null,NAME:'lvlfin_data',
 async init(){if(this.mode)return this.mode;try{if(!window.indexedDB)throw 0;this.db=await new Promise((ok,no)=>{const r=indexedDB.open(this.NAME,1);
   r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('state'))d.createObjectStore('state');if(!d.objectStoreNames.contains('receipts'))d.createObjectStore('receipts',{keyPath:'id'})};
   r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);r.onblocked=()=>no(new Error('blocked'))});
  await this._tx('state','readonly',s=>s.get('main'));this.mode='idb'}catch(e){this.db=null;this.mode='ls'}return this.mode},
 _tx(name,mode,fn){return new Promise((ok,no)=>{const t=this.db.transaction(name,mode),st=t.objectStore(name);let res;const q=fn(st);if(q)q.onsuccess=()=>{res=q.result};t.oncomplete=()=>ok(res);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error||new Error('abort'))})},
 async getState(){if(this.mode==='idb')return(await this._tx('state','readonly',s=>s.get('main')))||null;try{const r=localStorage.getItem('lvlfin');return r?JSON.parse(r):null}catch(e){return null}},
 async putState(o){if(this.mode==='idb')return this._tx('state','readwrite',s=>s.put(o,'main'));localStorage.setItem('lvlfin',JSON.stringify(o))},
 async getRc(id){if(this.mode==='idb'){const r=await this._tx('receipts','readonly',s=>s.get(id));return r?r.blob:null}try{const v=localStorage.getItem('lvlfin_r_'+id);return v?dataToBlob(v):null}catch(e){return null}},
 async putRc(id,blob){if(this.mode==='idb')return this._tx('receipts','readwrite',s=>s.put({id,blob,ts:Date.now()}));localStorage.setItem('lvlfin_r_'+id,await blobToData(blob))},
 async delRc(id){if(this.mode==='idb')return this._tx('receipts','readwrite',s=>s.delete(id));try{localStorage.removeItem('lvlfin_r_'+id)}catch(e){}},
 async clearRc(){if(this.mode==='idb')return this._tx('receipts','readwrite',s=>s.clear());Object.keys(localStorage).filter(k=>k.startsWith('lvlfin_r_')).forEach(k=>localStorage.removeItem(k))},
 async rcCount(){if(this.mode==='idb')return this._tx('receipts','readonly',s=>s.count());return Object.keys(localStorage).filter(k=>k.startsWith('lvlfin_r_')).length},
 async persist(){try{if(navigator.storage&&navigator.storage.persist){if(await navigator.storage.persisted())return true;return await navigator.storage.persist()}}catch(e){}return false},
 async info(){const o={mode:this.mode,persisted:false,usage:null,quota:null};try{if(navigator.storage){if(navigator.storage.persisted)o.persisted=await navigator.storage.persisted();if(navigator.storage.estimate){const e=await navigator.storage.estimate();o.usage=e.usage;o.quota=e.quota}}}catch(e){}return o},
 /* Einmalige Übernahme aus localStorage. Alte Einträge werden erst gelöscht, wenn die Kopie in IndexedDB nachweislich stimmt. */
 async migrateLS(){if(this.mode!=='idb')return{state:false,rc:0};const out={state:false,rc:0,fail:0};let raw=null;try{raw=localStorage.getItem('lvlfin')}catch(e){}
  if(raw){try{const ls=JSON.parse(raw),cur=await this.getState();if(!cur||(ls.updated||0)>(cur.updated||0)){await this.putState(ls);const back=await this.getState();if(JSON.stringify(back)!==JSON.stringify(ls))throw new Error('verify')}
    out.state=true}catch(e){out.fail++}}
  let keys=[];try{keys=Object.keys(localStorage).filter(k=>k.startsWith('lvlfin_r_'))}catch(e){}
  for(const k of keys){try{const u=localStorage.getItem(k),id=k.slice(9),b=dataToBlob(u);await this.putRc(id,b);const back=await this.getRc(id);if(!back||back.size!==b.size)throw new Error('verify');localStorage.removeItem(k);out.rc++}catch(e){out.fail++}}
  if(out.state&&!out.fail){try{localStorage.removeItem('lvlfin')}catch(e){}}return out}};

/* ---------- Speichern: S bleibt im Speicher, save() schreibt entprellt über store ---------- */
let READY=false,saveErr=false,wT=null;
/* Cloud-Sync (später, z. B. Pro mit Supabase): SYNC.provider = {async pull()->state|null, async push(state), async pullReceipt(id)->Blob|null, async pushReceipt(id,blob)}.
   Heute ist kein Provider gesetzt: Alle Daten bleiben nur auf diesem Gerät. save() meldet Änderungen an SYNC.changed(). */
const SYNC={provider:null,t:null,changed(){if(!this.provider||!this.provider.push)return;clearTimeout(this.t);this.t=setTimeout(()=>{this.provider.push(JSON.parse(JSON.stringify(S))).catch(()=>{})},2000)}};
function save(){if(!READY)return;S.updated=Date.now();clearTimeout(wT);wT=setTimeout(flush,300);SYNC.changed()}
async function flush(){clearTimeout(wT);wT=null;if(!READY)return;try{await store.putState(JSON.parse(JSON.stringify(S)));saveErr=false}
 catch(e){if(!saveErr){saveErr=true;toast(store.mode==='ls'?'Speichern fehlgeschlagen: Der Browser-Speicher ist voll.':'Speichern fehlgeschlagen. Bitte erstelle sicherheitshalber ein Backup.')}}}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&wT)flush()});addEventListener('pagehide',()=>{if(wT)flush()});

/* ---------- Darstellung & Ton ---------- */
function applyTheme(){const r=document.documentElement,m=S.prefs.theme,th=S.coll&&LOOT.find(x=>x.id===S.coll.act.theme);if(th)r.style.setProperty('--blue',th.v);else r.style.removeProperty('--blue');if(S.prefs.anim===false)r.dataset.calm='1';else delete r.dataset.calm;if(m==='light'||m==='dark')r.dataset.mode=m;else delete r.dataset.mode}
let AC=null;
function ding(kind){if(!S.prefs.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime;
 const tone=(f,st,dur,vol,type)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+st);g.gain.linearRampToValueAtTime(vol,t+st+.006);g.gain.exponentialRampToValueAtTime(.0001,t+st+dur);o.connect(g);g.connect(AC.destination);o.start(t+st);o.stop(t+st+dur+.05)};
 const noise=(st,dur,vol)=>{const b=AC.createBuffer(1,Math.floor(AC.sampleRate*dur),AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);
  const src=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();src.buffer=b;f.type='highpass';f.frequency.value=1800;g.gain.value=vol;src.connect(f);f.connect(g);g.connect(AC.destination);src.start(t+st)};
 if(kind==='hit'){noise(0,.12,.6);tone(180,0,.18,.2,'square');return}
 if(kind==='crit'){noise(0,.18,.8);tone(140,0,.3,.25,'square');tone(880,.12,.4,.12,'triangle');tone(1320,.2,.5,.1);return}
 if(kind==='ms'){[1319,1760].forEach((f,i)=>tone(f,i*.08,.35,.13));return}
 if(kind==='chest'){noise(0,.12,.5);[523,659,784,1047,1319,1568,2093].forEach((f,i)=>tone(f,.1+i*.07,.6,.13));tone(2093,.65,1.4,.15);tone(2637,.65,1.4,.11);noise(.65,.3,.25);return}
 const alt=(kind==='out'||kind==='in')&&S.coll&&S.coll.act.sound;
 if(alt==='muenze'){for(let i=0;i<7;i++){noise(i*.06,.04,.3);tone(2400+Math.random()*900,i*.06,.18,.08,'triangle')}return}
 if(alt==='glocke'){[1568,2349].forEach(f=>tone(f,0,1.6,.14));tone(3136,0,.8,.05);return}
 if(alt==='arcade'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.07,.12,.1,'square'));return}
 if(alt==='fanfare'){[[523,0],[659,.12],[784,.24],[1047,.4]].forEach(([f,t2])=>{tone(f,t2,.5,.1,'sawtooth');tone(f*2,t2,.4,.04)});return}
 if(kind==='rank'){noise(0,.07,.55);[1047,1319,1568,2093,2637].forEach((f,i)=>tone(f,.05+i*.09,.7,.15));tone(2093,.6,1.4,.16);tone(2637,.6,1.4,.12);tone(3136,.6,1.4,.1);return}
 if(kind==='in'){noise(0,.05,.4);[1568,2093,2637,3136].forEach((f,i)=>tone(f,.04+i*.07,.55,.16))}
 else{noise(0,.07,.55);noise(.09,.05,.35);tone(2093,.13,1,.2);tone(2637,.13,1,.14);tone(4186,.13,.35,.05,'triangle')}}catch(e){}}

/* ---------- Level & XP ---------- */
function addXP(){save()} // XP werden zentral in gamify() berechnet; hier nur speichern
function checkAch(){}
function markActive(){const t=today();if(S.days.includes(t))return false;
 S.streak.count=S.streak.last===yesterday()?S.streak.count+1:1;S.streak.last=t;S.streak.best=Math.max(S.streak.best||0,S.streak.count);
 S.days.push(t);if(S.days.length>4000)S.days=S.days.slice(-4000);return true}
const streakNow=()=>streaks().cur;

/* ---------- Zahlen für den Monat ---------- */
function month(){const m=today().slice(0,7);const tx=S.tx.filter(t=>t.date.slice(0,7)===m);
 const fix=fixFor(m);const ex=tx.filter(t=>t.kind!=='in');const spent=ex.reduce((a,t)=>a+t.amt,0);const extra=tx.filter(t=>t.kind==='in').reduce((a,t)=>a+t.amt,0);
 const per={};S.cats.forEach(c=>per[c.id]=0);ex.forEach(t=>per[t.cat]=(per[t.cat]||0)+t.amt);
 const d=new Date(),dim=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),left=dim-d.getDate()+1;
 const inc=incFor(m);const free=inc+extra-fix-spent;return{tx,fix,spent,extra,inc,per,free,left,perDay:free/left}}

const bossSvg=(c,dead)=>`<svg viewBox="0 0 96 96" aria-hidden="true"><ellipse cx="48" cy="88" rx="30" ry="5" fill="#000" opacity=".15"/>
 <path d="M26 30l-8-16 16 9zM70 30l8-16-16 9z" fill="${c}"/><path d="M14 60c0-24 15-38 34-38s34 14 34 38c0 16-15 26-34 26S14 76 14 60z" fill="${c}"/>
 <path d="M22 52c4-16 14-24 26-24" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/>
 ${dead?'<path d="M30 48l10 10M40 48L30 58M56 48l10 10M66 48L56 58" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M36 72q12-6 24 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'
 :'<circle cx="36" cy="54" r="8" fill="#fff"/><circle cx="60" cy="54" r="8" fill="#fff"/><circle cx="38" cy="56" r="4" fill="#10142a"/><circle cx="58" cy="56" r="4" fill="#10142a"/><path d="M28 44l14 5M68 44l-14 5" stroke="#10142a" stroke-width="4" stroke-linecap="round"/><path d="M34 70h28l-4 6-4-4-6 4-6-4-4 4z" fill="#fff"/>'}</svg>`;

/* ---------- UI-Helfer ---------- */
let toastT;
function toast(msg,undo){clearTimeout(toastT);$('#layer').querySelector('.toast')?.remove();
 const t=document.createElement('div');t.className='toast pop';t.textContent=msg;
 if(undo){const b=document.createElement('button');b.textContent='Rückgängig';b.onclick=()=>{undo();t.remove()};t.append(b)}
 $('#layer').append(t);toastT=setTimeout(()=>t.remove(),undo?5000:2400)}
function sheet(html,bind){const s=document.createElement('div');s.className='sheet';s.innerHTML='<div role="dialog" aria-modal="true"><button class="shx" type="button" aria-label="Fenster schließen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+html+'</div>';s.querySelector('.shx').onclick=e=>{e.stopPropagation();s.remove()};
 s.onclick=e=>{if(e.target===s)s.remove()};$('#layer').append(s);bind&&bind(s);return s}

function head(){const xp=G?G.xp:0,rk=rankOf(xp),nx=RANKS[rk.i+1],fr=S.coll&&LOOT.find(x=>x.id===S.coll.act.frame),L=$('#lvl');L.innerHTML=emblem(rk.i,fr?40:46);if(fr){L.dataset.fr=1;L.style.setProperty('--fr',fr.v)}else{delete L.dataset.fr;L.style.removeProperty('--fr')}$('#title').textContent=RANKS[rk.i][0];
 $('#xptxt').textContent=nx?fmtN(xp)+' / '+fmtN(nx[1])+' XP':fmtN(xp)+' XP · höchster Rang';$('#xpbar').style.width=(nx?(xp-RANKS[rk.i][1])/(nx[1]-RANKS[rk.i][1])*100:100)+'%';$('#streak').textContent=streakNow();
 const m=month();$('#hero').innerHTML=`<small>Noch frei bis Monatsende</small><div class="big">${eur(m.free)}</div>
 <div class="sub"><span>Pro Tag <b>${eur(Math.max(0,m.perDay))}</b></span><span>Ausgegeben <b>${eur(m.spent)}</b></span><span>Fixkosten <b>${eur(m.fix)}</b></span>${m.extra?`<span>Extra-Einnahmen <b>+${eur(m.extra)}</b></span>`:''}</div>`}

/* ---------- Gamification: Konfiguration ----------
   Hier zentral anpassen: Ränge, Badge-Stufen, XP-Regeln und Badges.
   Badge: [id, Gruppe, Name, Beschreibung, Stufe, Kennzahl aus metrics(), Schwelle, Format, Einheit] */
const TIERS={b:{n:'Bronze',xp:10,c:'#b06f37'},s:{n:'Silber',xp:25,c:'#8a96a8'},g:{n:'Gold',xp:50,c:'#c99400'},p:{n:'Platin',xp:100,c:'#2f9fb8'},l:{n:'Legendär',xp:250,c:'#8a3cf0'}};
const RANKS=[['Pleitegeier',0],['Sparschwein-Rookie',600],['Budget-Boss',1800],['Geldmagnet',3600],['Investor',6000],['Kapitalist',9000],['Finanz-Mogul',12600],['Tycoon',16800],['Legende',21600]];
const XPR={checkin:3,tx:1,txMax:10,rc:2,rcMax:10,goal:10,rate:[[60,200],[35,100],[20,50],[10,25]],budget:50,nwUp:25,assetUpd:10};
const GROUPS={A:['Sparquote','piggy'],B:['Nettovermögen','coins'],C:['Immobilienvermögen','building'],D:['Investments','stocks'],E:['Schulden & Verbindlichkeiten','loan'],F:['Tracking-Streak','flame'],G:['Budget eingehalten','check'],H:['Aktivität','receipt'],I:['Finanzielle Freiheit','sun'],J:['Missionen & Sammlung','gift'],K:['Bosse','shield'],L:['Daten & Analyse','cloud']};
const BADGES=[
 ['a5','A','Sparstarter','Ein Monat mit mindestens 5 % Sparquote','b','rate',5,'pct'],['a10','A','Sparschwein','Ein Monat mit mindestens 10 % Sparquote','b','rate',10,'pct'],
 ['a20','A','Sparprofi','Ein Monat mit mindestens 20 % Sparquote','s','rate',20,'pct'],['a35','A','Sparfuchs','Ein Monat mit mindestens 35 % Sparquote','g','rate',35,'pct'],
 ['a60','A','Frugalist','Ein Monat mit mindestens 60 % Sparquote','p','rate',60,'pct'],['a75','A','Sparmönch','Ein Monat mit mindestens 75 % Sparquote','l','rate',75,'pct'],
 ['b0','B','Raus aus dem Minus','Nettovermögen erstmals über 0 €','b','nw',0.01,'eur'],['b1','B','1K-Club','Nettovermögen 1.000 €','b','nw',1e3,'eur'],
 ['b5','B','5K-Club','Nettovermögen 5.000 €','b','nw',5e3,'eur'],['b10','B','10K-Club','Nettovermögen 10.000 €','s','nw',1e4,'eur'],
 ['b25','B','25K-Club','Nettovermögen 25.000 €','s','nw',25e3,'eur'],['b50','B','50K-Club','Nettovermögen 50.000 €','g','nw',5e4,'eur'],
 ['b100','B','100K-Club','Nettovermögen 100.000 €','g','nw',1e5,'eur'],['b250','B','250K-Club','Nettovermögen 250.000 €','p','nw',25e4,'eur'],
 ['b500','B','500K-Club','Nettovermögen 500.000 €','p','nw',5e5,'eur'],['b750','B','750K-Club','Nettovermögen 750.000 €','p','nw',75e4,'eur'],
 ['b1m','B','1-Mio-Club','Nettovermögen 1.000.000 €','l','nw',1e6,'eur'],['b2m','B','2-Mio-Club','Nettovermögen 2.000.000 €','l','nw',2e6,'eur'],
 ['b5m','B','5-Mio-Club','Nettovermögen 5.000.000 €','l','nw',5e6,'eur'],['b10m','B','10-Mio-Club','Nettovermögen 10.000.000 €','l','nw',1e7,'eur'],
 ['c0','C','Erste eigene Immobilie','Eine Immobilie mit Wert eingetragen','s','immoAny',1,'bool'],['c250','C','Betongold','Immobilienvermögen 250.000 €','g','immo',25e4,'eur'],
 ['c500','C','Immobilien-Profi','Immobilienvermögen 500.000 €','p','immo',5e5,'eur'],['c1m','C','Immobilien-Hai','Immobilienvermögen 1.000.000 €','l','immo',1e6,'eur'],
 ['c5m','C','Immobilienmogul','Immobilienvermögen 5.000.000 €','l','immo',5e6,'eur'],
 ['d1','D','Erstes Investment','Erstes Investment mit Wert eingetragen','b','invAny',1,'bool'],['d2','D','Börsenstarter','Erster Eintrag bei Börse','b','boerseAny',1,'bool'],
 ['d3','D','Krypto-Pionier','Erster Eintrag bei Kryptowährung','b','kryptoAny',1,'bool'],['d4','D','Edelmetalle','Gold, Silber und Kupfer zusammen im Wert von 10.000 €','s','edel',1e4,'eur'],['d4b','D','Edelmetalle 50.000','Gold, Silber und Kupfer zusammen im Wert von 50.000 €','g','edel',5e4,'eur'],['d4c','D','Edelmetalle 100.000','Gold, Silber und Kupfer zusammen im Wert von 100.000 €','p','edel',1e5,'eur'],
['dv1000','D','Investor-Start','Investments (ohne Immobilien) im Wert von 1.000 €','b','invSum',1000,'eur'],['dv5000','D','Depot-Fünfer','Investments (ohne Immobilien) im Wert von 5.000 €','b','invSum',5000,'eur'],['dv10000','D','Fünfstelliges Depot','Investments (ohne Immobilien) im Wert von 10.000 €','s','invSum',10000,'eur'],['dv25000','D','Depot 25K','Investments (ohne Immobilien) im Wert von 25.000 €','s','invSum',25000,'eur'],['dv50000','D','Depot 50K','Investments (ohne Immobilien) im Wert von 50.000 €','g','invSum',50000,'eur'],['dv100000','D','Sechsstelliges Depot','Investments (ohne Immobilien) im Wert von 100.000 €','g','invSum',100000,'eur'],['dv250000','D','Depot 250K','Investments (ohne Immobilien) im Wert von 250.000 €','p','invSum',250000,'eur'],['dv500000','D','Depot 500K','Investments (ohne Immobilien) im Wert von 500.000 €','p','invSum',500000,'eur'],['dv1000000','D','Depot-Millionär','Investments (ohne Immobilien) im Wert von 1.000.000 €','l','invSum',1000000,'eur'],['dv5000000','D','Depot 5 Mio.','Investments (ohne Immobilien) im Wert von 5.000.000 €','l','invSum',5000000,'eur'],
 ['d5','D','Diversifiziert','Werte in mindestens 3 Anlageklassen','s','classes',3,'n','Anlageklassen'],['d6','D','Breit aufgestellt','Werte in mindestens 5 Anlageklassen','g','classes',5,'n','Anlageklassen'],
 ['e1','E','Schuldenkiller','Erste Verbindlichkeit komplett abbezahlt','g','debtKilled',1,'bool'],['e2','E','Schuldenfrei','Alle Verbindlichkeiten auf 0 €, nachdem vorher welche da waren','p','debtFree',1,'bool'],
 ['f3','F','Dranbleiber','3 Tage in Folge getrackt','b','streak',3,'n','Tage'],['f7','F','Wochen-Held','7 Tage in Folge getrackt','b','streak',7,'n','Tage'],
 ['f14','F','Zwei-Wochen-Warrior','14 Tage in Folge getrackt','s','streak',14,'n','Tage'],['f30','F','Monats-Meister','30 Tage in Folge getrackt','s','streak',30,'n','Tage'],
 ['f60','F','Gewohnheitstier','60 Tage in Folge getrackt','g','streak',60,'n','Tage'],['f100','F','Hunderter','100 Tage in Folge getrackt','g','streak',100,'n','Tage'],
 ['f180','F','Halbjahres-Profi','180 Tage in Folge getrackt','p','streak',180,'n','Tage'],['f365','F','Jahres-Legende','365 Tage in Folge getrackt','l','streak',365,'n','Tage'],
 ['f1000','F','Unaufhaltsam','1.000 Tage in Folge getrackt','l','streak',1000,'n','Tage'],
 ['g1','G','Haushälter','1 Monat alle Budgets eingehalten','b','budgetRun',1,'n','Monate'],['g3','G','Budget-Bändiger','3 Monate in Folge alle Budgets eingehalten','s','budgetRun',3,'n','Monate'],
 ['g6','G','Budget-Meister','6 Monate in Folge alle Budgets eingehalten','g','budgetRun',6,'n','Monate'],['g12','G','Budget-Champion','12 Monate in Folge alle Budgets eingehalten','p','budgetRun',12,'n','Monate'],
 ['h1','H','Erste Buchung','Die erste Buchung erfasst','b','txN',1,'n','Buchungen'],['h100','H','100 Buchungen','100 Buchungen erfasst','s','txN',100,'n','Buchungen'],
 ['h1000','H','1.000 Buchungen','1.000 Buchungen erfasst','g','txN',1000,'n','Buchungen'],
 ['r10','H','Beleg-Scanner','10 Belege per Foto erfasst','b','rcN',10,'n','Belege'],['r50','H','Beleg-Scanner Silber','50 Belege per Foto erfasst','s','rcN',50,'n','Belege'],
 ['r100','H','Beleg-Scanner Gold','100 Belege per Foto erfasst','g','rcN',100,'n','Belege'],
 ['fi0','I','FIRE-Starter','FIRE-Rechner erstmals genutzt','b','fireUsed',1,'bool'],['fi10','I','10 % frei','10 % der FIRE-Zahl erreicht','s','firePct',10,'fp'],
 ['fi25','I','Viertel frei','25 % der FIRE-Zahl erreicht','g','firePct',25,'fp'],['fi50','I','Halbzeit','50 % der FIRE-Zahl erreicht','p','firePct',50,'fp'],
 ['fic','I','Coast FIRE erreicht','Dein Vermögen wächst bis zum Rentenalter ohne weiteres Sparen auf die FIRE-Zahl','p','coast',1,'bool'],
 ['z1','J','Erste Mission erfüllt','Die erste Mission abgeschlossen','b','goalsN',1,'n','Missionen'],['z5','J','Missionsprofi','5 Missionen erfüllt','s','goalsN',5,'n','Missionen'],
 ['z10','J','Missionslegende','20 Missionen erfüllt','g','goalsN',20,'n','Missionen'],['l10','J','Sammler','10 Extras aus Schatztruhen freigeschaltet','s','lootN',10,'n','Extras'],
 ['l1','J','Schatzjäger','Das erste legendäre Extra gefunden','g','lootL',1,'bool'],
 ['k1','K','Erster Bosssieg','Den ersten Boss besiegt','b','bossN',1,'n','Bosse'],['k10','K','Bossjäger','10 Bosse besiegt','s','bossN',10,'n','Bosse'],['k25','K','Bosskiller','25 Bosse besiegt','g','bossN',25,'n','Bosse'],
 ['kdr','K','Drachentöter','Einen Schulden-Boss ab 10.000 € besiegt','p','dragon',1,'bool'],['kti','K','Titanenbezwinger','Den Inflations-Titan besiegt','p','titan',1,'bool'],
 ['kmo','K','Monatssieger','6 Monats-Bosse in Folge besiegt','g','monthRun',6,'n','Monate'],
 ['fi75','I','Dreiviertel frei','75 % der FIRE-Zahl erreicht','p','firePct',75,'fp'],['fi100','I','Finanziell frei','100 % der FIRE-Zahl erreicht','l','firePct',100,'fp'],
 ['bk1','L','Datensicherer','Das erste Backup erstellt','b','bkAny',1,'bool'],['bk12','L','Sicher ist sicher','12 Monate in Folge mindestens ein Backup pro Monat','g','bkRun',12,'n','Monate'],['tg10','L','Tag-Meister','10 eigene Tags angelegt und genutzt','b','tagN',10,'n','Tags'],['rp3','L','Berichtsleser','3 Monatsberichte angesehen','b','repN',3,'n','Berichte'],['rp12','L','Analytiker','12 Monatsberichte angesehen','s','repN',12,'n','Berichte'],['hs3','L','Hellseher','Monatsende-Prognose 3 Monate in Folge höchstens 5 % daneben (gemessen an den Einnahmen)','s','fcRun',3,'n','Monate']
].map(([id,g,n,d,t,m,goal,f,u])=>({id,g,n,d,t,m,goal,f,u}));
const CLS={inv_boerse:'boerse',inv_krypto:'krypto',inv_immo:'immo',inv_edel:'edel',inv_tg:'tg',inv_av:'av',inv_sonst:'sonstige'};
const ACLS=[['boerse','Börse (Aktien/ETFs)'],['krypto','Kryptowährung'],['immo','Immobilie'],['edel','Edelmetalle (Gold, Silber, Kupfer …)'],['tg','Tagesgeld/Festgeld'],['av','Altersvorsorge'],['sonstige','Sonstige Vermögenswerte']];
const clsOf=a=>CLS[a.id]||a.cls||'sonstige';

/* ---------- Gamification: Engine ---------- */
const fmtN=n=>new Intl.NumberFormat('de-DE').format(Math.round(n));
const MNL=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const mName=m=>MNL[+m.slice(5,7)-1]+' '+m.slice(0,4);
const mAdd=(m,k)=>{const d=new Date(+m.slice(0,4),+m.slice(5,7)-1+k,1);return dkey(d).slice(0,7)};
const mEnd=m=>dkey(new Date(+m.slice(0,4),+m.slice(5,7),0));
const rankOf=xp=>{let i=0;RANKS.forEach((r,k)=>{if(xp>=r[1])i=k});return{i}};
function streaks(){const ds=[...new Set(S.days)].sort();let best=0,run=0,prev=null;
 for(const d of ds){run=prev&&mAddDay(prev)===d?run+1:1;best=Math.max(best,run);prev=d}
 const cur=prev&&(prev===today()||prev===yesterday())?run:0;return{best,cur}}
const mAddDay=d=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+1);return dkey(x)};
function metrics(){const now=today().slice(0,7),tracked=[...new Set(S.tx.map(t=>t.date.slice(0,7)))].filter(m=>m<now).sort();
 const months=tracked.map(m=>{const inc=incFor(m),fx=fixFor(m),t=S.tx.filter(x=>x.date.slice(0,7)===m),ex=t.filter(x=>x.kind!=='in');
  const inn=inc+t.filter(x=>x.kind==='in').reduce((a,x)=>a+x.amt,0),out=fx+ex.reduce((a,x)=>a+x.amt,0);
  const kept=ex.length>0&&S.cats.some(c=>c.budget>0)&&S.cats.every(c=>!(c.budget>0)||ex.filter(x=>x.cat===c.id).reduce((a,x)=>a+x.amt,0)<=c.budget);
  return{m,rate:inn>0?(inn-out)/inn*100:null,kept}});
 let budgetRun=0,run=0,pm=null;months.forEach(x=>{run=x.kept?(pm&&mAdd(pm,1)===x.m&&run>0?run+1:1):0;pm=x.m;budgetRun=Math.max(budgetRun,run)});
 const all=[...S.assets,...S.liabs],hd=all.flatMap(x=>x.hist.map(h=>h.d)).sort(),has=d=>hd.length&&hd[0]<=d;
 const nwAt=d=>S.assets.reduce((a,x)=>a+valAt(x,d),0)-S.liabs.reduce((a,x)=>a+valAt(x,d),0);
 const nwUp=[];if(hd.length){for(let m=mAdd(hd[0].slice(0,7),1);m<now;m=mAdd(m,1)){const pe=mEnd(mAdd(m,-1));if(has(pe)&&nwAt(mEnd(m))>nwAt(pe))nwUp.push(m)}}
 const upd={};hd.forEach(d=>{const m=d.slice(0,7);if(!upd[m])upd[m]=d});
 const sumCls=c=>S.assets.filter(a=>clsOf(a)===c).reduce((a,x)=>a+val(x),0),anyCls=c=>S.assets.some(a=>clsOf(a)===c&&a.hist.some(h=>h.v>0));
 const hadDebt=l=>l.hist.some(h=>h.v>0);
 return{months,nwUp,upd,rate:Math.max(0,...months.map(x=>x.rate??0)),nw:S.assets.reduce((a,x)=>a+val(x),0)-S.liabs.reduce((a,x)=>a+val(x),0),
  immo:sumCls('immo'),immoAny:+anyCls('immo'),invAny:+S.assets.some(a=>a.hist.some(h=>h.v>0)),boerseAny:+anyCls('boerse'),kryptoAny:+anyCls('krypto'),edel:sumCls('edel'),invSum:S.assets.filter(a=>clsOf(a)!=='immo').reduce((a,x)=>a+val(x),0),
  classes:new Set(S.assets.filter(a=>val(a)>0).map(clsOf)).size,debtKilled:+S.liabs.some(l=>hadDebt(l)&&val(l)===0),
  debtFree:+(S.liabs.some(hadDebt)&&S.liabs.every(l=>!l.hist.length||val(l)===0)),streak:streaks().best,budgetRun,
  txN:S.tx.length,rcN:S.tx.filter(t=>t.rc).length,goalsN:S.goals.filter(g=>g.doneAt&&g.xpOk).length,...bossMetrics(),lootN:Object.keys(S.coll.items).length,...bkMetrics(),tagN:(u=>S.tags.filter(g=>u[g.id]).length)(tagUse()),repN:Object.keys(S.rep.seen).length,...fcMetrics(),lootL:+LOOT.some(x=>x.r==='l'&&lootOwned(x.id)),...fireMetrics()}}
function bkMetrics(){const ms=[...new Set(S.bk.months)].sort();let run=0,best=0,pm=null;ms.forEach(m=>{run=pm&&mAdd(pm,1)===m?run+1:1;pm=m;best=Math.max(best,run)});return{bkAny:+!!S.bk.last,bkRun:best}}
function compute(){
 const M=metrics(),newly=BADGES.filter(b=>!S.badges[b.id]&&M[b.m]>=b.goal);newly.forEach(b=>S.badges[b.id]=today());
 const log=[];[...new Set(S.days)].forEach(d=>log.push({d,xp:XPR.checkin,t:'Tracking-Tag'}));
 const per={};S.tx.forEach(t=>{if(t.imp)return;const d=t.ts?dkey(new Date(t.ts)):t.date;(per[d]=per[d]||{n:0,r:0}).n++;if(t.rc)per[d].r++});
 Object.entries(per).forEach(([d,x])=>{log.push({d,xp:Math.min(x.n*XPR.tx,XPR.txMax),t:x.n+(x.n>1?' Buchungen':' Buchung')});if(x.r)log.push({d,xp:Math.min(x.r*XPR.rc,XPR.rcMax),t:x.r+(x.r>1?' Belege':' Beleg')+' per Foto'})});
 M.months.forEach(x=>{const d=mAdd(x.m,1)+'-01',st=x.rate===null?null:XPR.rate.find(([p])=>x.rate>=p);
  if(st)log.push({d,xp:st[1],t:'Sparquote '+Math.round(x.rate)+' % im '+mName(x.m)});if(x.kept)log.push({d,xp:XPR.budget,t:'Budget eingehalten im '+mName(x.m)})});
 M.nwUp.forEach(m=>log.push({d:mAdd(m,1)+'-01',xp:XPR.nwUp,t:'Nettovermögen gestiegen im '+mName(m)}));
 Object.entries(M.upd).forEach(([m,d])=>log.push({d,xp:XPR.assetUpd,t:'Vermögen aktualisiert im '+mName(m)}));
 BADGES.forEach(b=>{if(S.badges[b.id])log.push({d:S.badges[b.id],xp:TIERS[b.t].xp,t:'Badge: '+b.n,b:b.id})});
 S.goals.forEach(g=>{Object.entries(g.ms||{}).forEach(([m,x])=>{if(x.xp)log.push({d:x.d,xp:x.xp,t:'Meilenstein '+m+' %: '+g.name})});
  if(g.doneAt&&g.xpOk){log.push({d:g.doneAt,xp:MISSION.doneXp,t:'Mission erfüllt: '+g.name});if(g.bonus)log.push({d:g.doneAt,xp:g.bonus,t:'Truhen-Beute: '+g.name})}});
 bossesWon().forEach(w=>log.push({d:w.d,xp:w.xp,t:'Boss besiegt: '+w.n}));
 log.sort((a,b)=>b.d.localeCompare(a.d));const xp=log.reduce((a,x)=>a+x.xp,0);
 return{xp,log,newly,M,todayXp:log.filter(x=>x.d===today()).reduce((a,x)=>a+x.xp,0)}}
let G=null;
function gamify(){if(missionCheck(!S.migM))save();S.migM=1;if(bossCheck(!S.migB))save();S.migB=1;const r=compute(),rk=rankOf(r.xp).i;
 if(!S.gam){S.gam={xp:r.xp,rank:rk};G=r;save();if(r.xp>0)setTimeout(()=>welcome(r),500);return r}
 const d=r.xp-S.gam.xp,bx=r.newly.reduce((a,b)=>a+TIERS[b.t].xp,0);
 if(d>0&&d-bx>0)xpPop(d-bx);if(r.newly.length)badgePops(r.newly);if(rk>S.gam.rank)bigMoment(()=>rankUp(rk));
 if(d!==0||rk!==S.gam.rank||r.newly.length){S.gam.xp=r.xp;S.gam.rank=rk;save()}G=r;return r}

/* ---------- Gamification: Darstellung ---------- */
let gid=0;
function emblem(i,sz){const c=['#8b8f9c','#b06f37','#8a96a8','#c99400','#0f9d6a','#2346ff','#8a5cff','#2f9fb8','#e83a8f'][i],id='em'+(gid++);
 const grad=i===8?`<stop offset="0" stop-color="#ffd84a"/><stop offset=".5" stop-color="#e83a8f"/><stop offset="1" stop-color="#8a3cf0"/>`:`<stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}"/>`;
 const laurel=i>=3?`<g fill="none" stroke="${i===8?'#ffd84a':c}" stroke-width="2.4" stroke-linecap="round"><path d="M12 52C4 42 4 26 11 16"/><path d="M52 52c8-10 8-26 1-36"/></g><g fill="${i===8?'#ffd84a':c}">${[[8,44],[6,35],[7,26],[10,19]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="4.4" transform="rotate(-25 ${x} ${y})"/><ellipse cx="${64-x}" cy="${y}" rx="2.6" ry="4.4" transform="rotate(25 ${64-x} ${y})"/>`).join('')}</g>`:'';
 const crown=i>=6?`<path d="M23 11l3-7 6 5 6-5 3 7z" fill="#ffd84a" stroke="#b88a00" stroke-width="1"/>`:'';
 const stars=i>=4?`<path d="M32 18l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#fff"/>`:'';
 return `<svg viewBox="0 0 64 64" width="${sz}" height="${sz}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${grad}</linearGradient></defs>
 ${i===8?`<circle cx="32" cy="34" r="30" fill="#ffd84a" opacity=".22"/>`:''}${laurel}<path d="M32 10l18 7v14c0 12-8 21-18 25C22 52 14 43 14 31V17z" fill="url(#${id})" stroke="${i>=2?'#fff':'none'}" stroke-opacity=".55" stroke-width="${i>=2?1.5:0}"/>
 <path d="M19 20l13-5 13 5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>${crown}${stars}<text x="32" y="${i>=4?43:39}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="Outfit,system-ui,sans-serif">${i+1}</text></svg>`}
function badgeSvg(b,on){const c=on?TIERS[b.t].c:'#9aa1bf',leg=on&&b.t==='l';
 return `<svg viewBox="0 0 48 48" aria-hidden="true">${leg?`<circle cx="24" cy="24" r="23" fill="${c}" opacity=".25"/>`:''}<circle cx="24" cy="24" r="19" fill="${on?c:'none'}" stroke="${c}" stroke-width="${on?0:2}" stroke-dasharray="${on?0:'3 3'}"/>
 ${on?`<circle cx="24" cy="24" r="15.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/>`:''}<g transform="translate(14 14) scale(.8333)" fill="none" stroke="${on?'#fff':c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICONS[GROUPS[b.g][1]]}</g></svg>`}
function progTxt(b,M){const v=M[b.m]||0;if(b.f==='bool')return v?'Erfüllt':'Noch nicht erfüllt';if(b.f==='pct')return 'Beste: '+Math.round(v)+' % / '+b.goal+' %';if(b.f==='fp')return Math.floor(Math.max(0,v))+' % / '+b.goal+' %';
 if(b.f==='eur')return b.goal<1?eur(v)+' / über 0 €':fmtN(Math.max(0,v))+' / '+fmtN(b.goal)+' €';return fmtN(v)+' / '+fmtN(b.goal)+' '+b.u}
const progPct=(b,M)=>b.f==='bool'?0:Math.max(0,Math.min(100,(M[b.m]||0)/(b.goal||1)*100));
function xpPop(n){const e=document.createElement('div');e.className='xpp';e.textContent='+'+n+' XP';document.body.append(e);setTimeout(()=>e.remove(),1900)}
let bq=[],bqOn=false;
function badgePops(list){if(list.length>3){const x=list.reduce((a,b)=>a+TIERS[b.t].xp,0);showBT(list[0],list.length+' neue Badges','+'+x+' XP · '+list.slice(0,3).map(b=>b.n).join(', ')+' …');return}
 bq.push(...list);if(!bqOn)nextBT()}
function nextBT(){const b=bq.shift();if(!b){bqOn=false;return}bqOn=true;showBT(b,b.n,'Neues Badge · '+TIERS[b.t].n+' · +'+TIERS[b.t].xp+' XP');setTimeout(nextBT,3000)}
function showBT(b,title,sub){document.querySelector('.btoast')?.remove();const e=document.createElement('button');e.className='btoast';
 e.innerHTML=`${badgeSvg(b,true)}<span><b style="display:block">${esc(title)}</b><span class="mute" style="font-size:14px">${esc(sub)}</span></span>`;e.onclick=()=>{e.remove();badgeSheet(b.id)};$('#layer').append(e);setTimeout(()=>e.remove(),2900)}
function rankUp(i){ding('rank');const o=document.createElement('div');o.className='rankup';o.setAttribute('role','dialog');
 o.innerHTML=`<div style="font-size:15px;opacity:.85;letter-spacing:.02em">Rang aufgestiegen!</div><div class="em" style="margin:18px 0">${emblem(i,150)}</div><div style="font-size:38px;font-weight:800;line-height:1.05">${RANKS[i][0]}</div>
 <p style="opacity:.85;max-width:30ch">Rang ${i+1} von ${RANKS.length}${RANKS[i+1]?'. Nächster Rang: '+RANKS[i+1][0]+' ab '+fmtN(RANKS[i+1][1])+' XP.':'. Ganz oben angekommen.'}</p><button class="btn lime" style="margin-top:10px;min-width:180px">Weiter</button>`;
 if(S.prefs.anim!==false&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const cs=['#d4ff3a','#ffd84a','#ff8a00','#e83a8f','#00a6d6','#fff'];
  for(let k=0;k<60;k++){const c=document.createElement('i');c.className='cf';c.style.left=Math.random()*100+'%';c.style.background=cs[k%cs.length];c.style.animationDuration=(1.8+Math.random()*2)+'s';c.style.animationDelay=(Math.random()*.6)+'s';o.append(c)}}
 o.querySelector('button').onclick=()=>{o.remove();momentNext()};document.body.append(o)}
function welcome(r){sheet(`<div class="lvup">${emblem(rankOf(r.xp).i,96)}<h2 style="margin:8px 0 4px">Neues Rangsystem</h2><p>Aus deinen bisherigen Daten hast du <b>${Object.keys(S.badges).length} Badges</b> und <b>${fmtN(r.xp)} XP</b> freigeschaltet. Dein Rang: <b>${RANKS[rankOf(r.xp).i][0]}</b>.</p><button class="btn full" data-go="rang">Ansehen</button></div>`,s=>s.querySelector('button').addEventListener('click',()=>s.remove()))}
function badgeSheet(id){const b=BADGES.find(x=>x.id===id);if(!b)return;const on=!!S.badges[id],M=(G||compute()).M;
 sheet(`<div class="lvup"><div style="width:96px;margin:0 auto">${badgeSvg(b,on).replace('<svg','<svg width="96" height="96"')}</div><h2 style="margin:8px 0 2px">${esc(b.n)}</h2><div class="mute">${GROUPS[b.g][0]} · ${TIERS[b.t].n} · ${TIERS[b.t].xp} XP</div>
 <p>${esc(b.d)}</p>${on?`<p class="mute">Freigeschaltet am ${fmtD(S.badges[id])}</p>`:`<p class="mute">Fortschritt: ${progTxt(b,M)}</p>${b.f!=='bool'?`<div class="meter"><i style="width:${progPct(b,M)}%;background:${TIERS[b.t].c}"></i></div>`:''}`}
 <button class="btn full" data-x style="margin-top:16px">Schließen</button></div>`,s=>{s.onclick=()=>s.remove();s.style.cursor='pointer'})}
function chestSvg(pc,c,open,anim){const p=Math.max(0,Math.min(1,pc/100)),id='ch'+(gid++),glow=pc>=75;
 return `<svg class="chest${anim?' anim':''}" viewBox="0 0 96 96" aria-hidden="true"><defs><clipPath id="${id}"><rect x="22" y="52" width="52" height="26" rx="3"/></clipPath>
 <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#e0a800"/></linearGradient></defs>
 ${glow||open?`<circle class="rays" cx="48" cy="54" r="${open?44:40}" fill="#ffd84a" opacity="${open?.35:.18}"/>`:''}<ellipse cx="48" cy="88" rx="34" ry="4" fill="#000" opacity=".14"/>
 <rect x="12" y="44" width="72" height="42" rx="7" fill="${c}"/><rect x="12" y="44" width="72" height="42" rx="7" fill="#000" opacity=".12"/>
 <rect x="22" y="52" width="52" height="26" rx="3" fill="#10142a" opacity=".55"/>
 <g clip-path="url(#${id})"><g class="gold" style="transform:scaleY(${p})"><rect x="22" y="52" width="52" height="26" fill="url(#${id}g)"/>${[[30,60],[44,57],[58,62],[66,56],[38,68],[52,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#fff3b0" opacity=".7"/>`).join('')}</g></g>
 <g class="lid"><path d="M12 44V34c0-9 8-14 16-14h40c8 0 16 5 16 14v10z" fill="${c}"/><path d="M18 32c2-5 6-7 12-7" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none" stroke-linecap="round"/></g>
 <rect x="10" y="42" width="76" height="6" rx="2" fill="#c99400"/><rect x="42" y="40" width="12" height="14" rx="2" fill="#ffd84a" stroke="#b88a00"/><circle cx="48" cy="47" r="2" fill="#7a5a00"/>
 ${glow&&!open?`<path class="shine" d="M80 18l1.6 3.4 3.4 1.6-3.4 1.6L80 28l-1.6-3.4-3.4-1.6 3.4-1.6zM16 14l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#ffd84a"/>`:''}</svg>`}
function lootCard(it){const R0=RARITY[it.r];return `<div class="loot"><div style="width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:${R0[1]}">${lootIcon(it)}</div><div><div class="rar" style="color:${R0[1]}">${R0[0]}</div><b>${esc(it.n)}</b></div></div>`}
function lootIcon(it){const st='width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
 if(it.type==='theme')return `<span style="width:24px;height:24px;border-radius:50%;background:${it.v};border:2px solid #fff;display:block"></span>`;
 if(it.type==='frame')return `<span style="width:26px;height:26px;border-radius:50%;background:${it.v};display:block;padding:4px"><span style="display:block;width:100%;height:100%;border-radius:50%;background:#10142a"></span></span>`;
 if(it.type==='icon')return `<svg ${st}>${ICONS[it.v]}</svg>`;return `<svg ${st}><path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/></svg>`}
function chestOpen(g,why){ding('chest');const o=document.createElement('div');o.className='rankup';o.setAttribute('role','dialog');const it=g.loot&&LOOT.find(x=>x.id===g.loot);
 o.innerHTML=`<div style="font-size:15px;opacity:.85">Mission erfüllt!</div><div class="chestbig" style="margin:10px 0">${chestSvg(100,g.color||'#8a5cff',true)}</div><div style="font-size:32px;font-weight:800;line-height:1.1">${esc(g.name)}</div>
 ${g.reward?`<p style="font-size:19px;margin:10px 0 0">Zeit für: <b>${esc(g.reward)}</b>!</p>`:''}
 ${g.xpOk?`<div class="loot"><div style="width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--lime);color:#10142a;font-weight:800">XP</div><div><div class="rar" style="color:#d4ff3a">Beute</div><b>+${MISSION.doneXp} XP Mission · +${g.bonus} XP Bonus</b></div></div>${it?lootCard(it)+'<p style="opacity:.8;font-size:14px;margin:8px 0 0">Aktivieren kannst du es in den Einstellungen unter „Sammlung“.</p>':''}`:`<p style="opacity:.85;max-width:32ch">${esc(why||'')}</p>`}
 <button class="btn lime" style="margin-top:16px;min-width:180px">Einsammeln</button>`;confetti(o);
 o.querySelector('button').onclick=()=>{o.remove();momentNext()};document.body.append(o)}
/* ---------- Ansichten ---------- */
const V={};
V.rang=()=>{const r=G||compute(),xp=r.xp,rk=rankOf(xp).i,nx=RANKS[rk+1],st=streaks(),M=r.M,pc=nx?(xp-RANKS[rk][1])/(nx[1]-RANKS[rk][1])*100:100;
 return `<div class="result" style="margin-top:4px"><div class="row" style="gap:14px">${emblem(rk,84)}<div class="sp"><small>Rang ${rk+1} von ${RANKS.length}</small><div style="font-size:clamp(26px,8vw,34px);font-weight:800;line-height:1.1">${RANKS[rk][0]}</div></div></div>
 <div class="xp" style="height:10px;margin-top:14px"><i style="width:${pc}%"></i></div><div class="sub"><span>${nx?'Noch <b>'+fmtN(nx[1]-xp)+' XP</b> bis '+nx[0]:'Höchster Rang erreicht'}</span></div>
 <div class="sub" style="margin-top:6px"><span><svg width="16" height="16" viewBox="0 0 24 24" style="vertical-align:-2px"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4 1-6 1-9z" fill="#ffb02e"/></svg> <b>${st.cur} ${st.cur===1?'Tag':'Tage'}</b> Streak (Rekord ${st.best})</span><span>Heute <b>+${r.todayXp} XP</b></span><span>Gesamt <b>${fmtN(xp)} XP</b></span></div></div>
 <h2>Ränge</h2><div class="card">${RANKS.map(([n,x],i)=>`<div class="rladder ${i===rk?'cur':i>rk?'lock':''}">${emblem(i,38)}<span class="sp">${n}</span><span class="num mute">${fmtN(x)} XP</span></div>`).join('')}</div>
 ${Object.entries(GROUPS).map(([g,[gn]])=>{const bs=BADGES.filter(b=>b.g===g);return `<div class="row"><h2 class="sp">${g}. ${gn}</h2><span class="mute">${bs.filter(b=>S.badges[b.id]).length} / ${bs.length}</span></div>
  <div class="bgrid">${bs.map(b=>{const on=!!S.badges[b.id];return `<button class="bdg ${on?'':'off'}" data-badge="${b.id}">${badgeSvg(b,on)}<b>${esc(b.n)}</b><span class="mute">${on?TIERS[b.t].n+' · '+TIERS[b.t].xp+' XP':progTxt(b,M)}</span>${!on&&b.f!=='bool'?`<span class="meter"><i style="width:${progPct(b,M)}%;background:${TIERS[b.t].c}"></i></span>`:''}</button>`}).join('')}</div>`}).join('')}
 <h2>XP-Verlauf</h2><div class="card">${r.log.slice(0,40).map(x=>`<div class="kv"><span><span class="mute" style="display:block;font-size:13px">${x.d===today()?'Heute':fmtD(x.d)}</span>${esc(x.t)}</span><b class="num" style="color:var(--ok)">+${x.xp}</b></div>`).join('')||'<p class="mute" style="margin:0">Noch keine XP. Trag deine erste Buchung ein.</p>'}</div>
 <h2>So bekommst du XP</h2><div class="card">${[['Tracking-Tag (Buchung oder Check-in)','+'+XPR.checkin+' pro Tag'],['Buchung','+'+XPR.tx+', max. '+XPR.txMax+' pro Tag'],['Beleg per Foto','+'+XPR.rc+', max. '+XPR.rcMax+' pro Tag'],['Sparquote im Monat',XPR.rate.slice().reverse().map(([p,x])=>'≥'+p+' %: +'+x).join(' · ')],['Budget im Monat eingehalten','+'+XPR.budget],['Nettovermögen im Monat gestiegen','+'+XPR.nwUp],['Vermögen im Monat aktualisiert','+'+XPR.assetUpd],['Missions-Meilenstein 25/50/75 %','+'+MISSION.msXp+' je Meilenstein'],['Mission erfüllt','+'+MISSION.doneXp+' + Truhe '+MISSION.bonus.join('–')],['Schulden-Boss besiegt',BOSS.debtXp.slice().reverse().map(([x,v])=>v).join(' / ')+' je nach Schuld'],['Monats-Boss besiegt','+'+BOSS.month.xp],['Sonder-Bosse',Object.values(BOSS.special).map(b=>b.n+' '+b.xp).join(' · ')],['Badges',Object.values(TIERS).map(t=>t.n+' '+t.xp).join(' · ')]].map(([a,b])=>`<div class="kv"><span>${a}</span><span class="mute" style="text-align:right">${b}</span></div>`).join('')}</div>`};

V.start=()=>{const m=month();const sum=S.cats.reduce((a,c)=>a+c.budget,0);
 const list=S.tx.slice().sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts).slice(0,8);
 return `${instCard()}${bkCard()}${fcCard()}${!S.tx.length&&!S.fix.length?`<div class="card empty"><h2 style="margin-top:0">Los geht's</h2><p class="mute">Trag deine erste Ausgabe ein oder lade Beispieldaten, um dich umzusehen. Einkommen und Fixkosten stellst du oben rechts ein.</p><div class="row" style="justify-content:center;flex-wrap:wrap"><button class="btn" data-go="eintragen">Ausgabe eintragen</button><button class="btn alt" id="demo">Beispieldaten laden</button></div></div>`:''}
 <div class="row"><h2 class="sp">Budget pro Kategorie</h2><span class="mute num">${eur(sum)} geplant</span></div>
 <div class="card">${S.cats.map(c=>{const s=m.per[c.id]||0,p=c.budget?s/c.budget:0;return `<div class="cat"><div class="row">${ico(c.icon,c.color,30)}<span class="sp">${esc(c.name)}</span><span class="num ${s>c.budget?'over':''}">${s>c.budget?eur(s-c.budget)+' drüber':'noch '+eur(c.budget-s)}</span></div><div class="meter"><i style="width:${Math.min(100,p*100)}%;background:${s>c.budget?'var(--coral)':esc(c.color)}"></i></div><div class="mute num" style="text-align:left">${eur(s)} von ${eur(c.budget)}</div></div>`}).join('')}</div>
 ${(()=>{const xp=G?G.xp:0,rk=rankOf(xp),nx=RANKS[rk.i+1];return `<button class="card row full" data-go="rang" style="border:0;font:inherit;color:inherit;text-align:left;cursor:pointer"><span style="flex:none">${emblem(rk.i,44)}</span><span class="sp"><b>${RANKS[rk.i][0]}</b><span class="mute" style="display:block">${nx?'Noch '+fmtN(nx[1]-xp)+' XP bis '+nx[0]:'Höchster Rang erreicht'} · Heute +${G?G.todayXp:0} XP</span></span><span aria-hidden="true" style="font-size:22px">›</span></button>`})()}
 ${S.days.includes(today())?'':`<button class="btn alt full" id="nospend" style="margin-bottom:12px">Check-in: heute nichts ausgegeben · +3 XP</button>`}
 <div class="row"><h2 class="sp">Letzte Buchungen</h2><button class="btn sm alt" data-go="buchungen">Alle</button></div><div class="card">${list.length?list.map(txRow).join(''):'<p class="mute" style="margin:0">Noch keine Buchungen diesen Monat.</p>'}</div>
 <h2>Einnahmen</h2>
 <div class="card">${S.incs.some(regActive)?regListHtml('inc')+`<div class="kv reg"><b class="sp">Diesen Monat</b><b class="num">${eur(m.inc,2)}</b><span class="mini-sp"></span></div>${S.incs.some(x=>regActive(x)&&ivN(x)>1)?`<div class="kv reg"><span class="sp mute">Ø pro Monat</span><span class="num mute">${eur(incAvg(),2)}</span><span class="mini-sp"></span></div>`:''}`:'<p class="mute" style="margin:0">Gehalt, Kindergeld, Nebenjob… füg deine regelmäßigen Einnahmen hinzu.</p>'}
 <button class="addrow" data-addreg="inc"><span class="mini plus" aria-hidden="true">+</span>Einnahme hinzufügen</button></div>
 <h2>Fixkosten &amp; Abos</h2>
 <div class="card">${S.fix.some(regActive)?regListHtml('fix')+`<div class="kv reg"><b class="sp">Diesen Monat</b><b class="num">${eur(m.fix,2)}</b><span class="mini-sp"></span></div>${S.fix.some(x=>regActive(x)&&ivN(x)>1)?`<div class="kv reg"><span class="sp mute">Ø pro Monat inkl. Rücklagen</span><span class="num mute">${eur(fixAvg(),2)}</span><span class="mini-sp"></span></div>`:''}`:'<p class="mute" style="margin:0">Miete, Handy, Streaming… einmal eintragen, dann rechnet die App sie jeden Monat ab.</p>'}
 <button class="addrow" data-addreg="fix"><span class="mini plus" aria-hidden="true">+</span>Fixkosten oder Abo hinzufügen</button></div>`};
let draft={amt:'',cat:'c1',icat:'i1',kind:'out',note:'',date:'',tags:[]};
V.eintragen=()=>{const inc=draft.kind==='in',cs=inc?S.incCats:S.cats,sel=inc?draft.icat:draft.cat;return `<h2>${inc?'Einnahme':'Ausgabe'} eintragen</h2>
 <div class="seg"><button class="chip" data-kind="out" aria-pressed="${!inc}">Ausgabe</button><button class="chip" data-kind="in" aria-pressed="${inc}">Einnahme</button></div>
 <button class="btn alt full" id="scan" style="margin-bottom:12px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-4px;margin-right:6px" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>Beleg fotografieren oder hochladen</button><input type="file" id="rfile" accept="image/*,application/pdf" hidden>
 <input class="amount" id="amt" inputmode="decimal" placeholder="0,00 €" value="${esc(draft.amt)}" aria-label="Betrag in Euro" autocomplete="off">
 <label>Kategorie</label><div class="chips">${cs.map(c=>`<button class="chip" data-cat="${c.id}" aria-pressed="${sel===c.id}">${ico(c.icon,c.color)}${esc(c.name)}</button>`).join('')}</div>
 <div class="grid2"><div><label for="note">Notiz</label><input id="note" placeholder="${inc?'z. B. Flohmarkt':'z. B. Wocheneinkauf'}" value="${esc(draft.note)}"></div><div><label for="date">Datum</label><input id="date" type="date" value="${esc(draft.date||today())}"></div></div>
 <label>Tags <span class="mute">(optional)</span></label><div id="tagbox"></div>
 <button class="btn full" id="saveTx" style="margin-top:18px">Speichern · +1 XP</button>
 <p class="note">Jeder Tag mit Eintrag ist ein Tracking-Tag (+3 XP) und hält deinen Streak. Jede Buchung bringt +1 XP (bis 10 pro Tag), ein Belegfoto zusätzlich +2 XP.${inc?' Einnahmen erhöhen dein freies Budget für diesen Monat. Dein festes Gehalt stellst du im Zahnrad ein.':''}</p>`};
let chestSeen={};
function goalsHtml(){const act=S.goals.filter(g=>!g.doneAt),done=S.goals.filter(g=>g.doneAt).sort((a,b)=>b.doneAt.localeCompare(a.doneAt));
 const card=g=>{const sv=gSaved(g),pc=Math.min(100,Math.floor(mPct(g))),la=g.link&&S.assets.find(a=>a.id===g.link),an=chestSeen[g.id]!==pc;chestSeen[g.id]=pc;
  const nx=mNext(g),near=S.prefs.hint.near?mNear(g):null,tp=mTempo(g),st=mStreak(g);
  return `<div class="card"><div class="mcard">${chestSvg(pc,g.color,false,an)}<div><div class="row" style="gap:8px">${ico(g.icon,g.color,26)}<b class="sp">${esc(g.name)}</b><b class="num">${pc} %</b></div>
  <div class="meter"><i style="width:${pc}%;background:${g.color}"></i></div><div class="mute" style="font-size:14px;margin-top:4px">${eur(sv)} von ${eur(g.target)}${g.due?' · bis '+fmtD(g.due):''}</div>
  <div class="mute" style="font-size:14px">${nx.m<100?'Nächster Meilenstein: '+nx.m+' % · noch '+eur(Math.ceil(nx.left)):'Noch '+eur(Math.ceil(nx.left))+' bis zur Truhe'}</div>
  ${st?`<div class="row" style="gap:4px;font-size:14px;margin-top:2px">${ico('flame','#ff8a00',20)}<b>${st} ${st===1?'Monat':'Monate in Folge'}</b></div>`:''}</div></div>
  ${near?`<div class="hint">${near}</div>`:''}${tp?`<div class="amp"><i style="background:${tp.c}"></i><span>${tp.t}</span></div>`:''}
  ${g.reward?`<div class="mute" style="font-size:14px;margin-top:6px">Belohnung: ${esc(g.reward)}</div>`:''}
  ${la?`<div class="row" style="margin-top:6px">${ico(la.icon,la.color,26)}<span class="mute">Gekoppelt an ${esc(la.name)}</span></div>`:''}
  <div class="row" style="margin-top:10px;flex-wrap:wrap">${la?'':`<button class="btn sm" data-depm="${esc(g.id)}">+ Einzahlen</button>`}<span class="sp"></span><button class="btn sm alt" data-editm="${esc(g.id)}">Bearbeiten</button><button class="btn sm alt" data-delgoal="${esc(g.id)}">Entfernen</button></div></div>`};
 return `<div class="row"><h2 class="sp" style="margin-top:4px">Missionen</h2><button class="btn sm" id="newGoal">Neue Mission</button></div>
 <p class="mute" style="margin-top:0">Jeder Euro füllt deine Schatztruhe. Bei 25, 50 und 75 % gibt es Meilensteine, bei 100 % öffnet sich die Truhe mit Beute.</p>
 ${act.length?act.map(card).join(''):`<div class="card empty">${chestSvg(0,'#8a5cff')}<p class="mute">Noch keine Mission. Leg deine erste an, zum Beispiel einen Notgroschen oder den nächsten Urlaub.</p></div>`}
 ${done.length?`<h2>Erledigt</h2><div class="card">${done.map(g=>{const it=g.loot&&LOOT.find(x=>x.id===g.loot);return `<div class="tx"><div style="width:44px">${chestSvg(100,g.color,true)}</div><span class="sp"><b style="display:block">${esc(g.name)}</b><span class="mute" style="font-size:13px">${fmtD(g.doneAt)} · ${eur(g.target)}${g.xpOk?' · +'+(MISSION.doneXp+(g.bonus||0))+' XP':''}${it?' · <span style="color:'+RARITY[it.r][1]+'">'+esc(it.n)+'</span>':''}</span></span><button class="del" data-delgoal="${esc(g.id)}" aria-label="Entfernen">×</button></div>`}).join('')}</div>`:''}`}
/* ---------- Auswertung ---------- */
let aTab='uebersicht',rSel='m0',rFrom='',rTo='',dMode='out';
const MN=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
function range(){const d=new Date(),y=d.getFullYear(),m=d.getMonth(),F=(yy,mm)=>dkey(new Date(yy,mm,1)),L=(yy,mm)=>dkey(new Date(yy,mm+1,0));
 if(rSel==='m1')return[F(y,m-1),L(y,m-1)];if(rSel==='m3')return[F(y,m-2),L(y,m)];if(rSel==='m6')return[F(y,m-5),L(y,m)];if(rSel==='m12')return[F(y,m-11),L(y,m)];
 if(rSel==='y')return[y+'-01-01',y+'-12-31'];if(rSel==='c'){const a=rFrom||F(y,m),b=rTo||today();return a<=b?[a,b]:[b,a]}return[F(y,m),L(y,m)]}
function stats(){const[a,b]=range(),now=today().slice(0,7),tx=S.tx.filter(t=>t.date>=a&&t.date<=b&&(!aTags.length||aTags.every(g=>(t.tags||[]).includes(g))));const months=[];
 let d=new Date(+a.slice(0,4),+a.slice(5,7)-1,1);while(dkey(d).slice(0,7)<=b.slice(0,7)&&months.length<60){const k=dkey(d).slice(0,7);if(k<=now)months.push(k);d=new Date(d.getFullYear(),d.getMonth()+1,1)}
 const noReg=aTags.length>0,fxM=k=>noReg?0:fixFor(k),incM=k=>noReg?0:incFor(k);
 const mon=months.map(k=>{const t=tx.filter(x=>x.date.slice(0,7)===k);return{k,inn:incM(k)+t.filter(x=>x.kind==='in').reduce((s,x)=>s+x.amt,0),out:fxM(k)+t.filter(x=>x.kind!=='in').reduce((s,x)=>s+x.amt,0)}});
 const slices=kind=>{const cs=kind==='in'?S.incCats:S.cats,out=[];cs.forEach(c=>{const v=tx.filter(x=>(kind==='in')===(x.kind==='in')&&x.cat===c.id).reduce((s,x)=>s+x.amt,0);if(v>0)out.push({n:c.name,c:c.color,i:c.icon,v})});
  const reg=months.reduce((s,k)=>s+(kind==='in'?incM(k):fxM(k)),0);if(reg>0)out.push({n:kind==='in'?'Regelmäßige Einnahmen':'Fixkosten & Abos',c:'#7d84a3',i:kind==='in'?'work':'home',v:reg});return out.sort((x,y)=>y.v-x.v)};
 return{a,b,months,mon,slices}}
function donut(sl){const tot=sl.reduce((s,x)=>s+x.v,0);if(!tot)return'';const R0=88,R1=56,C=100;let ang=-Math.PI/2;
 const pt=(r,t)=>(C+r*Math.cos(t)).toFixed(2)+' '+(C+r*Math.sin(t)).toFixed(2);
 const paths=sl.map((x,i)=>{const da=x.v/tot*Math.PI*2,a0=ang,a1=ang+Math.min(da,Math.PI*2-.0001);ang+=da;const lg=a1-a0>Math.PI?1:0;
  return `<path d="M${pt(R0,a0)}A${R0} ${R0} 0 ${lg} 1 ${pt(R0,a1)}L${pt(R1,a1)}A${R1} ${R1} 0 ${lg} 0 ${pt(R1,a0)}Z" fill="${esc(x.c)}" data-tip="${esc(x.n)}: ${eur(x.v)} · ${Math.round(x.v/tot*100)} %"></path>`}).join('');
 return `<svg viewBox="0 0 200 200" role="img" aria-label="Kreisdiagramm nach Kategorie">${paths}<text x="100" y="96" text-anchor="middle" font-size="12" fill="var(--mute)">Summe</text><text x="100" y="116" text-anchor="middle" font-size="18" font-weight="800" fill="var(--ink)">${eur(tot)}</text></svg>`}
V.auswertung=()=>{const seg=`<h2>Auswertung</h2><div class="seg" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px"><button class="chip" data-at="uebersicht" aria-pressed="${aTab==='uebersicht'}" style="justify-content:center">Übersicht</button><button class="chip" data-at="ziele" aria-pressed="${aTab==='ziele'}" style="justify-content:center">Missionen</button><button class="chip" data-at="bosse" aria-pressed="${aTab==='bosse'}" style="justify-content:center">Bosse</button><button class="chip" data-at="tags" aria-pressed="${aTab==='tags'}" style="justify-content:center">Tags</button></div>`;
 if(aTab==='tags')return seg+tagsHtml();
 if(aTab==='ziele')return seg+goalsHtml();
 if(aTab==='bosse')return seg+bossesHtml();
 const st=stats(),sl=st.slices(dMode),tot=sl.reduce((s,x)=>s+x.v,0);
 const ti=st.mon.reduce((s,x)=>s+x.inn,0),to=st.mon.reduce((s,x)=>s+x.out,0),mx=Math.max(1,...st.mon.map(x=>Math.max(x.inn,x.out)));
 const fmt=k=>MN[+k.slice(5,7)-1]+(st.months.length>12||k.slice(0,4)!==today().slice(0,4)?" '"+k.slice(2,4):'');
 return seg+repCard()+fcCard()+`<label for="rsel">Zeitraum</label><select id="rsel" style="margin-bottom:12px">${[['m0','Dieser Monat'],['m1','Letzter Monat'],['m3','Letzte 3 Monate'],['m6','Letzte 6 Monate'],['m12','Letzte 12 Monate'],['y','Dieses Jahr'],['c','Eigener Zeitraum']].map(([k,n])=>`<option value="${k}" ${rSel===k?'selected':''}>${n}</option>`).join('')}</select>
 ${rSel==='c'?`<div class="grid2" style="margin-bottom:12px"><div><label for="rf">Von</label><input type="date" id="rf" value="${st.a}"></div><div><label for="rt">Bis</label><input type="date" id="rt" value="${st.b}"></div></div>`:''}
 ${S.tags.length?`<label>Nach Tags filtern</label><div class="chips" style="margin-bottom:12px">${S.tags.map(g=>`<button class="chip" data-atag="${esc(g.id)}" aria-pressed="${aTags.includes(g.id)}"><span class="dot" style="background:${esc(g.color)}"></span>#${esc(g.name)}</button>`).join('')}</div>${aTags.length?`<div class="hint" style="margin:-4px 0 12px">Nur Buchungen mit ${aTags.filter(tagById).map(id=>'#'+esc(tagById(id).name)).join(' und ')}. Fixkosten und regelmäßige Einnahmen sind ausgeblendet.</div>`:''}`:''}
 <div class="tiles"><div class="tile">Einnahmen<b>${eur(ti)}</b></div><div class="tile">Ausgaben<b>${eur(to)}</b></div><div class="tile">Saldo<b style="color:${ti-to<0?'var(--coral)':'var(--ok)'}">${ti-to<0?'−':'+'}${eur(Math.abs(ti-to))}</b></div></div>
 <div class="row" style="flex-wrap:wrap;margin-bottom:12px"><button class="btn sm alt" data-io="exp">Exportieren</button><button class="btn sm alt" data-io="imp">Kontoauszug importieren</button></div>
 <div class="card tipbox"><b>${dMode==='in'?'Einnahmen':'Ausgaben'} nach Kategorie</b><div class="chips" style="margin-top:8px"><button class="chip" data-dm="out" aria-pressed="${dMode==='out'}">Ausgaben</button><button class="chip" data-dm="in" aria-pressed="${dMode==='in'}">Einnahmen</button></div>
 ${tot?`<div class="donut" style="margin-top:12px">${donut(sl)}<div>${sl.map(x=>`<div class="leg" data-tip="${esc(x.n)}: ${eur(x.v)} · ${Math.round(x.v/tot*100)} %">${ico(x.i,x.c)}<span class="sp">${esc(x.n)}</span><span class="num">${eur(x.v)}</span><span class="mute num" style="width:40px">${Math.round(x.v/tot*100)} %</span></div>`).join('')}</div></div><div class="tipline mute">Tipp auf ein Segment für Details.</div>`:'<p class="mute">In diesem Zeitraum gibt es noch keine Buchungen.</p>'}</div>
 <div class="card tipbox"><b>Einnahmen und Ausgaben pro Monat</b>
 ${st.mon.length?`<div class="gb"><div class="gl"><span>${eur(mx)}</span></div>${st.mon.map(x=>`<div class="m" role="button" tabindex="0" data-mk="${x.k}" data-mi="${x.inn}" data-mo="${x.out}" style="cursor:pointer" data-tip="${MN[+x.k.slice(5,7)-1]} ${x.k.slice(0,4)}: Einnahmen ${eur(x.inn)}, Ausgaben ${eur(x.out)}, Saldo ${eur(x.inn-x.out)}"><span style="height:${x.inn/mx*100}%;background:var(--ok)"></span><span style="height:${x.out/mx*100}%;background:var(--coral)"></span></div>`).join('')}</div>
 <div class="ml">${st.mon.map((x,i)=>`<span>${st.mon.length>8&&i%2?'':fmt(x.k)}</span>`).join('')}</div>
 <div class="legend"><span><span class="dot" style="display:inline-block;background:var(--ok)"></span> Einnahmen</span><span><span class="dot" style="display:inline-block;background:var(--coral)"></span> Ausgaben</span></div><div class="tipline mute">Tipp auf einen Monat für die Werte.</div>`:'<p class="mute">Kein abgeschlossener oder laufender Monat im Zeitraum.</p>'}</div>
 <p class="note">Fixkosten und regelmäßige Einnahmen zählen mit dem Betrag, der im jeweiligen Monat galt, und nur in ihren Fälligkeitsmonaten. Zukünftige Monate werden nicht mitgezählt.</p>`};

/* ---------- Vermögen ---------- */
// Jeder Eintrag hat hist:[{d:'JJJJ-MM-TT',v:Wert}]. src beschreibt die Datenquelle; heute nur 'manual'.
// Für automatische Kurse später einen Anbieter in QUOTES eintragen, z. B. QUOTES.etf=async src=>({d:today(),v:src.qty*kurs}),
// und refreshQuotes() beim Start aufrufen. Er schreibt neue Stände über addHist(), Verlauf und Ziele folgen automatisch.
const QUOTES={};
async function refreshQuotes(){for(const a of S.assets){const f=QUOTES[a.src&&a.src.type];if(!f)continue;try{const r=await f(a.src);if(r&&isFinite(r.v))addHist(a,r.d||today(),r.v)}catch(e){}}save();render()}
const last=it=>it.hist.length?it.hist[it.hist.length-1]:null;
const val=it=>last(it)?.v||0;
const valAt=(it,d)=>{let v=0;for(const h of it.hist){if(h.d<=d)v=h.v;else break}return v};
const gSaved=g=>{const a=g.link&&S.assets.find(x=>x.id===g.link);return a?val(a):g.saved};
const fmtD=d=>new Date(d+'T12:00').toLocaleDateString('de-DE',{day:'numeric',month:'short',year:'numeric'});
function addHist(it,d,v){const before=S.goals.filter(g=>g.link===it.id).map(g=>[g,gSaved(g)>=g.target]);
 it.hist=it.hist.filter(h=>h.d!==d);it.hist.push({d,v:Math.round(v*100)/100});it.hist.sort((a,b)=>a.d.localeCompare(b.d));if(it.hist.length>500)it.hist=it.hist.slice(-500);
 }
function payoff(l){const c=last(l);if(!c||c.v<=0)return{done:true};const q=(l.zins||0)/1200;
 if(l.rate>0){let b=c.v,m=0;while(b>0.01&&m<720){b=b*(1+q)-l.rate;m++}if(b>0.01)return{never:true};const d=new Date(c.d+'T12:00');d.setMonth(d.getMonth()+m);return{date:d,months:m}}
 if(l.end&&l.end>c.d){const a=new Date(c.d+'T12:00'),e=new Date(l.end+'T12:00'),n=Math.max(1,(e.getFullYear()-a.getFullYear())*12+e.getMonth()-a.getMonth());return{date:e,need:q?c.v*q/(1-Math.pow(1+q,-n)):c.v/n}}
 return{}}
function nwSeries(){const ds=[...new Set([...S.assets,...S.liabs].flatMap(x=>x.hist.map(h=>h.d)))].sort();
 return ds.map(d=>({d,v:S.assets.reduce((s,a)=>s+valAt(a,d),0)-S.liabs.reduce((s,l)=>s+valAt(l,d),0)}))}
V.vermoegen=()=>{const ti=S.assets.reduce((s,a)=>s+val(a),0),tl=S.liabs.reduce((s,l)=>s+val(l),0),nw=ti-tl,ser=nwSeries();
 const row=(k,it,extra)=>`<div class="tx"><button class="ibtn row sp" data-item="${k}:${esc(it.id)}" style="text-align:left;color:inherit;font:inherit;gap:10px;flex:1;min-height:44px">${ico(it.icon,it.color)}<span class="sp"><span style="display:block">${esc(it.name)}</span><span class="mute" style="display:block;font-size:13px">${last(it)?'Stand: '+fmtD(last(it).d):'Noch kein Wert'}</span>${extra||''}</span><span class="num" style="font-weight:600">${last(it)?eur(val(it)):'–'}</span></button><button class="mini" data-delitem="${k}:${esc(it.id)}" aria-label="${esc(it.name)} löschen">−</button></div>`;
 return `<div class="result tipbox" style="margin-top:4px"><small>Nettovermögen</small><div class="big">${nw<0?'−':''}${eur(Math.abs(nw))}</div><div class="sub"><span>Investments <b>${eur(ti)}</b></span><span>Verbindlichkeiten <b>${eur(tl)}</b></span></div>
 ${ser.length>1?`<div class="fig nwfig" style="min-height:0;height:110px;margin-top:12px"><svg id="nwc" aria-label="Verlauf des Nettovermögens"></svg></div><div class="tipline" style="opacity:.92">Tipp auf das Diagramm für einzelne Stände.</div>`:`<p style="font-size:14px;opacity:.9;margin:10px 0 0">Der Verlauf erscheint, sobald du Werte zu mindestens zwei Daten eingetragen hast.</p>`}</div>
 ${(()=>{const x=fireCalc(fireIn()),pc=Math.min(100,x.pct);return `<button class="card full" id="fireCard" style="display:block;text-align:left;color:inherit;font:inherit;width:100%;border:0;cursor:pointer"><div class="row"><span class="sp"><b>Finanzielle Freiheit (FIRE)</b><span class="mute" style="display:block;font-size:14px">${x.done?'Ziel erreicht!':x.never?'Mit aktueller Sparrate nicht erreichbar':'Voraussichtlich '+fYear(x.months)+' · in '+fS(x.months)}</span></span><b class="num">${Math.floor(x.pct)} %</b><span aria-hidden="true">›</span></div><div class="meter"><i style="width:${pc}%;background:var(--lime)"></i></div></button>`})()}
 <div class="row"><h2 class="sp">Investments</h2><span class="mute num">${eur(ti)}</span></div>
 <div class="card">${S.assets.map(a=>row('inv',a)).join('')||'<p class="mute" style="margin:0">Noch keine Investments.</p>'}
 <button class="addrow" data-additem="inv"><span class="mini plus" aria-hidden="true">+</span>Investment hinzufügen</button></div>
 <div class="row"><h2 class="sp">Verbindlichkeiten</h2><span class="mute num">${eur(tl)}</span></div>
 <div class="card">${S.liabs.map(l=>{const p=payoff(l),mx=Math.max(0,...l.hist.map(h=>h.v)),pr=mx>0&&last(l)?Math.round((1-val(l)/mx)*100):0;
  const ex=last(l)?`<span class="mute" style="display:block;font-size:13px">${p.done?'Abbezahlt':p.never?'Rate deckt die Zinsen nicht':p.date?'Abbezahlt ca. '+p.date.toLocaleDateString('de-DE',{month:'short',year:'numeric'})+(p.need?' · nötige Rate '+eur(p.need):''):'Rate oder Enddatum fehlt'}</span>${mx>0&&pr>0?`<span class="meter" style="display:block;margin-top:5px"><i style="width:${pr}%;background:var(--ok)"></i></span><span class="mute" style="display:block;font-size:13px">${pr} % getilgt</span>`:''}`:'';
  return row('lia',l,ex)}).join('')||'<p class="mute" style="margin:0">Keine Verbindlichkeiten.</p>'}
 <button class="addrow" data-additem="lia"><span class="mini plus" aria-hidden="true">+</span>Verbindlichkeit hinzufügen</button></div>
 <p class="note">Tipp auf einen Eintrag, um einen neuen Stand einzutragen. Jeder Stand wird gespeichert und bildet den Verlauf.</p>`};
function drawNW(){const svg=$('#nwc');if(!svg)return;const ser=nwSeries();const draw=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;
 const t=ser.map(x=>new Date(x.d+'T12:00').getTime()),t0=t[0],t1=t[t.length-1]||t0+1,vs=ser.map(x=>x.v),lo=Math.min(0,...vs),hi=Math.max(...vs),rg=hi-lo||1,p=6;
 const X=i=>p+(t1>t0?(t[i]-t0)/(t1-t0):0)*(W-2*p),Y=v=>H-p-(v-lo)/rg*(H-2*p);
 const line=ser.map((x,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(x.v).toFixed(1)).join('');
 svg.innerHTML=`<path d="${line}L${X(ser.length-1).toFixed(1)} ${H-p}L${X(0).toFixed(1)} ${H-p}Z" fill="#fff" opacity=".14"/><path d="${line}" fill="none" stroke="var(--lime)" stroke-width="2" stroke-linejoin="round"/>`+
 ser.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(x.v)}" r="4" fill="var(--lime)"/><rect x="${X(i)-12}" y="0" width="24" height="${H}" fill="transparent" data-tip="${fmtD(x.d)}: ${x.v<0?'−':''}${eur(Math.abs(x.v))}" style="cursor:pointer"/>`).join('')};
 draw();if(!window.nwRO){window.nwRO=new ResizeObserver(()=>drawNW())}window.nwRO.disconnect();window.nwRO.observe(svg)}
function confirmDel(name,fn){sheet(`<h2 style="margin-top:0">Wirklich löschen?</h2><p class="mute">„${esc(name)}“ und alle gespeicherten Stände werden entfernt. Das lässt sich nicht rückgängig machen.</p>
 <div class="grid2" style="margin-top:16px"><button class="btn alt" data-x>Abbrechen</button><button class="btn" data-ok style="background:var(--coral)">Löschen</button></div>`,s=>{s.querySelector('[data-x]').onclick=()=>s.remove();s.querySelector('[data-ok]').onclick=()=>{s.remove();fn()}})}
function itemSheet(ref){const [k,id]=ref.split(':'),lia=k==='lia',it=(lia?S.liabs:S.assets).find(x=>x.id===id);if(!it)return;const c=last(it);
 sheet(`<div class="row" style="margin-bottom:6px">${ico(it.icon,it.color,44)}<h2 class="sp" style="margin:0">${esc(it.name)}</h2><button class="btn sm alt" data-ed>Name &amp; Icon</button></div>
 <div class="grid2"><div><label for="iv">${lia?'Restschuld':'Aktueller Wert'} (€)</label><input id="iv" inputmode="decimal" value="${c?String(c.v).replace('.',','):''}" placeholder="0,00"></div><div><label for="id">Stand</label><input id="id" type="date" value="${today()}"></div></div>
 ${lia?`<div class="grid2"><div><label for="ir">Monatliche Rate (€)</label><input id="ir" inputmode="decimal" value="${it.rate||''}"></div><div><label for="iz">Zinssatz (% p. a.)</label><input id="iz" inputmode="decimal" value="${it.zins||''}"></div></div>
 <label for="ie">Enddatum (optional, wenn keine Rate bekannt)</label><input id="ie" type="date" value="${esc(it.end||'')}">`:''}
 ${lia&&c&&c.v>0?`<div class="chips" style="margin-top:12px"><button class="chip" id="crit" aria-pressed="false">Sondertilgung (kritischer Treffer)</button></div>`:''}
 <button class="btn full" data-ok style="margin-top:16px">Stand speichern</button>
 ${it.hist.length?`<h2>Verlauf</h2><div class="card">${it.hist.slice().reverse().slice(0,12).map(h=>`<div class="kv"><span>${fmtD(h.d)}</span><span class="num">${eur(h.v,2)}</span></div>`).join('')}</div>`:''}`,s=>{
 s.querySelector('[data-ed]').onclick=()=>{s.remove();picker(it,()=>{save();render()})};const cb=s.querySelector('#crit');if(cb)cb.onclick=()=>cb.setAttribute('aria-pressed',cb.getAttribute('aria-pressed')!=='true');
 s.querySelector('[data-ok]').onclick=()=>{const v=numIn(s.querySelector('#iv').value),d=s.querySelector('#id').value||today();
  if(s.querySelector('#iv').value.trim()===''||v<0){s.querySelector('#iv').focus();toast('Bitte einen Wert eingeben');return}
  if(lia){it.rate=numIn(s.querySelector('#ir').value);it.zins=numIn(s.querySelector('#iz').value);it.end=s.querySelector('#ie').value||''}
  const first=!it.hist.length,pv=c?c.v:0;addHist(it,d,v);if(lia&&!first&&v<pv&&d>=c.d)bossHit(it,pv-v,cb&&cb.getAttribute('aria-pressed')==='true');if(first)addXP(10,'Vermögen erfasst');else save();s.remove();render()}})}
function addItemSheet(k){const lia=k==='lia',it={id:(lia?'lia_':'inv_')+Date.now(),name:'',icon:lia?'loan':'stocks',color:lia?'#e83a2a':'#2346ff',hist:[]};
 if(lia)Object.assign(it,{rate:0,zins:0,end:''});else it.src={type:'manual'};
 sheet(`<h2 style="margin-top:0">${lia?'Verbindlichkeit':'Investment'} hinzufügen</h2>
 <label for="an">Name</label><input id="an" placeholder="${lia?'z. B. Studienkredit':'z. B. Bausparvertrag'}" autocomplete="off">
 ${lia?'':`<label for="acl">Anlageklasse</label><select id="acl">${ACLS.map(([k,n])=>`<option value="${k}" ${k==='sonstige'?'selected':''}>${n}</option>`).join('')}</select>`}
 <div class="grid2"><div><label for="av">${lia?'Restschuld':'Wert'} (€)</label><input id="av" inputmode="decimal" placeholder="0,00"></div><div><label for="ad">Stand</label><input id="ad" type="date" value="${today()}"></div></div>
 ${lia?`<div class="grid2"><div><label for="ar">Monatliche Rate (€)</label><input id="ar" inputmode="decimal"></div><div><label for="az">Zinssatz (% p. a.)</label><input id="az" inputmode="decimal"></div></div><label for="ae">Enddatum (optional)</label><input id="ae" type="date">`:''}
 <h2>Icon</h2><div class="ipick">${pickIcons().map(x=>`<button data-ic="${x}" aria-pressed="${it.icon===x}" aria-label="${x}"><svg viewBox="0 0 24 24">${ICONS[x]}</svg></button>`).join('')}</div>
 <h2>Farbe</h2><div class="sw">${SWATCH.map(x=>`<button data-col="${x}" aria-pressed="${it.color===x}" style="background:${x}" aria-label="Farbe ${x}"></button>`).join('')}</div>
 <button class="btn full" data-ok style="margin-top:20px">Hinzufügen</button>`,s=>{s.querySelector('#an').focus();
 s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.ic){it.icon=b.dataset.ic;s.querySelectorAll('[data-ic]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  if(b.dataset.col){it.color=b.dataset.col;s.querySelectorAll('[data-col]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  if(b.dataset.ok!==undefined){it.name=s.querySelector('#an').value.trim().slice(0,40);if(!it.name){toast('Bitte einen Namen eingeben');s.querySelector('#an').focus();return}
   if(!lia)it.cls=s.querySelector('#acl').value;
   if(lia){it.rate=numIn(s.querySelector('#ar').value);it.zins=numIn(s.querySelector('#az').value);it.end=s.querySelector('#ae').value||''}
   const vs=s.querySelector('#av').value.trim();if(vs)addHist(it,s.querySelector('#ad').value||today(),numIn(vs));
   (lia?S.liabs:S.assets).push(it);save();s.remove();render();toast(it.name+' hinzugefügt')}})})}
function linkSheet(gid){const g=S.goals.find(x=>x.id===gid);if(!g)return;
 sheet(`<h2 style="margin-top:0">Ziel mit Vermögen koppeln</h2><p class="mute">Der Fortschritt von „${esc(g.name)}“ folgt dann automatisch dem aktuellen Wert des Investments.</p>
 <label for="lk">Vermögenswert</label><select id="lk"><option value="">Nicht gekoppelt (selbst einzahlen)</option>${S.assets.map(a=>`<option value="${esc(a.id)}" ${g.link===a.id?'selected':''}>${esc(a.name)}${last(a)?' · '+eur(val(a)):''}</option>`).join('')}</select>
 <button class="btn full" data-ok style="margin-top:16px">Übernehmen</button>`,s=>s.querySelector('[data-ok]').onclick=()=>{const v=s.querySelector('#lk').value||null;if(g.link&&!v)g.saved=gSaved(g);
  g.link=v;save();s.remove();render()})}

/* ---------- Missionen & Beute: Konfiguration ---------- */
const MISSION={ms:[25,50,75],msXp:5,doneXp:10,minTarget:100,minDays:14,maxPerMonth:3,nearPct:10,nearEur:50,bonus:[10,50]};
const RARITY={c:['Gewöhnlich','#8a96a8',60],r:['Selten','#2f9fb8',28],e:['Episch','#8a3cf0',10],l:['Legendär','#c99400',2]};
// Beute-Pool: [id, Typ, Name, Seltenheit, Wert]  Typen: theme (Akzentfarbe), icon, sound, frame (Rahmen ums Rang-Emblem)
const LOOT=[
 ['th_ozean','theme','Farbthema Ozean','c','#0a7bc2'],['th_wald','theme','Farbthema Wald','c','#1b8a5a'],['th_sonne','theme','Farbthema Sonnenuntergang','r','#e8590c'],
 ['th_beere','theme','Farbthema Beere','r','#c2255c'],['th_nacht','theme','Farbthema Mitternacht','e','#6741d9'],['th_gold','theme','Farbthema Gold','l','#b8860b'],
 ['ic_trophy','icon','Icon Pokal','c','trophy'],['ic_clover','icon','Icon Kleeblatt','c','clover'],['ic_rocket','icon','Icon Rakete','r','rocket'],['ic_crown','icon','Icon Krone','r','crown'],['ic_diamond','icon','Icon Diamant','e','diamond'],
 ['so_muenze','sound','Sound Münzregen','c','muenze'],['so_glocke','sound','Sound Glocke','r','glocke'],['so_arcade','sound','Sound Arcade','e','arcade'],['so_fanfare','sound','Sound Fanfare','l','fanfare'],
 ['fr_silber','frame','Rahmen Silber','c','linear-gradient(135deg,#eef1f6,#9aa3b5)'],['fr_gold','frame','Rahmen Gold','r','linear-gradient(135deg,#ffe680,#c99400)'],
 ['fr_smaragd','frame','Rahmen Smaragd','e','linear-gradient(135deg,#7dffc0,#0f9d6a)'],['fr_regen','frame','Rahmen Regenbogen','l','conic-gradient(#ff5d4d,#ffd84a,#3fd49a,#3a5bff,#8a3cf0,#ff5d4d)']
].map(([id,type,n,r,v])=>({id,type,n,r,v}));
const LTYPE={theme:'Farbthemen',icon:'Besondere Icons',sound:'Sounds',frame:'Emblem-Rahmen'};
const LICONS={trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4"/>',
 clover:'<path d="M12 12c-3-1-5-3-3-6 2-2 4 0 3 3 1-3 4-5 6-3 2 3-1 5-3 6 3 0 5 2 3 5-2 2-5 0-6-3 0 3-3 5-5 3-2-3 0-5 3-5zM12 12l2 9"/>',
 rocket:'<path d="M12 3c3 2 5 6 4 11l-2 3h-4l-2-3c-1-5 1-9 4-11z"/><circle cx="12" cy="10" r="1.6"/><path d="M8 14l-3 3 3 1M16 14l3 3-3 1M11 20h2"/>',
 crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/><path d="M5 19h14"/>',
 diamond:'<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16 3-16"/>'};
Object.assign(ICONS,LICONS);
const lootOwned=id=>!!(S.coll&&S.coll.items[id]);
const pickIcons=()=>Object.keys(ICONS).filter(k=>!LICONS[k]||lootOwned('ic_'+k));
function rollLoot(target){const f=Math.max(0,Math.min(1,Math.log10(Math.max(100,target)/100)/3)),w={c:60-38*f,r:28+8*f,e:10+18*f,l:2+12*f};
 const free=LOOT.filter(x=>!lootOwned(x.id));if(!free.length)return null;
 const rs=Object.keys(w).filter(r=>free.some(x=>x.r===r)),tot=rs.reduce((a,r)=>a+w[r],0);let x=Math.random()*tot,r=rs[0];for(const k of rs){x-=w[k];if(x<=0){r=k;break}}
 const pool=free.filter(i=>i.r===r);return pool[Math.floor(Math.random()*pool.length)]}

/* ---------- Missionen: Logik ---------- */
const dDiff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const mPct=g=>g.target>0?gSaved(g)/g.target*100:0;
function mDeps(g){const la=g.link&&S.assets.find(a=>a.id===g.link);if(la){const out=[];la.hist.forEach((h,i)=>{const pv=i?la.hist[i-1].v:0;if(h.v>pv)out.push({date:h.d,amt:h.v-pv})});return out}
 return S.deps.filter(d=>d.goal===g.id)}
function mStreak(g){const ms=new Set(mDeps(g).map(d=>d.date.slice(0,7)));let m=today().slice(0,7);if(!ms.has(m))m=mAdd(m,-1);let n=0;while(ms.has(m)){n++;m=mAdd(m,-1)}return n}
function mPace(g){const from=mAdd(today().slice(0,7),-2)+'-01';const sum=mDeps(g).filter(d=>d.date>=from).reduce((a,d)=>a+d.amt,0);const days=Math.max(30,dDiff(from,today()));return sum/days*30.44}
function mTempo(g){if(!g.due||g.doneAt)return null;const sv=gSaved(g),rem=g.target-sv,t=today();if(rem<=0)return null;
 if(g.due<=t)return{c:'var(--coral)',t:'Zieldatum überschritten. Setz dir ein neues Datum oder bleib einfach dran.'};
 const start=g.created||t,tot=Math.max(1,dDiff(start,g.due)),el=Math.max(0,dDiff(start,t)),exp=g.target*el/tot,wk=g.target/tot*7;
 const mLeft=Math.max(.5,dDiff(t,g.due)/30.44),need=rem/mLeft,pace=mPace(g),dueTxt=new Date(g.due+'T12:00').toLocaleDateString('de-DE',{month:'long',year:'numeric'});
 if(sv>=exp){const w=Math.round((sv-exp)/wk);return{c:'var(--ok)',t:w>=1?'Du bist '+(w===1?'1 Woche':w+' Wochen')+' vor dem Plan.':'Du liegst genau im Plan.'}}
 if(pace>=need)return{c:'var(--ok)',t:'Mit deinem Tempo schaffst du es bis '+dueTxt+'.'};
 if(pace>0&&need<=pace*1.5)return{c:'#e0a800',t:'Leg '+eur(Math.ceil(need-pace))+' mehr pro Monat drauf, dann schaffst du es bis '+dueTxt+'.'};
 const nd=pace>0?(()=>{const d=new Date();d.setDate(d.getDate()+Math.ceil(rem/pace*30.44));return d.toLocaleDateString('de-DE',{month:'long',year:'numeric'})})():null;
 return{c:'var(--coral)',t:'Zieldatum mit aktuellem Tempo nicht erreichbar. Nötig wären '+eur(Math.ceil(need))+' pro Monat'+(nd?' oder ein neues Zieldatum im '+nd:'')+'.'}}
function mNext(g){const sv=gSaved(g),pc=mPct(g),m=MISSION.ms.find(x=>pc<x);const goal=m?g.target*m/100:g.target;return{m:m||100,left:Math.max(0,goal-sv)}}
function mNear(g){if(g.doneAt)return null;const n=mNext(g),step=g.target*(n.m===100?100-MISSION.ms[MISSION.ms.length-1]:25)/100;
 return n.left>0&&(n.left<=MISSION.nearEur||n.left<=step*MISSION.nearPct/100)?'Nur noch '+eur(Math.ceil(n.left))+(n.m===100?' bis zum Ziel!':' bis zum nächsten Meilenstein!'):null}
let MQ=[],mOn=false;
function bigMoment(f){MQ.push(f);if(!mOn)momentNext()}
function momentNext(){const f=MQ.shift();mOn=!!f;if(f)setTimeout(f,350)}
function confetti(o){if(S.prefs.anim===false||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cs=['#d4ff3a','#ffd84a','#ff8a00','#e83a8f','#00a6d6','#fff'];
 for(let k=0;k<60;k++){const c=document.createElement('i');c.className='cf';c.style.left=Math.random()*100+'%';c.style.background=cs[k%cs.length];c.style.animationDuration=(1.8+Math.random()*2)+'s';c.style.animationDelay=(Math.random()*.6)+'s';o.append(c)}}
// Prüft Meilensteine und Abschlüsse; silent = Nachtrag ohne Pop-ups (Migration)
function missionCheck(silent){let ch=false;const t=today();
 S.goals.forEach(g=>{if(!g.created){const d=S.deps.filter(x=>x.goal===g.id).map(x=>x.date).sort()[0];g.created=d||t;ch=true}if(!g.ms)g.ms={};
  if(g.doneAt)return;const pc=mPct(g),ok=g.target>=MISSION.minTarget;
  MISSION.ms.forEach(m=>{if(pc>=m&&!g.ms[m]){g.ms[m]={d:t,xp:ok?MISSION.msXp:0};ch=true;if(!silent&&pc<100){toast('Meilenstein '+m+' % · '+g.name+(ok?' · +'+MISSION.msXp+' XP':''));ding('ms')}}});
  if(pc>=100){g.doneAt=t;ch=true;const mon=t.slice(0,7),cnt=S.goals.filter(x=>x!==g&&x.xpOk&&x.doneAt&&x.doneAt.slice(0,7)===mon).length;
   const why=g.target<MISSION.minTarget?'Für XP und Beute braucht eine Mission mindestens '+eur(MISSION.minTarget)+' Zielbetrag.':dDiff(g.created,t)<MISSION.minDays?'Für XP und Beute muss eine Mission mindestens '+MISSION.minDays+' Tage laufen.':cnt>=MISSION.maxPerMonth?'Diesen Monat gab es schon '+MISSION.maxPerMonth+' Truhen mit Beute.':'';
   g.xpOk=!why&&!silent;if(g.xpOk){g.bonus=MISSION.bonus[0]+Math.floor(Math.random()*(MISSION.bonus[1]-MISSION.bonus[0]+1));const it=rollLoot(g.target);if(it){g.loot=it.id;S.coll.items[it.id]=t}}
   if(!silent)bigMoment(()=>chestOpen(g,why))}});
 return ch}

/* ---------- Bosse: Konfiguration ---------- */
const BOSS={
 debtXp:[[50000,500],[10000,300],[1000,150],[0,50]],   // ursprüngliche Schuld ab … € -> XP
 debtNames:[[/auto/i,'Autokredit-Drache','#e83a2a'],[/immo|haus|wohnung|bau/i,'Immobilien-Golem','#8a5cff'],[/kreditkarte/i,'Kreditkarten-Kraken','#00a6d6'],[/raten/i,'Ratenkauf-Ratte','#ff8a00'],[/./,'Schulden-Schatten','#5b6280']],
 month:{xp:50,cut:15,round:5,names:[[/liefer|essen gehen|restaurant|takeaway/i,'Lieferdienst-Lindwurm'],[/shop|kleidung|mode/i,'Shopping-Sirene'],[/freizeit|ausgehen|hobby/i,'Freizeit-Phantom'],[/mobil|tank|auto|sprit/i,'Tankstellen-Troll'],[/snack|süß|kiosk|kaffee/i,'Snack-Gremlin'],[/lebensmittel|supermarkt/i,'Supermarkt-Ungeheuer']]},
 special:{
  dispo:{n:'Dispo-Dämon',xp:100,c:'#e83a2a',d:'Einen ganzen Kalendermonat lang nie im Minus auf dem Konto. Am Monatsende fragt dich die App.'},
  impulse:{n:'Impulskauf-Kobold',xp:150,c:'#0fb58f',days:30,limit:50,cats:/freizeit|shop/i,d:'30 Tage lang keine einzelne Ausgabe in Freizeit oder Shopping über deinem Limit.'},
  hydra:{n:'Abo-Hydra',xp:150,c:'#8a5cff',heads:3,d:'Jedes Abo aus „Fixkosten & Abos“ ist ein Kopf. Kündige 3 davon, um sie zu besiegen.'},
  titan:{n:'Inflations-Titan',xp:300,c:'#c99400',d:'Endgegner: Dein Nettovermögen wächst über 12 Monate stärker als die Inflation.'}}};
const bossOf=(l)=>{if(S.boss.debt[l.id]&&S.boss.debt[l.id].name)return S.boss.debt[l.id].name;const t=l.name+' '+l.id.replace('lia_rate','ratenkauf kreditkarte');return BOSS.debtNames.find(([r])=>r.test(l.id==='lia_rate'?'kreditkarte':l.id==='lia_auto'?'auto':l.id==='lia_immo'?'immo':l.name))[1]};
const bossCol=(l)=>BOSS.debtNames.find(([r,n])=>n===bossOf(l)||r.test(l.name))?.[2]||'#5b6280';
const datv=n=>/Drache$/.test(n)?'dem '+n+'n':/(Ratte|Sirene|Hydra)$/.test(n)?'der '+n:'dem '+n;
const debtMax=l=>Math.max(0,...l.hist.map(h=>h.v));
const debtXp=m=>BOSS.debtXp.find(([x])=>m>=x)[1];
const monthName=c=>{const x=BOSS.month.names.find(([r])=>r.test(c.name));return x?x[1]:c.name+'-Monster'};
function catSpent(cid,m){return S.tx.filter(t=>t.kind!=='in'&&t.cat===cid&&t.date.slice(0,7)===m).reduce((a,t)=>a+t.amt,0)}
function pickMonthBoss(m,skip){const prev=[1,2,3].map(k=>mAdd(m,-k)).filter(x=>S.tx.some(t=>t.date.slice(0,7)===x));if(!prev.length)return null;
 const sc=S.cats.map(c=>{const avg=prev.reduce((a,x)=>a+catSpent(c.id,x),0)/prev.length,base=c.budget>0?avg/c.budget:avg/100;return{c,avg,base}}).filter(x=>x.avg>=20&&!(skip||[]).includes(x.c.id)).sort((a,b)=>b.base-a.base);
 if(!sc.length)return null;const x=sc[0],r=BOSS.month.round;return{cat:x.c.id,avg:Math.round(x.avg),limit:Math.max(r,Math.round(x.avg*(1-BOSS.month.cut/100)/r)*r)}}
function impCats(){const c=S.cats.filter(c=>BOSS.special.impulse.cats.test(c.name));return (c.length?c:S.cats).map(c=>c.id)}
function nwAt2(d){return S.assets.reduce((a,x)=>a+valAt(x,d),0)-S.liabs.reduce((a,x)=>a+valAt(x,d),0)}
function titanState(){const t=today(),ago=dkey(new Date(Date.now()-365*864e5)),first=[...S.assets,...S.liabs].flatMap(x=>x.hist.map(h=>h.d)).sort()[0];
 if(!first||first>ago)return{ok:false,txt:first?'Noch zu wenig Verlauf: Ab '+fmtD(dkey(new Date(new Date(first+'T12:00').getTime()+365*864e5)))+' kann der Titan fallen.':'Trag dein Vermögen im Vermögen-Tab ein.'};
 const a=nwAt2(ago),n=nwAt2(t),inf=(CI.fire||CI0.fire).i||2,g=a>0?(n-a)/a*100:null;
 return{ok:g!==null&&g>inf,txt:g===null?'Vor 12 Monaten war dein Nettovermögen nicht positiv.':'Wachstum in 12 Monaten: '+String(Math.round(g*10)/10).replace('.',',')+' % (Inflation: '+String(inf).replace('.',',')+' %)'}}
function impState(b){const lim=b.limit,cs=impCats(),bad=S.tx.filter(t=>t.kind!=='in'&&cs.includes(t.cat)&&t.date>=b.start&&t.amt>lim).map(t=>t.date).sort();const from=bad.length?mAddDay(bad[bad.length-1]):b.start;
 return{from,days:Math.max(0,dDiff(from,today())),reset:bad.length>0}}
// Prüft Bosse: Sieg/Niederlage, neue Monats-Bosse. silent = Nachtrag ohne Pop-ups
function bossCheck(silent){let ch=false;const B=S.boss,t=today(),ym=t.slice(0,7);
 S.liabs.forEach(l=>{const mx=debtMax(l);if(mx<=0)return;const b=B.debt[l.id]=B.debt[l.id]||{hits:[]};if(!b.max||b.max<mx){b.max=mx;ch=true}
  if(val(l)<=0&&!b.won){b.won=t;b.xp=debtXp(b.max);ch=true;if(!silent)bigMoment(()=>bossWin(bossOf(l),b.xp,bossCol(l)))}
  if(val(l)>0&&b.won){delete b.won;delete b.xp;ch=true}});
 Object.entries(B.month).forEach(([m,b])=>{if(m>=ym)return;if(b.st==='fight'){const sp=catSpent(b.cat,m);b.spent=sp;b.st=sp<=b.limit?'won':'lost';b.end=mAdd(m,1)+'-01';if(b.st==='won')b.xp=BOSS.month.xp;ch=true;
   const c=S.cats.find(c=>c.id===b.cat),n=c?monthName(c):'Monats-Boss';if(!silent){if(b.st==='won')bigMoment(()=>bossWin(n,b.xp,c?c.color:'#8a5cff'));else toast(n+' ist entkommen. Nächsten Monat schlägst du zurück!')}}
  else if(b.st==='offer'){b.st='expired';ch=true}});
 if(!B.month[ym]){const x=pickMonthBoss(ym);if(x){B.month[ym]={...x,st:'offer',rr:0};ch=true;const c=S.cats.find(c=>c.id===x.cat);if(!silent&&S.prefs.hint.mstart)setTimeout(()=>toast('Neuer Monats-Boss: '+monthName(c)+'! Schau unter Auswertung · Bosse.'),1200)}}
 const sp=B.sp;
 if(sp.impulse&&sp.impulse.st==='fight'&&impState(sp.impulse).days>=BOSS.special.impulse.days){sp.impulse.st='won';sp.impulse.won=t;sp.impulse.xp=BOSS.special.impulse.xp;ch=true;if(!silent)bigMoment(()=>bossWin(BOSS.special.impulse.n,sp.impulse.xp,BOSS.special.impulse.c))}
 if(sp.hydra&&sp.hydra.st==='fight'&&sp.hydra.cut.length>=BOSS.special.hydra.heads){sp.hydra.st='won';sp.hydra.won=t;sp.hydra.xp=BOSS.special.hydra.xp;ch=true;if(!silent)bigMoment(()=>bossWin(BOSS.special.hydra.n,sp.hydra.xp,BOSS.special.hydra.c))}
 if(sp.titan&&sp.titan.st==='fight'&&titanState().ok){sp.titan.st='won';sp.titan.won=t;sp.titan.xp=BOSS.special.titan.xp;ch=true;if(!silent)bigMoment(()=>bossWin(BOSS.special.titan.n,sp.titan.xp,BOSS.special.titan.c))}
 if(sp.dispo&&sp.dispo.st==='fight'&&!silent){const sm=sp.dispo.start.slice(8)==='01'?sp.dispo.start.slice(0,7):mAdd(sp.dispo.start.slice(0,7),1);
  for(let m=sm;m<ym;m=mAdd(m,1)){if(!sp.dispo.asked[m]){const mm=m;setTimeout(()=>dispoAsk(mm),900);break}}}
 return ch}
function bossMetrics(){const w=bossesWon(),ms=Object.keys(S.boss.month).sort();let run=0,best=0,pm=null;
 ms.forEach(m=>{const b=S.boss.month[m];if(b.st==='won'){run=pm&&mAdd(pm,1)===m&&run>0?run+1:1;best=Math.max(best,run)}else if(b.st==='lost'||b.st==='skip'||b.st==='expired')run=0;pm=m});
 return{bossN:w.length,dragon:+w.some(x=>x.k==='debt'&&x.max>=10000),titan:+!!(S.boss.sp.titan&&S.boss.sp.titan.won),monthRun:best}}
function bossesWon(){const B=S.boss,out=[];S.liabs.forEach(l=>{const b=B.debt[l.id];if(b&&b.won)out.push({n:bossOf(l),d:b.won,xp:b.xp,c:bossCol(l),k:'debt',max:b.max})});
 Object.entries(B.month).forEach(([m,b])=>{if(b.st==='won'){const c=S.cats.find(c=>c.id===b.cat);out.push({n:c?monthName(c):'Monats-Boss',d:b.end,xp:b.xp,c:c?c.color:'#8a5cff',k:'month',m})}});
 Object.entries(B.sp).forEach(([k,b])=>{if(b&&b.won)out.push({n:BOSS.special[k].n,d:b.won,xp:b.xp,c:BOSS.special[k].c,k})});return out.sort((a,b)=>b.d.localeCompare(a.d))}
function bossHit(l,amt,crit){const b=S.boss.debt[l.id]=S.boss.debt[l.id]||{hits:[],max:debtMax(l)};b.hits.push({d:today(),amt,crit:!!crit});if(b.hits.length>200)b.hits=b.hits.slice(-200);b.hit=Date.now();
 ding(crit?'crit':'hit');toast((crit?'Kritischer Treffer! ':'')+'Du hast '+datv(bossOf(l))+' '+eur(amt)+' Schaden zugefügt!')}
function bossWin(n,xp,c){ding('rank');const o=document.createElement('div');o.className='rankup';o.setAttribute('role','dialog');
 o.innerHTML=`<div style="font-size:15px;opacity:.85">Boss besiegt!</div><div class="em" style="margin:14px 0">${bossSvg(c,true).replace('<svg','<svg width="150" height="150"')}</div><div style="font-size:34px;font-weight:800;line-height:1.1">${esc(n)}</div>
 <p style="font-size:19px;margin:10px 0 0"><b>+${xp} XP</b></p><p style="opacity:.8">Der Sieg landet in deiner Trophäenwand.</p><button class="btn lime" style="margin-top:10px;min-width:180px">Weiter</button>`;confetti(o);
 o.querySelector('button').onclick=()=>{o.remove();momentNext()};document.body.append(o)}
function dispoAsk(m){if(document.querySelector('.dispoask'))return;sheet(`<div class="lvup dispoask">${bossSvg(BOSS.special.dispo.c).replace('<svg','<svg width="96" height="96"')}<h2 style="margin:8px 0 4px">Dispo-Dämon</h2><p>War dein Girokonto im <b>${mName(m)}</b> jeden Tag im Plus?</p>
 <div class="grid2"><button class="btn" data-a="1">Ja, immer im Plus</button><button class="btn alt" data-a="0">Nein</button></div></div>`,s=>{s.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const d=S.boss.sp.dispo;d.asked[m]=b.dataset.a;s.remove();
  if(b.dataset.a==='1'){d.st='won';d.won=today();d.xp=BOSS.special.dispo.xp;save();bigMoment(()=>bossWin(BOSS.special.dispo.n,d.xp,BOSS.special.dispo.c));render()}else{save();toast('Kein Problem. Der Dämon bleibt, nächsten Monat greifst du wieder an.')}})})}
const hpBar=(pc,c)=>`<div class="hp"><i style="width:${Math.max(0,Math.min(100,pc))}%${c?';background:'+c:''}"></i></div>`;
function bossesHtml(){const B=S.boss,ym=today().slice(0,7),mb=B.month[ym],act=[],avail=[];
 S.liabs.forEach(l=>{const b=B.debt[l.id],mx=debtMax(l);if(mx<=0||(b&&b.won))return;const hp=val(l),hit=b&&b.hit&&Date.now()-b.hit<4000;const crit=b&&b.hits.filter(h=>h.crit).length;
  act.push(`<div class="card${hit?' shake':''}"><div class="boss">${bossSvg(bossCol(l))}<div><span class="mute" style="font-size:13px">Schulden-Boss · ${esc(l.name)}</span><b style="display:block">${esc(bossOf(l))}</b>${hpBar(hp/mx*100)}
  <div class="row"><b class="num">${eur(hp)}</b><span class="mute sp">von ${eur(mx)} HP</span></div><div class="mute" style="font-size:14px">Belohnung: ${debtXp(mx)} XP${crit?' · '+crit+' kritische Treffer':''}</div></div></div>
  <div class="row" style="margin-top:10px"><span class="sp"></span><button class="btn sm alt" data-bren="${esc(l.id)}">Umbenennen</button><button class="btn sm" data-item="lia:${esc(l.id)}">Angreifen</button></div></div>`)});
 if(mb&&(mb.st==='offer'||mb.st==='fight')){const c=S.cats.find(c=>c.id===mb.cat);if(c){const n=monthName(c),sp=catSpent(c.id,ym),left=mb.limit-sp,dl=new Date(new Date().getFullYear(),new Date().getMonth()+1,0).getDate()-new Date().getDate();
  act.unshift(`<div class="card"><div class="boss">${bossSvg(c.color)}<div><span class="mute" style="font-size:13px">Monats-Boss · ${mName(ym)}</span><b style="display:block">${esc(n)}</b>
  ${mb.st==='fight'?`${hpBar(left/mb.limit*100,left<mb.limit*.2?'var(--coral)':'')}<div class="row"><b class="num">${left>=0?'Noch '+eur(left)+' – halte durch!':'Limit um '+eur(-left)+' überschritten'}</b></div><div class="mute" style="font-size:14px">${esc(c.name)}: ${eur(sp)} von ${eur(mb.limit)} · noch ${dl+1} ${dl?'Tage':'Tag'} · Sieg: +${BOSS.month.xp} XP</div>${S.prefs.hint.mend&&dl<=3&&left>=0?'<div class="hint">Der Monat läuft aus. Nur noch '+(dl+1)+(dl?' Tage':' Tag')+' durchhalten!</div>':''}`
  :`<p style="margin:4px 0 0;font-size:14px">In den letzten Monaten hast du in <b>${esc(c.name)}</b> im Schnitt ${eur(mb.avg)} ausgegeben. Bleib diesen Monat unter dem Limit (−${BOSS.month.cut} %).</p>`}</div></div>
  ${mb.st==='offer'?`<label for="mbl">Limit für ${mName(ym)} (€)</label><div class="row"><input id="mbl" inputmode="decimal" value="${mb.limit}"><button class="btn" id="mbGo">Kampf starten</button></div><div class="row" style="margin-top:8px"><span class="sp"></span>${mb.rr?'':'<button class="btn sm alt" id="mbRe">Neu würfeln</button>'}<button class="btn sm alt" id="mbNo">Ablehnen</button></div>`:''}</div>`)}}
 Object.entries(BOSS.special).forEach(([k,c])=>{const b=B.sp[k];if(b&&b.won)return;if(k==='hydra'&&S.fix.filter(regActive).length<c.heads&&!(b&&b.st==='fight'))return;
  if(b&&b.st==='fight'){let body='',hx='';
   if(k==='impulse'){const st=impState(b);body=`${hpBar((1-st.days/c.days)*100)}<div class="mute" style="font-size:14px">${st.days} von ${c.days} Tagen ohne Ausgabe über ${eur(b.limit)}${st.reset?' (Neustart nach einem Treffer)':''}</div>`}
   if(k==='hydra'){const heads=S.fix.filter(regActive).map(f=>`<div class="kv"><span>${esc(f.name)} · ${eur(f.amt)}${ivN(f)>1?'/'+IV[f.intervall][2]:''}</span><button class="btn sm alt" data-cut="${esc(f.id)}">Gekündigt</button></div>`).join('');body=`${hpBar((1-b.cut.length/c.heads)*100)}<div class="mute" style="font-size:14px">${b.cut.length} von ${c.heads} Köpfen abgeschlagen${b.cut.length?': '+b.cut.map(esc).join(', '):''}</div>`;hx=`<div style="margin-top:10px">${heads}</div>`}
   if(k==='titan'){const st=titanState();body=`<div class="mute" style="font-size:14px">${st.txt}</div>`}
   if(k==='dispo')body=`<div class="mute" style="font-size:14px">Am Ende jedes Monats fragt dich die App, ob dein Konto immer im Plus war.</div>`;
   act.push(`<div class="card"><div class="boss">${bossSvg(c.c)}<div><span class="mute" style="font-size:13px">Sonder-Boss</span><b style="display:block">${c.n}</b>${body}<div class="mute" style="font-size:14px">Belohnung: ${c.xp} XP</div></div></div>${hx}</div>`)}
  else avail.push(`<div class="card"><div class="boss">${bossSvg(c.c)}<div><b>${c.n}</b><p class="mute" style="margin:4px 0;font-size:14px">${c.d}</p><div style="font-size:14px">Belohnung: <b>${c.xp} XP</b></div>
   ${k==='impulse'?`<label for="ipl">Dein Limit pro Ausgabe (€)</label><input id="ipl" inputmode="decimal" value="${c.limit}">`:''}<button class="btn sm" data-sboss="${k}" style="margin-top:8px">Kampf starten</button></div></div></div>`)});
 const won=bossesWon();
 return `<h2 style="margin-top:4px">Aktive Kämpfe</h2>${act.join('')||'<div class="card empty"><p class="mute">Gerade kein aktiver Kampf. Starte unten einen Sonder-Boss. Schulden aus dem Vermögen-Tab erscheinen hier automatisch.</p></div>'}
 ${avail.length?'<h2>Verfügbare Sonder-Bosse</h2>'+avail.join(''):''}
 <h2>Trophäenwand</h2>${won.length?`<div class="card">${won.map(w=>`<div class="tx"><div style="width:44px">${bossSvg(w.c,true)}</div><span class="sp"><b style="display:block">${esc(w.n)}</b><span class="mute" style="font-size:13px">Besiegt am ${fmtD(w.d)} · +${w.xp} XP</span></span></div>`).join('')}</div>`:'<div class="card empty"><p class="mute">Noch keine Trophäen. Dein erster Sieg landet hier.</p></div>'}`}

/* ---------- FIRE: Daten & Berechnung ---------- */
// Datengrundlage aus der App: Ø der letzten bis zu 12 abgeschlossenen Monate
function fireData(){const now=today().slice(0,7),ms=[...new Set(S.tx.map(t=>t.date.slice(0,7)))].filter(m=>m<now).sort().slice(-12);
 const agg=m=>{const inc=incFor(m),fx=fixFor(m),t=S.tx.filter(x=>x.date.slice(0,7)===m);
  return{inn:inc+t.filter(x=>x.kind==='in').reduce((a,x)=>a+x.amt,0),out:fx+t.filter(x=>x.kind!=='in').reduce((a,x)=>a+x.amt,0)}};
 const rows=(ms.length?ms:[now]).map(agg),n=rows.length,exp=rows.reduce((a,x)=>a+x.out,0)/n,inn=rows.reduce((a,x)=>a+x.inn,0)/n,sv=inn-exp;
 const nwAll=S.assets.reduce((a,x)=>a+val(x),0)-S.liabs.reduce((a,x)=>a+val(x),0);
 const nwInv=S.assets.filter(a=>clsOf(a)!=='immo').reduce((a,x)=>a+val(x),0)-S.liabs.filter(l=>l.id!=='lia_immo').reduce((a,x)=>a+val(x),0);
 return{months:ms.length,exp,inc:inn,save:sv,rate:inn>0?sv/inn*100:0,nwAll,nwInv}}
// Reine Rechenfunktion: Eingaben -> Ergebnis (heutige Kaufkraft, monatlicher Zinseszins)
function fireCalc({start,save,exp,r,inf,wr,age,ret}){const target=wr>0?exp*12/(wr/100):Infinity,rr=(1+r/100)/(1+inf/100)-1,q=Math.pow(1+rr,1/12)-1;
 const pct=target>0&&isFinite(target)?Math.max(0,start)/target*100:0,left=age>0&&ret>age?(ret-age)*12:null;
 const coastAt=(b,m)=>left!==null&&m<=left&&b>0&&b*Math.pow(1+q,left-m)>=target;
 const pts=[{y:0,bal:start,paid:start}];let bal=start,paid=start,m=0,coastM=coastAt(bal,0)?0:null;
 if(start>=target)return{target,done:true,months:0,pct,pts,coastM,rr,noSave:save<=0};
 while(bal<target&&m<1200){bal=bal*(1+q)+save;paid+=save;m++;if(coastM===null&&coastAt(bal,m))coastM=m;if(m%12===0)pts.push({y:m/12,bal,paid})}
 const ok=bal>=target;if(ok&&m%12)pts.push({y:m/12,bal,paid});
 return{target,done:false,reached:ok,never:!ok,months:ok?m:null,pct,pts,coastM,rr,noSave:save<=0}}
function fireIn(o){const v=CI.fire||CI0.fire,d=fireData(),x=v.x??d.exp,sv=v.s??d.save;
 return Object.assign({start:v.inv?d.nwInv:d.nwAll,save:sv,exp:x,r:v.r,inf:v.i,wr:v.w,age:v.a||null,ret:v.ra||67},o||{})}
function fireMetrics(){try{const res=fireCalc(fireIn());return{fireUsed:+!!(S.calc&&S.calc.k_fire),firePct:res.pct,coast:+(res.coastM===0)}}catch(e){return{fireUsed:0,firePct:0,coast:0}}}
const fYM=m=>{const y=Math.floor(m/12),k=m%12;return (y?y+(y===1?' Jahr':' Jahren'):'')+(y&&k?' und ':'')+(k?k+(k===1?' Monat':' Monaten'):'')||'0 Monaten'};
const fS=m=>{const y=Math.floor(m/12),k=m%12;return (y?y+' J.':'')+(y&&k?' ':'')+(k?k+' M.':'')||'0 M.'};
const fYear=m=>{const d=new Date();d.setMonth(d.getMonth()+m);return d.getFullYear()};

/* ---------- Rechner ---------- */
let calcTab='zins';const CI0={zins:{k:10000,r:200,p:6,j:20},kredit:{b:15000,p:6.9,j:5},ziel:{z:5000,s:500,r:250,p:2},netto:{b:3500,kl:1,ki:0,zb:2.9,sk:1},
 immo:{n:null,a:null,ek:60000,z:3.6,t:2,j:10,bl:'NW',mk:1,q:35},
 fire:{r:7,i:2,w:4,x:null,s:null,a:null,ra:67,inv:0}};
let CI={};function loadCI(){for(const k in CI0)CI[k]=Object.assign({},CI0[k],(S.calcIn||{})[k]||{});S.calcIn=CI}
const BL=[['BW','Baden-Württemberg',5],['BY','Bayern',3.5],['BE','Berlin',6],['BB','Brandenburg',6.5],['HB','Bremen',5.5],['HH','Hamburg',5.5],['HE','Hessen',6],['MV','Mecklenburg-Vorpommern',6],['NI','Niedersachsen',5],['NW','Nordrhein-Westfalen',6.5],['RP','Rheinland-Pfalz',5],['SL','Saarland',6.5],['SN','Sachsen',5.5],['ST','Sachsen-Anhalt',5],['SH','Schleswig-Holstein',6.5],['TH','Thüringen',5]];
const ZB=[['2.5','2,5 %'],['2.69','2,69 %'],['2.9','2,9 % (Durchschnitt)'],['3.1','3,1 %'],['3.29','3,29 %'],['3.5','3,5 %'],['3.9','3,9 %']];
const fixSum=()=>fixFor(curM());
V.rechner=()=>{const t=calcTab,v=CI[t];const f=(id,lab,val,suf)=>`<div><label for="${id}">${lab}${suf?' ('+suf+')':''}</label><input id="${id}" data-ci="${id}" inputmode="decimal" value="${esc(val)}"></div>`;
 let form='';
 if(t==='zins')form=`<div class="grid2">${f('k','Startkapital',v.k,'€')}${f('r','Sparrate',v.r,'€/Monat')}${f('p','Rendite',v.p,'% p. a.')}${f('j','Laufzeit',v.j,'Jahre')}</div>`;
 if(t==='kredit')form=`<div class="grid2">${f('b','Kreditbetrag',v.b,'€')}${f('p','Sollzins',v.p,'% p. a.')}${f('j','Laufzeit',v.j,'Jahre')}</div>`;
 if(t==='immo'){const fs=Math.round(fixAvg());form=`<div class="grid2">${f('n','Netto Haushalt',v.n??Math.round(incAvg()),'€/Monat')}${f('a','Ausgaben & Fixkosten',v.a??fs,'€/Monat')}${f('ek','Eigenkapital',v.ek,'€')}${f('z','Sollzins',v.z,'% p. a.')}${f('t','Anfängliche Tilgung',v.t,'% p. a.')}${f('j','Zinsbindung',v.j,'Jahre')}${f('q','Rate max.',v.q,'% vom Netto')}</div>
 <label for="bl">Bundesland (Grunderwerbsteuer)</label><select id="bl" data-ci="bl">${BL.map(([k,n,g])=>`<option value="${k}" ${k===v.bl?'selected':''}>${n} (${String(g).replace('.',',')} %)</option>`).join('')}</select>
 <div class="chips" style="margin-top:12px"><button class="chip" data-tog="mk" aria-pressed="${!!v.mk}">Mit Makler (3,57 %)</button></div>
 <p class="note">Einkommen und Fixkosten sind aus deinen Einstellungen vorausgefüllt. Zieh die heutige Miete ab, wenn die Rate sie ersetzt.</p>`}
 if(t==='fire'){const d=fireData();form=`<div class="grid2">${f('x','Ausgaben im Ruhestand',v.x??Math.round(d.exp),'€/Monat')}${f('s','Sparrate',v.s??Math.round(d.save),'€/Monat')}${f('r','Rendite',v.r,'% p. a.')}${f('i','Inflation',v.i,'% p. a.')}${f('a','Dein Alter',v.a??'','Jahre')}${f('ra','Rentenalter',v.ra,'Jahre')}</div>
 <label>Entnahmerate</label><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">${[3,3.5,4].map(w=>`<button class="chip" data-wr="${w}" aria-pressed="${v.w===w}" style="justify-content:center">${String(w).replace('.',',')} %</button>`).join('')}</div>
 <p class="note" style="margin-top:6px">Wie viel du pro Jahr aus dem Vermögen entnimmst. 4 % entspricht dem 25-Fachen deiner Jahresausgaben. Niedriger ist sicherer, braucht aber ein größeres Vermögen (3 % = 33-fach, 3,5 % = 29-fach).</p>
 <div class="chips" style="margin-top:4px"><button class="chip" data-tog="inv" aria-pressed="${!!v.inv}">Nur investierbares Vermögen (ohne selbstgenutzte Immobilie)</button></div>
 <button class="btn sm" id="fireReset" style="margin-top:12px">Zurücksetzen auf App-Werte</button>`}
 if(t==='ziel')form=`<div class="grid2">${f('z','Sparziel',v.z,'€')}${f('s','Schon gespart',v.s,'€')}${f('r','Sparrate',v.r,'€/Monat')}${f('p','Zins',v.p,'% p. a.')}</div>`;
 if(t==='netto')form=`<div class="grid2">${f('b','Bruttogehalt',v.b,'€/Monat')}${f('zb','KV-Zusatzbeitrag',v.zb,'%')}</div><label>Steuerklasse</label><div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px">${[1,2,3,4,5,6].map(k=>`<button class="chip" data-sk="${k}" aria-pressed="${(v.sk||1)===k}" style="justify-content:center;padding:0">${['I','II','III','IV','V','VI'][k-1]}</button>`).join('')}</div><p class="note" style="margin-top:6px">${['Ledig','Alleinerziehend','Verheiratet, höheres Einkommen (Partner in V)','Verheiratet, ähnliches Einkommen','Verheiratet, geringeres Einkommen (Partner in III)','Zweit- oder Nebenjob'][(v.sk||1)-1]}</p>
 <label for="zbs">Zusatzbeitrag schnell wählen</label><select id="zbs">${ZB.map(([x,n])=>`<option value="${x}" ${+x===v.zb?'selected':''}>${n}</option>`).join('')}<option value="" ${ZB.some(([x])=>+x===v.zb)?'':'selected'}>Eigener Wert</option></select><div class="chips" style="margin-top:12px"><button class="chip" data-tog="kl" aria-pressed="${!!v.kl}">Kinderlos</button><button class="chip" data-tog="ki" aria-pressed="${!!v.ki}">Kirchensteuer</button></div>`;
 return `<h2>Finanzrechner</h2><div class="seg">${[['fire','FIRE'],['zins','Zinseszins'],['kredit','Kredit'],['immo','Immobilie'],['ziel','Sparziel-Dauer'],['netto','Brutto-Netto']].map(([k,n])=>`<button class="chip" data-tab="${k}" aria-pressed="${k===t}">${n}</button>`).join('')}</div>
 <div id="res"></div><div class="card">${form}</div><div id="res2"></div>`};
function calc(){const t=calcTab,v=CI[t];let r='',r2='';
 if(t==='fire'){if(!S.calc.k_fire){S.calc.k_fire=true;save();setTimeout(render,50)}
  const d=fireData(),inp=fireIn(),res=fireCalc(inp),age=inp.age,pc=Math.min(100,res.pct);
  const head=res.done?`<small>Glückwunsch!</small><div class="big" style="font-size:clamp(28px,9vw,40px)">Du bist finanziell frei</div><div class="sub"><span>Dein Vermögen deckt deine Ausgaben bei ${String(inp.wr).replace('.',',')} % Entnahme.</span></div>`
   :res.never?`<small>Finanzielle Freiheit</small><div class="big" style="font-size:clamp(24px,7vw,32px)">Mit der aktuellen Sparrate nicht erreichbar</div><div class="sub"><span>${res.noSave?'Deine Sparrate ist 0 € oder negativ. Erhöhe sie unten, um ein Ergebnis zu sehen.':'Selbst nach 100 Jahren wäre das Ziel nicht erreicht. Erhöhe die Sparrate oder senke die Ausgaben.'}</span></div>`
   :`<small>Finanziell frei in</small><div class="big" style="font-size:clamp(30px,10vw,44px)">${res.months<12?res.months+(res.months===1?' Monat':' Monaten'):Math.floor(res.months/12)+(res.months<24?' Jahr':' Jahren')}</div><div class="sub"><span>${res.months>=12&&res.months%12?'und '+(res.months%12)+(res.months%12===1?' Monat':' Monaten')+' · ':''}im Jahr <b>${fYear(res.months)}</b>${age?` · mit <b>${Math.floor(age+res.months/12)} Jahren</b>`:''}</span></div>`;
  r=`<div class="result">${head}</div>`;
  const lev=o=>{const x=fireCalc(fireIn(o));return x.done?0:x.months};
  const base=res.done?0:res.months,l1=res.never?null:lev({save:inp.save+100}),l2=res.never?null:lev({exp:inp.exp*.9,save:inp.save+inp.exp*.1});
  const lvTxt=(n,lab)=>n===null||base===null?'':`<div class="kv"><span>${lab}</span><span class="num" style="white-space:nowrap"><b>${base-n>0?fS(base-n)+' früher':'gleich'}</b></span></div>`;
  const stage=(lab,f,desc)=>{const x=fireCalc(fireIn({exp:inp.exp*f}));return `<div class="kv"><span>${lab}<span class="mute" style="display:block;font-size:13px">${desc} · Ziel ${eur(x.target)}</span></span><span class="num" style="text-align:right">${x.done?'erreicht':x.never?'nicht erreichbar':fYear(x.months)}<span class="mute" style="display:block;font-size:13px;white-space:nowrap">${x.done?'':x.never?'':'in '+fS(x.months)}</span></span></div>`};
  const coast=age?(res.coastM===0?'<b>Erreicht.</b> Ohne weiteres Sparen wächst dein Vermögen bis '+inp.ret+' auf die FIRE-Zahl.':res.coastM!==null?'Voraussichtlich <b>'+fYear(res.coastM)+'</b>, mit '+Math.floor(age+res.coastM/12)+'. Ab dann könntest du mit dem Sparen aufhören und wärst mit '+inp.ret+' trotzdem frei.':'Vor dem Rentenalter ('+inp.ret+') nicht erreichbar.'):'Trag oben dein Alter ein, dann berechne ich, ab wann du nicht mehr sparen müsstest.';
  const P=res.pts,mx=Math.max(1,res.target===Infinity?1:res.target,...P.map(x=>x.bal)),tl=isFinite(res.target)?Math.min(100,res.target/mx*100):0;
  const chart=P.length>1?`<div class="card"><b>Vermögensverlauf bis zum Ziel</b><div style="position:relative"><div class="bars" style="height:140px">${P.map(x=>{const pa=Math.max(0,Math.min(x.paid,x.bal)),gr=Math.max(0,x.bal-pa);return `<div title="Jahr ${x.y}: ${eur(x.bal)}"><span style="height:${gr/mx*100}%;background:var(--lime)"></span><span style="height:${pa/mx*100}%;background:var(--blue)"></span></div>`}).join('')}</div>
   <div style="position:absolute;left:0;right:0;bottom:${tl}%;border-top:2px dashed var(--ink);opacity:.55;pointer-events:none"></div></div>
   <div class="legend"><span><span class="dot" style="display:inline-block;background:var(--blue)"></span> Eingezahlt</span><span><span class="dot" style="display:inline-block;background:var(--lime)"></span> Rendite</span><span>┅ Zielvermögen</span></div>
   <div class="row mute" style="font-size:12px;justify-content:space-between;margin-top:4px"><span>heute</span><span>in ${Math.round(P[P.length-1].y)} Jahren</span></div></div>`:'';
  r2=`<div class="card"><div class="kv"><span>Zielvermögen (FIRE-Zahl)</span><span class="num"><b>${isFinite(res.target)?eur(res.target):'–'}</b></span></div><div class="kv"><span>${v.inv?'Investierbares Vermögen':'Aktuelles Nettovermögen'}</span><span class="num">${eur(inp.start)}</span></div>
   <div class="meter" style="height:12px;margin-top:10px"><i style="width:${pc}%;background:var(--lime)"></i></div><p style="margin:8px 0 0">Du hast <b>${Math.floor(res.pct)} %</b> deiner FIRE-Zahl erreicht.</p></div>
   ${chart}
   ${res.never||res.done?'':`<h2>Was wäre wenn?</h2><div class="card">${lvTxt(l1,'+100 € Sparrate pro Monat')}${lvTxt(l2,'10 % weniger Ausgaben')}</div>`}
   <h2>Zwischenstufen</h2><div class="card"><div class="kv" style="display:block"><span>Coast FIRE</span><span class="mute" style="display:block;font-size:14px;margin-top:2px">${coast}</span></div>
   ${stage('Lean FIRE',.7,'70 % deiner Ausgaben')}${stage('FIRE',1,'deine Ausgaben')}${stage('Fat FIRE',1.5,'150 % deiner Ausgaben')}</div>
   <h2>Datengrundlage</h2><div class="card"><div class="kv"><span>Ø Ausgaben inkl. Fixkosten</span><span class="num">${eur(d.exp)}/Monat</span></div><div class="kv"><span>Ø Netto-Einnahmen</span><span class="num">${eur(d.inc)}/Monat</span></div><div class="kv"><span>Ø Sparrate</span><span class="num">${eur(d.save)}/Monat (${Math.round(d.rate)} %)</span></div>
   <p class="note" style="margin:8px 0 0">${d.months?'Durchschnitt der letzten '+(d.months===1?'abgeschlossenen Monats':d.months+' abgeschlossenen Monate')+'.':'Noch kein abgeschlossener Monat, deshalb rechne ich mit dem laufenden Monat.'}${d.months<3?' <b>Weniger als 3 Monate Daten, die Werte sind noch ungenau.</b>':''}</p></div>
   ${isFinite(res.target)&&!res.done?`<button class="btn lime full" id="fireGoal">FIRE-Zahl als Ziel speichern</button>`:''}
   <p class="note">Beträge in heutiger Kaufkraft (reale Rendite ${String(Math.round(res.rr*1000)/10).replace('.',',')} % = Rendite minus Inflation). Unverbindliche Modellrechnung: Renditen sind nicht garantiert, Steuern und Abgaben sind nicht berücksichtigt. Keine Anlageberatung.</p>`;
  $('#res').innerHTML=r;$('#res2').innerHTML=r2;
  const fg=$('#fireGoal');if(fg)fg.onclick=()=>{let g=S.goals.find(x=>x.fire);if(!g){g={id:'g'+Date.now(),name:'Finanzielle Freiheit',saved:0,rate:Math.max(0,Math.round(inp.save)),fire:1,created:today(),ms:{},icon:'sun',color:'#c99400'};S.goals.push(g)}
   g.target=Math.round(res.target);g.saved=Math.max(0,Math.round(inp.start));save();toast('FIRE-Zahl als Ziel gespeichert');go('ziele')};return}
 if(t==='zins'){const q=v.p/100/12;let bal=v.k,paid=v.k;const ys=[];for(let m=1;m<=Math.round(v.j*12);m++){bal=bal*(1+q)+v.r;paid+=v.r;if(m%12===0)ys.push({paid,bal})}
  const mx=Math.max(1,...ys.map(y=>y.bal));
  r=`<div class="result"><small>Endkapital nach ${v.j} Jahren</small><div class="big">${eur(bal)}</div><div class="sub"><span>Eingezahlt <b>${eur(paid)}</b></span><span>Zinsen <b>${eur(bal-paid)}</b></span></div></div>`;
  r2=ys.length?`<div class="card"><b>Wachstum pro Jahr</b><div class="bars">${ys.map(y=>`<div><span style="height:${(y.bal-y.paid)/mx*100}%;background:var(--lime)"></span><span style="height:${y.paid/mx*100}%;background:var(--blue)"></span></div>`).join('')}</div><div class="legend"><span><span class="dot" style="display:inline-block;background:var(--blue)"></span> Einzahlungen</span><span><span class="dot" style="display:inline-block;background:var(--lime)"></span> Zinsen</span></div></div>`:''}
 if(t==='kredit'){const n=Math.round(v.j*12),q=v.p/100/12;const rate=n?(q?v.b*q/(1-Math.pow(1+q,-n)):v.b/n):0;
  r=`<div class="result"><small>Monatliche Rate</small><div class="big">${eur(rate,2)}</div><div class="sub"><span>Zinskosten <b>${eur(rate*n-v.b)}</b></span><span>Gesamt <b>${eur(rate*n)}</b></span></div></div>`;
  r2=`<p class="note">Annuitätenkredit mit gleichbleibender Rate. Gebühren und Restschuldversicherung sind nicht enthalten.</p>`}
 if(t==='ziel'){const q=v.p/100/12;let b=v.s,m=0;while(b<v.z&&m<1200&&(v.r>0||q>0)){b=b*(1+q)+v.r;m++}
  const ok=b>=v.z;const d=new Date();d.setMonth(d.getMonth()+m);
  r=`<div class="result"><small>Ziel erreicht in</small><div class="big">${ok?(m>=12?Math.floor(m/12)+' J. '+(m%12)+' M.':m+' Monaten'):'nie'}</div><div class="sub">${ok?`<span>ungefähr <b>${d.toLocaleDateString('de-DE',{month:'long',year:'numeric'})}</b></span>`:'<span>Erhöhe die Sparrate</span>'}</div></div>`;
  r2=ok&&v.z>v.s?`<button class="btn lime full" id="toBoss">Als Mission anlegen</button>`:''}
 if(t==='netto'){const b=v.b,y=b*12,kv=Math.min(b,5812.5),rv=Math.min(b,8450);
  const RV=rv*.093,AV=rv*.013,KV=kv*(.073+v.zb/200),PV=kv*(.018+(v.kl?.006:0));
  const sk=v.sk||1,zve=Math.floor(Math.max(0,y-(sk===6?0:1230+36)-(sk===2?4260:0)-12*(RV+KV+PV)));
  const T=x=>{x=Math.floor(x);let t=0;if(x<=12348)t=0;else if(x<=17799){const yy=(x-12348)/1e4;t=(914.51*yy+1400)*yy}else if(x<=69878){const z=(x-17799)/1e4;t=(173.10*z+2397)*z+1034.87}else if(x<=277825)t=.42*x-11135.63;else t=.45*x-19470.38;return Math.floor(t)};
  const up56=x=>Math.max(2*(T(1.25*x)-T(.75*x)),.14*x),W1=14071,W2=34939,W3=222260;
  const st56=x=>{if(x>W2){let t=up56(W2);return t+(x>W3?(W3-W2)*.42+(x-W3)*.45:(x-W2)*.42)}const vg=up56(x);if(x>W1){const ho=up56(W1)+(x-W1)*.42;return Math.min(ho,vg)}return vg};
  let e=Math.floor(sk===3?2*T(zve/2):sk>=5?st56(zve):T(zve));
  const sf=sk===3?40700:20350,so=e>sf?Math.min(.055*e,.119*(e-sf)):0,ki=v.ki?.09*e:0;
  const LS=e/12,SO=so/12,KI=ki/12,net=b-LS-SO-KI-RV-AV-KV-PV;
  r=`<div class="result"><small>Netto pro Monat, geschätzt</small><div class="big">${eur(net)}</div><div class="sub"><span>Abzüge <b>${eur(b-net)}</b></span><span>Netto im Jahr <b>${eur(net*12)}</b></span></div></div>`;
  r2=`<div class="card">${[['Lohnsteuer',LS],['Solidaritätszuschlag',SO],['Kirchensteuer',KI],['Rentenversicherung',RV],['Arbeitslosenversicherung',AV],['Krankenversicherung',KV],['Pflegeversicherung',PV]].map(([n,x])=>`<div class="kv"><span>${n}</span><span class="num">${eur(x,2)}</span></div>`).join('')}</div><p class="note">Schätzung für Steuerklasse ${['I','II','III','IV','V','VI'][(v.sk||1)-1]}, gesetzlich versichert, ohne Kinderfreibeträge, Tarif 2026. Krankenversicherung: 7,3 % plus die Hälfte deines Zusatzbeitrags (${String(v.zb).replace('.',',')} %, du zahlst ${String(Math.round(v.zb/2*1000)/1000).replace('.',',')} %). Ersetzt keine Lohnabrechnung.</p>`}
 if(t==='immo'){const n=v.n??incAvg(),a=v.a??fixAvg(),free=n-a,byQ=n*v.q/100,rate=Math.max(0,Math.min(byQ,free)),zt=(v.z+v.t)/100;
  const K=zt>0?rate*12/zt:0,g=(BL.find(b=>b[0]===v.bl)||BL[9])[2],nk=g+2+(v.mk?3.57:0),P=(K+v.ek)/(1+nk/100);
  let bal=K,mo=0,restJ=null;const ys=[];while(bal>0.5&&mo<720&&rate>0){bal=bal*(1+v.z/1200)-rate;mo++;if(mo===Math.round(v.j*12))restJ=Math.max(0,bal);if(mo%12===0)ys.push(Math.max(0,bal))}
  if(bal>0.5&&rate>0)mo=Infinity;if(restJ===null)restJ=0;
  const mx=Math.max(1,K);
  r=`<div class="result"><small>Maximaler Kaufpreis</small><div class="big">${eur(P)}</div><div class="sub"><span>Kreditsumme <b>${eur(K)}</b></span><span>Rate <b>${eur(rate)}/Monat</b></span></div></div>`;
  const warn=[];if(free<byQ)warn.push(`Begrenzt durch deine Ausgaben: Nach ${eur(a)} bleiben nur ${eur(Math.max(0,free))} im Monat frei.`);
  if(v.ek<P*nk/100)warn.push(`Dein Eigenkapital deckt die Kaufnebenkosten (${eur(P*nk/100)}) nicht. Banken erwarten meist, dass mindestens die Nebenkosten aus eigenen Mitteln kommen.`);
  if(K<=0)warn.push('Mit diesen Werten ist keine Rate möglich.');
  r2=`${warn.map(w=>`<div class="warn">${w}</div>`).join('')}<div class="card">${[['Kreditsumme',eur(K)],['+ Eigenkapital',eur(v.ek)],['Gesamtbudget',eur(K+v.ek)],['Kaufpreis',eur(P)],['Grunderwerbsteuer ('+String(g).replace('.',',')+' %)',eur(P*g/100)],['Notar & Grundbuch (ca. 2 %)',eur(P*.02)],...(v.mk?[['Makler (3,57 %)',eur(P*.0357)]]:[]),['Monatliche Rate',eur(rate,2)+' · '+Math.round(n?rate/n*100:0)+' % vom Netto'],['Restschuld nach '+v.j+' Jahren',eur(restJ)],['Schuldenfrei nach',isFinite(mo)?'ca. '+Math.ceil(mo/12)+' Jahren':'mehr als 60 Jahren']].map(([k,x])=>`<div class="kv"><span>${k}</span><b class="num">${x}</b></div>`).join('')}</div>
  ${ys.length?`<div class="card tipbox"><b>Tilgungsverlauf: Restschuld pro Jahr</b><div class="rbars">${ys.map((y,i)=>`<span class="${i+1>v.j?'after':''}" style="height:${y/mx*100}%" data-tip="Nach ${i+1} ${i?'Jahren':'Jahr'}: ${eur(y)} Restschuld"></span>`).join('')}</div><div class="legend"><span>Jahr 1</span><span class="sp"></span><span>Jahr ${ys.length}</span></div><div class="tipline mute">Tipp auf einen Balken für den Wert. Hell: nach Ende der Zinsbindung, gleicher Zins angenommen.</div></div>`:''}
  <p class="note">Faustregel: Die Rate sollte höchstens 35 bis 40 % des Nettoeinkommens betragen. Grunderwerbsteuer nach Stand 2026. Keine Finanzierungszusage.</p>`}
 $('#res').innerHTML=r;$('#res2').innerHTML=r2;const tb=$('#toBoss');if(tb)tb.onclick=()=>{S.goals.push({id:'g'+Date.now(),name:'Sparziel '+eur(v.z),target:v.z-v.s,saved:0,rate:v.r,created:today(),ms:{},icon:'piggy',color:'#8a5cff'});save();go('ziele')}}
function usedCalc(){const fresh=!S.calc[today()];S.calc[today()]=true;S.calc['k_'+calcTab]=true;if(fresh)checkAch();save()}

/* ---------- Routing & Events ---------- */
let cur='start';
let prev='start';
function go(n){if(n!==cur&&cur!=='rang')prev=cur;if(n==='ziele'){aTab='ziele';n='auswertung'}if(n==='quests')n='rang';if(!V[n])n='start';if(location.hash!=='#'+n)history.replaceState(null,'','#'+n);cur=n;render();window.scrollTo(0,0)}
function render(){if(!READY)return;gamify();head();$('#view').innerHTML=V[cur]();document.querySelectorAll('nav [data-go]').forEach(b=>{if(b.dataset.go===cur)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(cur==='rechner')calc();if(cur==='vermoegen')drawNW();if(cur==='eintragen')mountTagBox()}
addEventListener('hashchange',()=>go(location.hash.slice(1)));
document.addEventListener('click',e=>{const el=e.target.closest('button');if(!el)return;const d=el.dataset;
 if(d.go){go(d.go==='rang'&&cur==='rang'&&el.classList.contains('me')?'start':d.go);return}
 if(d.kind){draft.kind=d.kind;draft.amt=$('#amt').value;draft.note=$('#note').value;draft.date=$('#date').value;render();return}
 if(d.cat){if(draft.kind==='in')draft.icat=d.cat;else draft.cat=d.cat;draft.amt=$('#amt').value;draft.note=$('#note').value;draft.date=$('#date').value;render();return}
 if(d.del){const i=S.tx.findIndex(t=>t.id===d.del);if(i<0)return;const [t]=S.tx.splice(i,1);save();render();toast('Ausgabe gelöscht',()=>{S.tx.splice(i,0,t);save();render()});return}
 if(d.depm){depSheet(d.depm);return}
 if(d.bren){const l=S.liabs.find(x=>x.id===d.bren);sheet(`<h2 style="margin-top:0">Boss umbenennen</h2><label for="bn">Name</label><input id="bn" value="${esc(bossOf(l))}" maxlength="30"><button class="btn full" id="bnok" style="margin-top:16px">Speichern</button>`,s=>{s.querySelector('#bnok').onclick=()=>{const n=s.querySelector('#bn').value.trim();const b=S.boss.debt[l.id]=S.boss.debt[l.id]||{hits:[]};b.name=n||null;save();s.remove();render()}});return}
 if(el.id==='mbGo'){const b=S.boss.month[today().slice(0,7)];const v=numIn($('#mbl').value);if(v<=0){$('#mbl').focus();return}b.limit=Math.round(v);b.st='fight';b.start=today();save();render();toast('Der Kampf beginnt!');return}
 if(el.id==='mbRe'){const ym=today().slice(0,7),b=S.boss.month[ym],x=pickMonthBoss(ym,[b.cat]);if(!x){toast('Keine andere Kategorie mit genug Ausgaben');return}S.boss.month[ym]={...x,st:'offer',rr:1};save();render();return}
 if(el.id==='mbNo'){S.boss.month[today().slice(0,7)].st='skip';save();render();toast('Monats-Boss abgelehnt. Nächsten Monat kommt ein neuer.');return}
 if(d.sboss){const k=d.sboss,b={st:'fight',start:today()};if(k==='impulse'){b.limit=Math.max(1,numIn($('#ipl').value)||BOSS.special.impulse.limit)}if(k==='hydra')b.cut=[];if(k==='dispo')b.asked={};S.boss.sp[k]=b;save();render();toast(BOSS.special[k].n+': Der Kampf beginnt!');return}
 if(d.cut!==undefined){regEndSheet('fix',d.cut,true);return}
 if(d.editm){goalSheet(d.editm);return}
 if(d.delgoal){const i=S.goals.findIndex(g=>g.id===d.delgoal);const [g]=S.goals.splice(i,1);save();render();toast('Mission entfernt',()=>{S.goals.splice(i,0,g);save();render()});return}
 if(d.tab){calcTab=d.tab;render();return}
 if(d.wr){CI.fire.w=+d.wr;save();render();return}
 if(el.id==='fireReset'){Object.assign(CI.fire,{x:null,s:null});save();render();toast('Ausgaben und Sparrate wieder aus deinen App-Daten');return}
 if(el.id==='fireCard'){calcTab='fire';go('rechner');return}
 if(d.sk){CI.netto.sk=+d.sk;usedCalc();render();return}
 if(d.rs){rSel=d.rs;render();return}
 if(d.at){aTab=d.at;render();return}
 if(d.badge){badgeSheet(d.badge);return}
 if(d.linkgoal){linkSheet(d.linkgoal);return}
 if(d.item){itemSheet(d.item);return}
 if(d.additem){addItemSheet(d.additem);return}
 if(d.delitem){const [k,id]=d.delitem.split(':'),arr=k==='inv'?S.assets:S.liabs,it=arr.find(x=>x.id===id);if(it)confirmDel(it.name,()=>{arr.splice(arr.indexOf(it),1);S.goals.forEach(g=>{if(g.link===id){g.saved=gSaved(g);g.link=null}});save();render()});return}
 if(d.dm){dMode=d.dm;render();return}
 if(d.tog){const o=CI[calcTab];o[d.tog]=o[d.tog]?0:1;el.setAttribute('aria-pressed',!!o[d.tog]);calc();usedCalc();return}
 if(el.id==='saveTx'){const a=numIn($('#amt').value);if(a<=0){$('#amt').focus();toast('Bitte einen Betrag eingeben');return}
  ding(draft.kind);addTx({id:'t'+Date.now(),amt:Math.round(a*100)/100,cat:draft.kind==='in'?draft.icat:draft.cat,kind:draft.kind,note:$('#note').value.trim().slice(0,60),date:$('#date').value||today(),ts:Date.now(),...(draft.tags&&draft.tags.length?{tags:draft.tags.slice()}:{})});
  draft={amt:'',cat:draft.cat,icat:draft.icat,kind:draft.kind,note:'',date:'',tags:[]};go('start');return}
 if(el.id==='scan'){draft.amt=$('#amt').value;draft.note=$('#note').value;draft.date=$('#date').value;$('#rfile').click();return}
 if(d.rc){showReceipt(d.rc);return}
 if(d.rmi||d.rmf){const arr=d.rmi?S.incs:S.fix,i=+(d.rmi||d.rmf),[x]=arr.splice(i,1);S.income=incomeSum();save();render();toast(x.name+' entfernt',()=>{arr.splice(i,0,x);S.income=incomeSum();save();render()});return}
 if(d.addreg){regSheet(d.addreg);return}
 if(el.id==='nospend'){if(markActive()){S.calc.noSpendEver=true;addXP(15,'Sparsamer Tag')}render();return}
 if(el.id==='demo'){demo();return}
 if(el.id==='newGoal'){goalSheet();return}
 if(el.id==='openSet'||el.id==='addFix'||d.set){settings();return}});
document.addEventListener('input',e=>{const t=e.target,id=t.dataset?.ci;
 if(id){CI[calcTab][id]=id==='bl'?t.value:(((calcTab==='immo'&&(id==='n'||id==='a'))||(calcTab==='fire'&&['x','s','a'].includes(id)))&&t.value.trim()==='')?null:numIn(t.value);
  if(id==='zb'){const z=$('#zbs');if(z)z.value=ZB.some(([x])=>+x===CI.netto.zb)?String(CI.netto.zb):''}calc();usedCalc()}
 if(t.id==='zbs'&&t.value){CI.netto.zb=numIn(t.value);$('#zb').value=t.value;calc();usedCalc()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-tip]');if(b){const l=b.closest('.tipbox')?.querySelector('.tipline');if(l)l.textContent=b.dataset.tip}});
document.addEventListener('mouseover',e=>{const b=e.target.closest('[data-tip]');if(b){const l=b.closest('.tipbox')?.querySelector('.tipline');if(l)l.textContent=b.dataset.tip}});
document.addEventListener('change',e=>{if(e.target.id==='rsel'){rSel=e.target.value;render();return}if(e.target.id==='rfile'&&e.target.files[0]){const f=e.target.files[0];e.target.value='';handleReceipt(f);return}if(e.target.id==='rf'||e.target.id==='rt'){rFrom=$('#rf').value;rTo=$('#rt').value;render()}});
function monthSheet(k,inn,out){const tx=S.tx.filter(t=>t.date.slice(0,7)===k&&t.kind!=='in'),per={};tx.forEach(t=>per[t.cat]=(per[t.cat]||0)+t.amt);
 const top=Object.entries(per).sort((a,b)=>b[1]-a[1]).slice(0,5),sal=inn-out;
 sheet(`<h2 style="margin-top:0">${MNL[+k.slice(5,7)-1]} ${k.slice(0,4)}</h2><div class="card"><div class="kv"><span>Einnahmen</span><b class="num" style="color:var(--ok)">${eur(inn,2)}</b></div><div class="kv"><span>Ausgaben</span><b class="num" style="color:var(--coral)">${eur(out,2)}</b></div>
 <div class="kv"><span>Saldo</span><b class="num">${sal<0?'−':''}${eur(Math.abs(sal),2)}</b></div>${inn>0?`<div class="kv"><span>Sparquote</span><span class="num">${Math.round(sal/inn*100)} %</span></div>`:''}</div>
 ${top.length?`<h2>Größte Ausgaben-Kategorien</h2><div class="card">${top.map(([c,v])=>{const cat=S.cats.find(x=>x.id===c)||{name:'Sonstiges',icon:'tag',color:'#5b6280'};return `<div class="kv" style="align-items:center"><span class="row" style="gap:8px">${ico(cat.icon,cat.color,28)}${esc(cat.name)}</span><span class="num">${eur(v,2)}</span></div>`}).join('')}</div>`:''}`)}
document.addEventListener('click',e=>{const m=e.target.closest('.gb .m[data-mk]');if(m)monthSheet(m.dataset.mk,+m.dataset.mi,+m.dataset.mo)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'){const m=e.target.closest&&e.target.closest('.gb .m[data-mk]');if(m)monthSheet(m.dataset.mk,+m.dataset.mi,+m.dataset.mo)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#layer .sheet')?.remove()});

function addTx(o){S.tx.push(o);const mb=S.boss.month[o.date.slice(0,7)];if(mb&&mb.st==='fight'&&o.kind!=='in'&&o.cat===mb.cat){const c=S.cats.find(c=>c.id===o.cat),left=mb.limit-catSpent(o.cat,o.date.slice(0,7));setTimeout(()=>toast(monthName(c)+' trifft dich: −'+eur(o.amt)+'. '+(left>=0?'Noch '+eur(left)+' – halte durch!':'Limit überschritten.')),1300)}const first=markActive();addXP(10+(first?Math.min(50,5*S.streak.count):0),first?'Streak '+S.streak.count+' Tag'+(S.streak.count>1?'e':''):'Eintrag')}

/* ---------- Belege ---------- */
const PDFJS='lib/pdfjs/';// pdf.js 3.11.174, lokal
const loadScript=src=>new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=src;sc.onload=ok;sc.onerror=no;document.head.append(sc)});
async function pdfBlob(file){if(!window.pdfjsLib)await loadScript(PDFJS+'pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';
 const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise,pg=await pdf.getPage(1),v0=pg.getViewport({scale:1}),vp=pg.getViewport({scale:Math.min(3,1600/v0.width)});
 const cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);
 await pg.render({canvasContext:cx,viewport:vp}).promise;return new Promise(r=>cv.toBlob(r,'image/jpeg',.9))}
async function shrink(blob,max,lim){const u=URL.createObjectURL(blob);try{const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});let q=.8,m=max;
 for(let k=0;k<7;k++){const sc=Math.min(1,m/Math.max(im.naturalWidth,im.naturalHeight)),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.naturalWidth*sc));cv.height=Math.max(1,Math.round(im.naturalHeight*sc));
  const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0,cv.width,cv.height);const d=cv.toDataURL('image/jpeg',q);
  if(!lim||d.length<lim||k===6)return{url:d,blob:await new Promise(r=>cv.toBlob(r,'image/jpeg',q))};q=Math.max(.4,q-.1);m*=.85}}finally{URL.revokeObjectURL(u)}}
async function putReceipt(id,u){const b=typeof u==='string'?dataToBlob(u):u;try{await store.putRc(id,b)}catch(e){toast('Beleg konnte nicht gespeichert werden, der Speicher ist voll')}}
async function getReceiptBlob(id){try{const b=await store.getRc(id);if(b)return b}catch(e){}
 if(SYNC.provider&&SYNC.provider.pullReceipt){try{const b=await SYNC.provider.pullReceipt(id);if(b){try{await store.putRc(id,b)}catch(e){}return b}}catch(e){}}return null}
async function getReceipt(id){const b=await getReceiptBlob(id);return b?blobToData(b):null}// Data-URL (Base64), z. B. für Backups
async function delReceipt(id){try{await store.delRc(id)}catch(e){}}
function showReceipt(id){const s=sheet(`<h2 style="margin-top:0">Beleg</h2><div id="rv" class="mute">Wird geladen…</div><button class="btn full" data-x style="margin-top:14px">Schließen</button>`,s=>s.querySelector('[data-x]').onclick=()=>s.remove());
 getReceiptBlob(id).then(b=>{const box=s.querySelector('#rv');if(b&&/^image\/(jpeg|png|webp)$/.test(b.type)){box.innerHTML='';const im=new Image(),u=URL.createObjectURL(b);im.className='rimg';im.style.maxHeight='70vh';im.alt='Beleg';im.onload=()=>setTimeout(()=>URL.revokeObjectURL(u),1000);im.src=u;box.append(im)}else box.textContent='Beleg nicht gefunden.'})}
/* ---------- Belegerkennung ----------
   readReceipt(file|blob) -> {betrag, datum, haendler, kategorie, art, text}
   Standard: Texterkennung auf dem Gerät mit Tesseract.js (Deutsch), lokal unter lib/tesseract, wird erst beim ersten Scan geladen.
   Später (Pro): RECEIPT.engine = {name, async read(blob, ctx) -> gleiches Ergebnis}; dann wird dieser Weg zuerst benutzt. */
const OCR={BASE:'lib/tesseract/',worker:null,loading:null,ready:false};
const RECEIPT={engine:null};
function ocrLoad(onProg){if(OCR.loading)return OCR.loading;
 OCR.loading=(async()=>{if(!window.Tesseract)await loadScript(OCR.BASE+'tesseract.min.js');
  const w=await Tesseract.createWorker('deu',1,{workerPath:OCR.BASE+'worker.min.js',corePath:OCR.BASE+'core/',langPath:OCR.BASE+'lang',gzip:true,workerBlobURL:false,
   logger:m=>{OCR.onProg&&OCR.onProg(m)}});OCR.worker=w;OCR.ready=true;try{localStorage.setItem('lvlfin_ocr','1')}catch(e){}return w})();
 OCR.loading.catch(()=>{OCR.loading=null});return OCR.loading}
const ocrStatus=m=>{const p=Math.round((m.progress||0)*100);if(/core/.test(m.status))return 'Texterkennung wird geladen… '+p+' %';if(/traineddata|language/.test(m.status))return 'Deutsche Sprachdaten werden geladen… '+p+' %';
 if(/recogniz/.test(m.status))return 'Text wird erkannt… '+p+' %';return 'Texterkennung wird vorbereitet…'};
/* Beträge: "12,34" "1.234,56" "12.34"; Datum: TT.MM.JJ(JJ) */
const RC_SUM=/(^|[^a-z])(summe|gesamt(betrag)?|zu zahlen|zu zahlender|endbetrag|total|rechnungsbetrag|betrag eur|zahlbetrag)/i,RC_PAY=/(^|[^a-z])(bar|ec[- ]?(karte|cash)?|girocard|kartenzahlung|visa|mastercard|maestro|kredit ?karte)([^a-z]|$)/i,
 RC_BAD=/mwst|ust|steuer|netto|rückgeld|ruckgeld|zurück|zuruck|gegeben|rabatt|pfand ?rück|trinkgeld|tip|punkte|ersparnis|gespart/i;
function rcAmounts(line){const out=[];const re=/(-?\d{1,3}(?:[.\s]\d{3})+|-?\d+)\s?[,.]\s?(\d{2})(?!\d)/g;let m;while((m=re.exec(line))){const v=parseFloat(m[1].replace(/[.\s]/g,'')+'.'+m[2]);if(isFinite(v)&&v>0&&v<100000)out.push(v)}return out}
function rcDate(text){const re=/(?:^|[^\d])(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4}|\d{2})(?!\d)/g;let m;const t=today(),min=mAdd(t.slice(0,7),-60)+'-01';
 while((m=re.exec(text))){let y=+m[3];if(y<100)y+=2000;const mo=+m[2],d=+m[1];if(mo<1||mo>12||d<1||d>31)continue;const k=y+'-'+p2(mo)+'-'+p2(d);if(k>=min&&k<=mAddDay(t))return k}return null}
const RC_SKIP=/beleg|bon|kasse|quittung|rechnung|filiale|markt ?nr|str\.|straße|strasse|tel|fax|www|http|@|uid|ust|steuer|datum|uhrzeit|^\W*$|^\d/i;
function rcMerchant(lines){const head=lines.slice(0,8).join(' ');
 for(const [re] of KW){const m=head.match(re);if(m&&m[0].length>2&&!/supermarkt|lebensmittel|tankstelle|restaurant|kino|imbiss|apotheke|arzt|praxis|café|cafe|coffee|sport|fitness|gas|strom|miete|baumarkt|bäcker|baecker/i.test(m[0]))return m[0].replace(/\b\w/g,c=>c.toUpperCase())}
 for(const l of lines.slice(0,6)){const c=l.replace(/[^A-Za-zÄÖÜäöüß&'.\- ]/g,' ').replace(/\s+/g,' ').trim();if(c.replace(/[^A-Za-zÄÖÜäöüß]/g,'').length>=3&&!RC_SKIP.test(c))return c.slice(0,40)}return null}
function rcParse(text){const lines=text.split(/\r?\n/).map(l=>l.replace(/\s+/g,' ').trim()).filter(Boolean);let betrag=null;
 const sums=[];lines.forEach((l,i)=>{if(RC_SUM.test(l)&&!RC_BAD.test(l)){let a=rcAmounts(l);if(!a.length&&lines[i+1])a=rcAmounts(lines[i+1]);if(a.length)sums.push(a[a.length-1])}});
 if(sums.length)betrag=Math.max(...sums);
 if(betrag===null){const pays=[];lines.forEach(l=>{if(RC_PAY.test(l)&&!RC_BAD.test(l)){const a=rcAmounts(l);if(a.length)pays.push(a[a.length-1])}});if(pays.length)betrag=Math.min(...pays)}
 if(betrag===null){const all=lines.filter(l=>!RC_BAD.test(l)).flatMap(rcAmounts).filter(v=>v<5000);if(all.length)betrag=Math.max(...all)}
 const haendler=rcMerchant(lines),low=text.toLowerCase(),art=/gutschrift|rückerstattung|ruckerstattung|erstattung|retoure|auszahlung/.test(low)?'einnahme':'ausgabe';
 const kategorie=impSuggest({payee:haendler||'',purpose:lines.slice(0,12).join(' '),kind:art==='einnahme'?'in':'out'});
 return{betrag,datum:rcDate(text),haendler,kategorie,art,text}}
async function readReceipt(file,onProg){if(RECEIPT.engine){try{const r=await RECEIPT.engine.read(file,{cats:S.cats,incCats:S.incCats,today:today()});if(r)return r}catch(e){}}
 OCR.onProg=onProg;const w=await ocrLoad();const {data}=await w.recognize(file);OCR.onProg=null;return rcParse(data&&data.text||'')}
/* Für die Einstellungen: alles für die Offline-Erkennung einmal laden (der Service Worker legt es dauerhaft ab) */
async function ocrPrefetch(onProg){OCR.onProg=onProg;await ocrLoad();OCR.onProg=null;return true}
const ocrCached=()=>{try{return localStorage.getItem('lvlfin_ocr')==='1'}catch(e){return false}};

async function handleReceipt(file){let kind=draft.kind,res=null,ctl=null,merch='';
 const s=sheet(`<h2 style="margin-top:0">Beleg prüfen</h2><div id="rimgbox" class="mute">Bild wird vorbereitet…</div><p id="rst" class="mute" style="margin:10px 0" role="status"></p>
 <div class="seg"><button class="chip" data-rk="out">Ausgabe</button><button class="chip" data-rk="in">Einnahme</button></div>
 <label for="ramt">Betrag (€)</label><input id="ramt" inputmode="decimal" autocomplete="off">
 <div class="grid2"><div><label for="rdate">Datum</label><input id="rdate" type="date" value="${today()}"></div><div><label for="rcat">Kategorie</label><select id="rcat"></select></div></div>
 <label for="rnote">Händler / Absender</label><input id="rnote" autocomplete="off">
 <label>Tags <span class="mute">(optional)</span></label><div id="rtags"></div>
 <button class="btn full" id="rsave" style="margin-top:16px" disabled>Buchen · +3 XP</button><button class="btn alt full" data-x style="margin-top:8px">Abbrechen</button>`);
 const q=x=>s.querySelector(x);
 const setKind=k=>{kind=k;s.querySelectorAll('[data-rk]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rk===k));const cs=k==='in'?S.incCats:S.cats,cur=q('#rcat').value;
  q('#rcat').innerHTML=cs.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');q('#rcat').value=cs.some(c=>c.id===cur)?cur:(k==='in'?draft.icat:draft.cat)};
 setKind(kind);const rtg=[],rti=tagInput(q('#rtags'),rtg,{suggest:()=>tagSuggest(q('#rnote').value||merch)});q('#rnote').addEventListener('change',()=>rti.refresh());
 s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.rk)setKind(b.dataset.rk);if(b.dataset.x!==undefined){ctl&&ctl.abort();s.remove()}});
 q('#rsave').onclick=()=>{const a=numIn(q('#ramt').value);if(a<=0){q('#ramt').focus();toast('Bitte einen Betrag eingeben');return}
  ctl&&ctl.abort();ding(kind);const id='t'+Date.now();addTx({id,amt:Math.round(a*100)/100,cat:q('#rcat').value,kind,note:q('#rnote').value.trim().slice(0,60),date:q('#rdate').value||today(),ts:Date.now(),rc:1,merch:(q('#rnote').value.trim()||merch).slice(0,60)||undefined,...(rtg.length?{tags:rtg.slice()}:{})});
  putReceipt(id,res.url);s.remove();go('start')};
 try{let src=file;if(file.type==='application/pdf'||/\.pdf$/i.test(file.name)){q('#rst').textContent='PDF wird geöffnet…';src=await pdfBlob(file)}
  res=await shrink(src,1100,230000);const ocr=await shrink(src,2000,0);
  const im=new Image();im.className='rimg';im.alt='Beleg';im.src=res.url;q('#rimgbox').innerHTML='';q('#rimgbox').append(im);q('#rsave').disabled=false;
  q('#rst').textContent=OCR.ready?'Text wird erkannt…':'Texterkennung wird vorbereitet…';
  const j=await readReceipt(ocr.blob,m=>{if(s.isConnected)q('#rst').textContent=ocrStatus(m)});
  if(!s.isConnected)return;const found=!!(j&&(j.betrag||j.datum||j.haendler));
  if(j&&found){setKind(j.art==='einnahme'?'in':'out');const cs=kind==='in'?S.incCats:S.cats;if(cs.some(c=>c.id===j.kategorie))q('#rcat').value=j.kategorie;
   const a=Number(j.betrag);if(!q('#ramt').value&&isFinite(a)&&a>0)q('#ramt').value=String(Math.round(a*100)/100).replace('.',',');
   if(typeof j.datum==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(j.datum))q('#rdate').value=j.datum;
   if(j.haendler)merch=String(j.haendler).trim().slice(0,60);if(!q('#rnote').value&&j.haendler)q('#rnote').value=String(j.haendler).slice(0,60)}
  rti.refresh();q('#rst').textContent=found?'Erkannt. Bitte prüfen und bei Bedarf korrigieren.':'Auf dem Beleg wurde nichts Brauchbares erkannt. Trag die Angaben bitte selbst ein.'}
 catch(e){if(!s.isConnected||e?.code==='cancelled')return;
  q('#rst').textContent=!res?'Die Datei konnte nicht geöffnet werden. Bitte wähle ein Foto (JPG, PNG) oder ein PDF.':!OCR.ready&&!navigator.onLine?'Die Texterkennung muss einmal mit Internet geladen werden. Trag die Angaben bitte selbst ein.':'Der Beleg konnte nicht automatisch gelesen werden. Trag die Angaben bitte selbst ein.'}}

function regSheet(k){regEditSheet(k)}
function goalSheet(id){const old=id&&S.goals.find(g=>g.id===id),g=old?{...old}:{icon:'piggy',color:'#8a5cff'};
 sheet(`<h2 style="margin-top:0">${old?'Mission bearbeiten':'Neue Mission'}</h2><label for="gn">Name</label><input id="gn" placeholder="z. B. Notgroschen" value="${esc(g.name||'')}">
 <div class="grid2"><div><label for="gt">Zielbetrag (€)</label><input id="gt" inputmode="decimal" placeholder="3000" value="${g.target||''}"></div><div><label for="gd">Zieldatum (optional)</label><input id="gd" type="date" value="${g.due||''}"></div></div>
 <label for="gw">Meine Belohnung (optional)</label><input id="gw" placeholder="Wenn ich das schaffe, gönne ich mir …" value="${esc(g.reward||'')}" maxlength="60">
 <label for="gl">Mit Vermögenswert koppeln (optional)</label><select id="gl"><option value="">Nicht gekoppelt (selbst einzahlen)</option>${S.assets.map(a=>`<option value="${esc(a.id)}" ${g.link===a.id?'selected':''}>${esc(a.name)}${last(a)?' · '+eur(val(a)):''}</option>`).join('')}</select>
 <h2>Icon</h2><div class="ipick">${pickIcons().map(x=>`<button data-ic="${x}" aria-pressed="${g.icon===x}" aria-label="${x}"><svg viewBox="0 0 24 24">${ICONS[x]}</svg></button>`).join('')}</div>
 <h2>Farbe</h2><div class="sw">${SWATCH.map(x=>`<button data-col="${x}" aria-pressed="${g.color===x}" style="background:${x}" aria-label="Farbe ${x}"></button>`).join('')}</div>
 <button class="btn full" id="gok" style="margin-top:16px">${old?'Speichern':'Mission starten'}</button>`,s=>{if(!old)s.querySelector('#gn').focus();
 s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.ic){g.icon=b.dataset.ic;s.querySelectorAll('[data-ic]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  if(b.dataset.col){g.color=b.dataset.col;s.querySelectorAll('[data-col]').forEach(x=>x.setAttribute('aria-pressed',x===b))}});
 s.querySelector('#gok').onclick=()=>{const n=s.querySelector('#gn').value.trim(),t=numIn(s.querySelector('#gt').value);if(!n||t<=0){toast('Name und Zielbetrag fehlen');return}
  const v={name:n.slice(0,40),target:t,due:s.querySelector('#gd').value||'',reward:s.querySelector('#gw').value.trim().slice(0,60),link:s.querySelector('#gl').value||null,icon:g.icon,color:g.color};
  if(old){if(old.link&&!v.link)old.saved=gSaved(old);Object.assign(old,v)}else S.goals.push({id:'g'+Date.now(),saved:0,rate:0,created:today(),ms:{},...v});save();s.remove();render()}})}
function depSheet(id){const g=S.goals.find(x=>x.id===id);if(!g)return;const nx=mNext(g);
 sheet(`<h2 style="margin-top:0">In „${esc(g.name)}“ einzahlen</h2><p class="mute" style="margin-top:0">${eur(gSaved(g))} von ${eur(g.target)} · ${nx.m<100?'nächster Meilenstein '+nx.m+' % in '+eur(Math.ceil(nx.left)):'noch '+eur(Math.ceil(nx.left))+' bis zur Truhe'}</p>
 <label for="da">Betrag (€)</label><input id="da" inputmode="decimal" placeholder="50"><div class="chips" style="margin-top:10px">${[10,25,50,100].map(x=>`<button class="chip" data-q="${x}">${x} €</button>`).join('')}${nx.left>0?`<button class="chip" data-q="${Math.ceil(nx.left)}">${eur(Math.ceil(nx.left))}</button>`:''}</div>
 <button class="btn full" id="dok" style="margin-top:16px">Einzahlen</button>`,s=>{const i=s.querySelector('#da');i.focus();s.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{i.value=b.dataset.q});
 s.querySelector('#dok').onclick=()=>{const a=numIn(i.value);if(a<=0){i.focus();return}g.saved=Math.round((g.saved+a)*100)/100;S.deps.push({goal:g.id,amt:a,date:today()});if(S.deps.length>2000)S.deps=S.deps.slice(-2000);
  ding('in');save();s.remove();render();toast(eur(a)+' in „'+g.name+'“ eingezahlt')}})}
function settings(){const ix=()=>regListHtml('inc',1)||'<p class="mute" style="margin:6px 0 0">Noch keine.</p>',fx=()=>regListHtml('fix',1)||'<p class="mute" style="margin:6px 0 0">Noch keine.</p>';
 sheet(`<h2 style="margin-top:0">Einstellungen</h2>
 <h2>Darstellung</h2><div class="chips">${[['light','Hell'],['dark','Dunkel'],['system','System']].map(([k,n])=>`<button class="chip" data-th="${k}" aria-pressed="${S.prefs.theme===k}">${n}</button>`).join('')}</div>
 <h2>Ton &amp; Animation</h2><div class="chips"><button class="chip" id="snd" aria-pressed="${!!S.prefs.sound}">Kassenton</button><button class="chip" id="calm" aria-pressed="${!S.prefs.anim}">Animationen reduzieren</button></div>
 <h2>Hinweise</h2><div class="chips"><button class="chip" data-hn="near" aria-pressed="${!!S.prefs.hint.near}">„Fast geschafft“</button><button class="chip" data-hn="mstart" aria-pressed="${!!S.prefs.hint.mstart}">Monats-Boss gestartet</button><button class="chip" data-hn="mend" aria-pressed="${!!S.prefs.hint.mend}">Monats-Boss läuft aus</button></div>
 <h2>Sammlung</h2><p class="mute" style="margin:0 0 8px">${Object.keys(S.coll.items).length} von ${LOOT.length} Extras aus Schatztruhen. Tipp auf ein Extra, um es zu aktivieren.</p>
 ${Object.entries(LTYPE).map(([t,n])=>`<div class="mute" style="font-size:14px;margin:10px 0 6px;font-weight:700">${n}</div><div class="coll">${LOOT.filter(x=>x.type===t).map(x=>{const own=lootOwned(x.id),on=t!=='icon'&&S.coll.act[t]===(t==='sound'?x.v:x.id);
  return `<button data-lt="${x.id}" ${own?'':'disabled'} aria-pressed="${on}">${own?`<span class="row" style="gap:8px"><span style="width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:${RARITY[x.r][1]};flex:none">${lootIcon(x).replace(/26/g,'20')}</span><span><span class="rar" style="color:${RARITY[x.r][1]};display:block">${RARITY[x.r][0]}</span><span style="font-size:14px">${esc(x.n.replace(/^(Farbthema|Icon|Sound|Rahmen) /,''))}</span></span></span>`:`<span class="rar" style="color:${RARITY[x.r][1]}">${RARITY[x.r][0]}</span><span class="mute" style="display:block;font-size:14px">??? · noch verschlossen</span>`}</button>`}).join('')}</div>`).join('')}
 <h2>Regelmäßige Einnahmen</h2><p class="mute" style="margin:0">Netto, z. B. Gehalt, Kindergeld, Nebenjob. Tipp auf einen Eintrag, um Betrag (ab einem Monat), Intervall oder Laufzeit zu ändern.</p><div id="ix">${ix()}</div><button class="btn sm alt" data-regadd="inc" style="margin-top:10px">Einnahme hinzufügen</button>
 <h2>Budgets</h2><p class="mute" style="margin:0">Tipp aufs Symbol, um Icon und Farbe zu ändern.</p>${S.cats.map(c=>`<div class="row" style="margin-top:8px"><button class="ibtn" data-pick="out:${c.id}" aria-label="Icon und Farbe für ${esc(c.name)}">${ico(c.icon,c.color,44)}</button><input value="${esc(c.name)}" data-cn="${c.id}" aria-label="Kategorie"><input style="max-width:110px" inputmode="decimal" value="${c.budget}" data-cb="${c.id}" aria-label="Budget"><button class="mini" data-cdel="out:${c.id}" aria-label="${esc(c.name)} löschen">−</button></div>`).join('')}
 <button class="btn sm alt" id="addCat" style="margin-top:10px">Kategorie hinzufügen</button>
 <h2>Fixkosten &amp; Abos</h2><div id="fx">${fx()}</div><button class="btn sm alt" data-regadd="fix" style="margin-top:10px">Fixkosten hinzufügen</button>
 <h2>Kategorien für Einnahmen</h2><p class="mute" style="margin:0">Für einmalige Einnahmen, die du über das Plus einträgst.</p>${S.incCats.map(c=>`<div class="row" style="margin-top:8px"><button class="ibtn" data-pick="in:${c.id}" aria-label="Icon und Farbe für ${esc(c.name)}">${ico(c.icon,c.color,44)}</button><input value="${esc(c.name)}" data-icn="${c.id}" aria-label="Kategorie"><button class="mini" data-cdel="in:${c.id}" aria-label="${esc(c.name)} löschen">−</button></div>`).join('')}
 <button class="btn sm alt" id="addIC" style="margin-top:10px">Kategorie hinzufügen</button>
 <button class="btn full" id="setOk" style="margin-top:20px">Fertig</button>
 ${tagSettingsHtml()}
 ${ioSettingsHtml()}
 ${ocrSettingsHtml()}
 ${bkSettingsHtml()}
 ${lockSettingsHtml()}
 <h2>Speicher</h2><div class="card" id="stinfo"><p class="mute" style="margin:0">Wird berechnet…</p></div>
 <h2>Daten</h2><p class="mute">Deine Daten bleiben auf diesem Gerät. Sichere sie regelmäßig mit einem Backup.</p><button class="btn sm alt" id="reset">Alles zurücksetzen</button>
 ${aboutHtml()}`,s=>{
 const sync=()=>{
  s.querySelectorAll('[data-icn]').forEach(i=>{const c=S.incCats.find(c=>c.id===i.dataset.icn);c.name=i.value.trim().slice(0,24)||c.name});s.querySelectorAll('[data-cn]').forEach(i=>{const c=S.cats.find(c=>c.id===i.dataset.cn);c.name=i.value.trim().slice(0,24)||c.name});
  s.querySelectorAll('[data-cb]').forEach(i=>S.cats.find(c=>c.id===i.dataset.cb).budget=numIn(i.value))};fillSnaps(s);lockBioRow(s);fillStore(s);
 s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.th){S.prefs.theme=b.dataset.th;applyTheme();s.querySelectorAll('[data-th]').forEach(x=>x.setAttribute('aria-pressed',x===b));save()}
  if(b.dataset.hn){const k=b.dataset.hn;S.prefs.hint[k]=!S.prefs.hint[k];b.setAttribute('aria-pressed',S.prefs.hint[k]);save()}
  if(b.dataset.lt){const x=LOOT.find(y=>y.id===b.dataset.lt);if(x.type==='icon'){toast('Das Icon steht jetzt bei der Icon-Auswahl bereit');return}
   const k=x.type,v=k==='sound'?x.v:x.id;S.coll.act[k]=S.coll.act[k]===v?null:v;s.querySelectorAll('[data-lt]').forEach(y=>{const z=LOOT.find(q=>q.id===y.dataset.lt);if(z.type===k)y.setAttribute('aria-pressed',S.coll.act[k]===(k==='sound'?z.v:z.id))});
   applyTheme();head();save();if(k==='sound'&&S.coll.act.sound)ding('out');return}
  if(b.id==='calm'){S.prefs.anim=!S.prefs.anim;b.setAttribute('aria-pressed',!S.prefs.anim);applyTheme();save()}
  if(b.id==='snd'){S.prefs.sound=!S.prefs.sound;b.setAttribute('aria-pressed',S.prefs.sound);save();if(S.prefs.sound)ding('out')}
  if(b.dataset.pick){sync();const [k,id]=b.dataset.pick.split(':');s.remove();picker((k==='in'?S.incCats:S.cats).find(c=>c.id===id),()=>{save();settings()});return}
  if(b.dataset.cdel){sync();save();const [k,id]=b.dataset.cdel.split(':');s.remove();catDelSheet(k,id,settings);return}
  if(b.id==='addIC'){sync();const n=S.incCats.length;S.incCats.push({id:'i'+Date.now(),name:'Neue Kategorie',color:COLORS[n%COLORS.length],icon:'tag'});s.remove();settings()}
  if(b.id==='addCat'){sync();const n=S.cats.length;S.cats.push({id:'c'+Date.now(),name:'Neue Kategorie',budget:50,color:COLORS[n%COLORS.length],icon:'tag'});s.remove();settings()}
  if(b.dataset.rege||b.dataset.regx||b.dataset.regadd){sync();save();return}
  if(b.dataset.bk||b.dataset.snap||b.dataset.io||b.dataset.tged||b.dataset.tgnewset){sync();save();return}
  if(b.id==='setOk'){sync();checkAch();save();s.remove();render()}
  if(b.id==='reset'){if(b.dataset.sure){S=fresh();store.clearRc().catch(()=>{});loadCI();applyTheme();save();s.remove();render()}else{b.dataset.sure=1;b.textContent='Wirklich alles löschen?';b.style.color='var(--coral)'}}})})}
/* ---------- Kategorie löschen ----------
   Buchungen der Kategorie werden in eine Zielkategorie verschoben. Mitgezogen werden: Monats-Bosse (S.boss.month[*].cat),
   Import-Regeln (S.impRules), Entwurf (draft.cat/icat). Mindestens eine Kategorie pro Typ bleibt bestehen. */
function catDelSheet(kind,id,back){const inc=kind==='in',cs=inc?S.incCats:S.cats,c=cs.find(x=>x.id===id);if(!c)return;
 if(cs.length<=1){toast('Mindestens eine Kategorie muss bleiben');back&&back();return}
 const txs=S.tx.filter(t=>t.cat===id&&(t.kind==='in')===inc),others=cs.filter(x=>x.id!==id),def=(others.find(x=>/sonstig/i.test(x.name))||others[others.length-1]).id;
 const s=sheet(`<h2 style="margin-top:0">Kategorie löschen?</h2><div class="row" style="margin-bottom:8px">${ico(c.icon,c.color,40)}<b class="sp">${esc(c.name)}</b></div>
 ${txs.length?`<label for="cdto">${txs.length} ${txs.length===1?'Buchung':'Buchungen'} in welche Kategorie verschieben?</label><select id="cdto">${others.map(x=>`<option value="${esc(x.id)}" ${x.id===def?'selected':''}>${esc(x.name)}</option>`).join('')}</select>
 <p class="note">Budgets, Auswertung, Bericht und Monats-Bosse rechnen danach mit der neuen Kategorie.</p>`:`<p class="mute">Diese Kategorie hat keine Buchungen.${inc?'':' Ihr Budget von '+eur(c.budget)+' entfällt.'}</p>`}
 <div class="grid2" style="margin-top:16px"><button class="btn alt" data-x>Abbrechen</button><button class="btn" data-ok style="background:var(--coral)">${txs.length?'Verschieben &amp; löschen':'Löschen'}</button></div>`,s=>{
  const close=()=>{s.remove();back&&back()};s.querySelector('[data-x]').onclick=close;s.querySelector('.shx').onclick=e=>{e.stopPropagation();close()};s.onclick=e=>{if(e.target===s)close()};
  s.querySelector('[data-ok]').onclick=()=>{const to=txs.length?s.querySelector('#cdto').value:def;if(!others.some(x=>x.id===to))return;
   const undo={i:cs.indexOf(c),c,tx:txs.map(t=>t.id),boss:[],rules:[],draft:{cat:draft.cat,icat:draft.icat}};
   txs.forEach(t=>t.cat=to);
   if(!inc)Object.entries(S.boss.month).forEach(([m,b])=>{if(b&&b.cat===id){undo.boss.push(m);b.cat=to}});
   Object.entries(S.impRules).forEach(([k,r])=>{if(r&&r.cat===id&&(r.kind==='in')===inc){undo.rules.push(k);r.cat=to}});
   if(inc&&draft.icat===id)draft.icat=to;if(!inc&&draft.cat===id)draft.cat=to;
   cs.splice(undo.i,1);save();s.remove();render();back&&back();
   toast('„'+c.name+'“ gelöscht',()=>{if(cs.some(x=>x.id===id))return;cs.splice(Math.min(undo.i,cs.length),0,undo.c);
    S.tx.forEach(t=>{if(undo.tx.includes(t.id))t.cat=id});undo.boss.forEach(m=>{if(S.boss.month[m])S.boss.month[m].cat=id});undo.rules.forEach(k=>{if(S.impRules[k])S.impRules[k].cat=id});
    draft.cat=undo.draft.cat;draft.icat=undo.draft.icat;save();render();if(document.querySelector('#layer .sheet #setOk')){document.querySelector('#layer .sheet').remove();settings()}})}})}
async function fillStore(s){const el=s.querySelector('#stinfo');if(!el)return;const o=await store.info();let n=0;try{n=await store.rcCount()}catch(e){}
 const st=new Blob([JSON.stringify(S)]).size;
 el.innerHTML=`<div class="kv"><span>Speicherort</span><b>${o.mode==='idb'?'Datenbank auf diesem Gerät':'Browser-Speicher (eingeschränkt)'}</b></div><div class="kv"><span>App-Daten</span><b>${fmtSize(st)}</b></div><div class="kv"><span>Belegfotos</span><b>${n}</b></div>
 ${o.usage!==null?`<div class="kv"><span>Belegt insgesamt</span><b>${fmtSize(o.usage)}${o.quota?' von '+fmtSize(o.quota):''}</b></div>`:''}<div class="kv"><span>Vor automatischem Löschen geschützt</span><b>${o.persisted?'Ja':'Nein'}</b></div>
 ${o.mode!=='idb'?'<div class="warn" style="margin:10px 0 0">Dieser Browser erlaubt keine Datenbank (z. B. privates Fenster). Der Speicher fasst nur ca. 5 MB, Belegfotos füllen ihn schnell.</div>':''}
 ${o.persisted?'':'<p class="note">Der Browser darf die Daten bei Speichermangel löschen. Installierte Apps werden meist geschützt. Sichere deine Daten regelmäßig mit einem Backup.</p>'}`}
/* ---------- Backup & Wiederherstellung ----------
   Dateiformat (BK.FORMAT): {app,kind:'backup',format,created,enc?, data:{state,receipts}} bzw. verschlüsselt {…,enc:{…},payload}
   Neue Formate: BK.FORMAT erhöhen und in bkUpgrade() einen Schritt ergänzen, damit alte Dateien lesbar bleiben. */
const BK={APP:'LevelUpFinanzen',FORMAT:1,KEEP:3,ITER:310000,EVERY:[7,14,30,0]};
/* Speicherziele: Standard = System-Teilen bzw. Download. Eine native App-Hülle (iCloud, Google Drive …) kann sich hier eintragen:
   window.FinanzappNative={saveFile:async(name,blob)=>true} – wird dann zuerst benutzt.
   Für automatische Cloud-Backups: bkProviders.push({name,upload:async(name,blob)=>{}}) – wird nach jeder Auto-Sicherung aufgerufen. */
const bkProviders=[];
async function saveFile(name,blob){
 const nat=window.FinanzappNative;if(nat&&typeof nat.saveFile==='function'){if(await nat.saveFile(name,blob))return 'native'}
 const f=new File([blob],name,{type:blob.type});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return 'share'}}
 catch(e){if(e&&e.name==='AbortError')return null}
 const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);return 'download'}
const bkName=()=>'Finanzapp-Backup-'+today()+'.json';
const fmtD2=d=>new Date((d.length===10?d+'T12:00':d)).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'});
const fmtSize=n=>n<1e6?Math.max(1,Math.round(n/1024))+' KB':n<1e9?(n/1048576).toFixed(1).replace('.',',')+' MB':(n/1073741824).toFixed(1).replace('.',',')+' GB';
const daysSince=d=>Math.floor((new Date(today()+'T12:00')-new Date(d.slice(0,10)+'T12:00'))/864e5);

/* Base64 für große Binärdaten (stückweise, sonst Stack-Überlauf) */
const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=32768)s+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));return btoa(s)};
const unb64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function bkKey(pw,salt,iter){const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function bkEncrypt(obj,pw){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),key=await bkKey(pw,salt,BK.ITER);
 const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(obj))));
 return{alg:'AES-GCM',kdf:'PBKDF2-SHA256',iter:BK.ITER,salt:b64(salt),iv:b64(iv),payload:b64(ct)}}
async function bkDecrypt(e,pw){const key=await bkKey(pw,unb64(e.salt),e.iter||BK.ITER);
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(e.iv)},key,unb64(e.payload));return JSON.parse(new TextDecoder().decode(pt))}

/* Belege einsammeln (lokal oder aus der Cloud-Ablage) */
async function bkReceipts(){const out={};for(const t of S.tx.filter(hasImg)){try{const u=await getReceipt(t.id);if(u)out[t.id]=u}catch(e){}}return out}
function bkSummary(st,rc){return{tx:(st.tx||[]).length,goals:(st.goals||[]).length,assets:(st.assets||[]).filter(a=>a.hist&&a.hist.length).length,liabs:(st.liabs||[]).filter(a=>a.hist&&a.hist.length).length,
 badges:Object.keys(st.badges||{}).length,tags:(st.tags||[]).length,receipts:rc?Object.keys(rc).length:0,
 from:(st.tx||[]).map(t=>t.date).sort()[0]||null,to:(st.tx||[]).map(t=>t.date).sort().pop()||null}}
async function bkBuild(withRc,pw){const st=JSON.parse(JSON.stringify(S)),rc=withRc?await bkReceipts():{};
 const head={app:BK.APP,kind:'backup',format:BK.FORMAT,created:new Date().toISOString()};
 if(pw)return{...head,enc:await bkEncrypt({state:st,receipts:rc,summary:bkSummary(st,rc)},pw)};
 return{...head,summary:bkSummary(st,rc),data:{state:st,receipts:rc}}}
function bkMark(){const t=today();S.bk.last=t;if(!S.bk.months.includes(t.slice(0,7)))S.bk.months.push(t.slice(0,7));S.bk.snooze=null;save()}

/* Backup-Datei lesen: unterstützt alle bisherigen Formate und reine App-Stände */
function bkUpgrade(o){if(o&&o.app===BK.APP&&o.kind==='backup'){if((o.format||1)>BK.FORMAT)throw new Error('neuer');return o}
 if(o&&Array.isArray(o.tx)&&Array.isArray(o.cats))return{app:BK.APP,kind:'backup',format:BK.FORMAT,created:o.updated?new Date(o.updated).toISOString():null,summary:bkSummary(o),data:{state:o,receipts:{}}};
 throw new Error('fremd')}

/* Zusammenführen: Vorhandenes bleibt, aus dem Backup kommt nur dazu, was fehlt */
function bkMerge(cur,bak){const o=cur,byId=(k)=>{if(!Array.isArray(bak[k]))return;o[k]=o[k]||[];const ids=new Set(o[k].map(x=>x.id));bak[k].forEach(x=>{if(x&&x.id&&!ids.has(x.id))o[k].push(x)})};
 ['tx','goals','cats','incCats','tags','imports','plans'].forEach(byId);
 ['assets','liabs'].forEach(k=>{if(!Array.isArray(bak[k]))return;bak[k].forEach(x=>{const m=o[k].find(y=>y.id===x.id);if(!m){o[k].push(x);return}
  const ds=new Set(m.hist.map(h=>h.d));(x.hist||[]).forEach(h=>{if(!ds.has(h.d))m.hist.push(h)});m.hist.sort((a,b)=>a.d.localeCompare(b.d))})});
 ['incs','fix'].forEach(k=>{if(!Array.isArray(bak[k]))return;bak[k].forEach(x=>{if(o[k].some(y=>(y.id===x.id&&y.name===x.name)||(y.name===x.name&&y.amt===x.amt)))return;const n=JSON.parse(JSON.stringify(x));if(o[k].some(y=>y.id===n.id))n.id='r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);o[k].push(n)})});
 o.days=[...new Set([...(o.days||[]),...(bak.days||[])])].sort();
 if(bak.streak)o.streak.best=Math.max(o.streak.best||0,bak.streak.best||0);
 Object.entries(bak.badges||{}).forEach(([id,d])=>{if(!o.badges[id]||d<o.badges[id])o.badges[id]=d});
 o.calc=Object.assign({},bak.calc||{},o.calc);
 if(bak.coll)o.coll.items=Object.assign({},bak.coll.items||{},o.coll.items);
 if(bak.boss)['debt','month','sp'].forEach(k=>o.boss[k]=Object.assign({},bak.boss[k]||{},o.boss[k]));
 Object.keys(bak).forEach(k=>{if(o[k]===undefined)o[k]=bak[k]});return o}

/* ---------- Automatische lokale Sicherungen (IndexedDB, die letzten BK.KEEP Stände) ---------- */
let idbP=null;
function idb(){if(!idbP)idbP=new Promise((ok,no)=>{try{const r=indexedDB.open('lvlfin_bak',1);r.onupgradeneeded=()=>r.result.createObjectStore('snaps',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}});return idbP}
async function idbAll(){const db=await idb();return new Promise((ok,no)=>{const q=db.transaction('snaps').objectStore('snaps').getAll();q.onsuccess=()=>ok(q.result.sort((a,b)=>b.id-a.id));q.onerror=()=>no(q.error)})}
async function idbPut(x){const db=await idb();return new Promise((ok,no)=>{const t=db.transaction('snaps','readwrite');t.objectStore('snaps').put(x);t.oncomplete=ok;t.onerror=()=>no(t.error)})}
async function idbDel(id){const db=await idb();return new Promise((ok,no)=>{const t=db.transaction('snaps','readwrite');t.objectStore('snaps').delete(id);t.oncomplete=ok;t.onerror=()=>no(t.error)})}
async function snapshot(why){try{const st=JSON.parse(JSON.stringify(S)),id=Date.now();await idbPut({id,why,state:st,summary:bkSummary(st)});
 const all=await idbAll();for(const x of all.slice(BK.KEEP))await idbDel(x.id);
 for(const p of bkProviders){try{await p.upload(bkName(),new Blob([JSON.stringify({app:BK.APP,kind:'backup',format:BK.FORMAT,created:new Date(id).toISOString(),summary:bkSummary(st),data:{state:st,receipts:{}}})],{type:'application/json'}))}catch(e){}}
 return true}catch(e){return false}}
async function dailySnapshot(){try{const all=await idbAll(),last=all[0];if(!S.tx.length&&!S.goals.length)return;if(last&&dkey(new Date(last.id))===today())return;await snapshot('auto')}catch(e){}}

/* ---------- Oberfläche ---------- */
function bkDue(){const ev=S.bk.every;if(!ev)return null;if(S.bk.snooze&&S.bk.snooze>today())return null;
 if(S.bk.last){const n=daysSince(S.bk.last);return n>=ev?n:null}
 const first=[...S.days].sort()[0]||S.tx.map(t=>t.date).sort()[0];return first&&daysSince(first)>=Math.min(ev,7)?-1:null}
function bkCard(){const n=bkDue();if(n===null)return '';
 return `<div class="card row" style="gap:12px;margin-bottom:12px">${ico('shield','#0fb58f',40)}<div class="sp"><b>${n<0?'Noch kein Backup':'Letztes Backup vor '+n+' Tagen'}</b><div class="mute">${n<0?'Sichere deine Daten einmal als Datei.':'Jetzt sichern?'}</div></div>
 <div style="display:flex;flex-direction:column;gap:6px"><button class="btn sm" data-bk="new">Sichern</button><button class="btn sm alt" data-bk="later">Später</button></div></div>`}
function bkSettingsHtml(){return `<h2>Backup &amp; Wiederherstellung</h2><div class="card">
 <div class="kv"><span>Letztes Backup</span><b>${S.bk.last?fmtD2(S.bk.last):'noch keins'}</b></div>
 <div class="row" style="flex-wrap:wrap;margin-top:10px"><button class="btn sm" data-bk="new">Backup erstellen</button><button class="btn sm alt" data-bk="restore">Wiederherstellen</button></div>
 <label style="margin-top:14px">Erinnerung, wenn das letzte Backup älter ist als</label><div class="chips">${BK.EVERY.map(d=>`<button class="chip" data-bkev="${d}" aria-pressed="${S.bk.every===d}">${d?d+' Tage':'Aus'}</button>`).join('')}</div>
 <label style="margin-top:14px">Automatische Sicherungen auf diesem Gerät</label><div id="snaps" class="mute">Wird geladen…</div></div>`}
async function fillSnaps(s){const el=s.querySelector('#snaps');if(!el)return;try{const all=await idbAll();
 el.innerHTML=all.length?all.map(x=>`<div class="kv reg"><span class="sp">${new Date(x.id).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}<span class="mute" style="display:block;font-size:13px">${x.why==='restore'?'vor einer Wiederherstellung':x.why==='undo'?'vor dem Rückgängigmachen':'täglich automatisch'} · ${x.summary.tx} Buchungen</span></span><button class="btn sm alt" data-snap="${x.id}">Zurückholen</button></div>`).join('')+'<p class="note">Die App behält die letzten '+BK.KEEP+' Stände, ohne Belegfotos. Sie ersetzen kein Backup als Datei, denn sie verschwinden, wenn der Browser-Speicher gelöscht wird.</p>'
  :'<p class="mute" style="margin:0">Noch keine. Die App sichert einmal am Tag automatisch.</p>'}
 catch(e){el.textContent='Auf diesem Gerät nicht verfügbar (der Browser erlaubt keinen lokalen Speicher dafür).'}}
async function bkHandle(b,host){const k=b.dataset.bk;
 if(k==='new'){host&&host.remove();backupSheet();return true}
 if(k==='restore'){host&&host.remove();pickBackup();return true}
 if(k==='later'){const d=new Date();d.setDate(d.getDate()+3);S.bk.snooze=dkey(d);save();render();return true}
 if(b.dataset.bkev!==undefined){S.bk.every=+b.dataset.bkev;host.querySelectorAll('[data-bkev]').forEach(x=>x.setAttribute('aria-pressed',x===b));save();return true}
 if(b.dataset.snap){const all=await idbAll(),x=all.find(y=>y.id===+b.dataset.snap);if(!x)return true;host&&host.remove();
  restorePreview({app:BK.APP,kind:'backup',format:BK.FORMAT,created:new Date(x.id).toISOString(),summary:x.summary,data:{state:x.state,receipts:{}}},'Automatische Sicherung');return true}
 return false}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bk],[data-bkev],[data-snap]');if(!b)return;bkHandle(b,b.closest('.sheet'))});

async function backupSheet(){const nRc=S.tx.filter(hasImg).length,base=new Blob([JSON.stringify(S)]).size;
 const s=sheet(`<h2 style="margin-top:0">Backup erstellen</h2><p class="mute" style="margin-top:0">Eine Datei mit allen Daten: Buchungen, Kategorien, Vermögen mit Verlauf, Missionen, Bosse, Rang, Badges, Sammlung und Einstellungen.</p>
 <div class="card"><div class="kv"><span>Buchungen</span><b>${S.tx.length}</b></div><div class="kv"><span>Missionen</span><b>${S.goals.length}</b></div><div class="kv"><span>Badges</span><b>${Object.keys(S.badges).length}</b></div><div class="kv"><span>Größe ohne Belege</span><b>${fmtSize(base)}</b></div></div>
 <div class="chips"><button class="chip" id="bkrc" aria-pressed="false" ${nRc?'':'disabled'}>Belegfotos mitsichern${nRc?' ('+nRc+')':' (keine vorhanden)'}</button><button class="chip" id="bkpw" aria-pressed="false">Mit Passwort verschlüsseln</button></div>
 <div id="rcinfo" class="note"></div>
 <div id="pwbox" hidden><div class="grid2"><div><label for="pw1">Passwort</label><input id="pw1" type="password" autocomplete="new-password"></div><div><label for="pw2">Wiederholen</label><input id="pw2" type="password" autocomplete="new-password"></div></div>
 <div class="warn" style="margin-top:10px"><b>Wichtig:</b> Ohne das Passwort lässt sich das Backup nicht wiederherstellen, und es kann auch nicht zurückgesetzt werden. Notier es dir an einem sicheren Ort.</div></div>
 <button class="btn full" id="bkgo" style="margin-top:12px">Backup speichern</button><p class="note">Dateiname: ${bkName()}. Du kannst sie in Dateien, per Mail oder in deinem Cloud-Speicher ablegen.</p><div id="bkst" class="note" role="status"></div>`,s=>{
 const rc=s.querySelector('#bkrc'),pw=s.querySelector('#bkpw');
 rc.onclick=async()=>{const on=rc.getAttribute('aria-pressed')!=='true';rc.setAttribute('aria-pressed',on);const info=s.querySelector('#rcinfo');if(!on){info.textContent='';return}
  info.textContent='Größe wird berechnet…';const r=await bkReceipts(),sz=Object.values(r).reduce((a,u)=>a+u.length,0);info.textContent='Belegfotos: ca. '+fmtSize(sz)+' zusätzlich'+(sz>8e6?'. Große Dateien lassen sich per Mail oft nicht versenden.':'.')};
 pw.onclick=()=>{const on=pw.getAttribute('aria-pressed')!=='true';pw.setAttribute('aria-pressed',on);s.querySelector('#pwbox').hidden=!on;if(on)s.querySelector('#pw1').focus()};
 s.querySelector('#bkgo').onclick=async()=>{const enc=pw.getAttribute('aria-pressed')==='true',p1=s.querySelector('#pw1').value,p2=s.querySelector('#pw2').value,st=s.querySelector('#bkst');
  if(enc){if(p1.length<6){toast('Das Passwort braucht mindestens 6 Zeichen');s.querySelector('#pw1').focus();return}if(p1!==p2){toast('Die Passwörter stimmen nicht überein');s.querySelector('#pw2').focus();return}}
  const go=s.querySelector('#bkgo');go.disabled=true;st.textContent=enc?'Wird verschlüsselt…':'Wird erstellt…';
  try{const f=await bkBuild(rc.getAttribute('aria-pressed')==='true',enc?p1:null),blob=new Blob([JSON.stringify(f)],{type:'application/json'});
   const how=await saveFile(bkName(),blob);if(!how){go.disabled=false;st.textContent='Abgebrochen.';return}
   const first=!S.bk.last;bkMark();s.remove();render();
   const done=sheet(`<div class="lvup">${ico('shield','#0fb58f',72)}<h2 style="margin:12px 0 4px">Backup ${how==='share'?'geteilt':'gespeichert'}</h2><p class="mute">${bkName()} · ${fmtSize(blob.size)}${enc?' · verschlüsselt':''}</p>
    ${how==='download'?`<p class="note">Kein Download zu sehen? Manche Vorschaufenster blockieren Downloads. Dann kannst du den Inhalt kopieren und als .json-Datei speichern.</p><button class="btn sm alt" id="bkcp">Inhalt kopieren</button>`:''}<button class="btn full" data-x style="margin-top:14px">Fertig</button></div>`,d=>{
    d.querySelector('[data-x]').onclick=()=>d.remove();const cp=d.querySelector('#bkcp');if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(await blob.text());toast('In die Zwischenablage kopiert')}catch(e){toast('Kopieren wurde vom Browser blockiert')}}});
   if(first)ding('ms')}
  catch(e){go.disabled=false;st.textContent='Das Backup konnte nicht erstellt werden. Versuch es bitte noch einmal.'}}})}

function pickBackup(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{const f=i.files[0];if(!f)return;
 let o;try{o=JSON.parse(await f.text())}catch(e){toast('Das ist keine gültige Backup-Datei');return}readBackup(o,f.name)};i.click()}
function readBackup(o,name){let b;try{b=bkUpgrade(o)}catch(e){toast(e.message==='neuer'?'Dieses Backup stammt aus einer neueren App-Version. Bitte aktualisiere die App.':'Das ist keine Backup-Datei dieser App');return}
 if(!b.enc){restorePreview(b,name);return}
 const s=sheet(`<h2 style="margin-top:0">Verschlüsseltes Backup</h2><p class="mute" style="margin-top:0">${esc(name)}${b.created?' · erstellt am '+fmtD2(b.created):''}</p><label for="rpw">Passwort</label><input id="rpw" type="password" autocomplete="current-password"><div id="rst2" class="note" role="status"></div><button class="btn full" id="rgo" style="margin-top:12px">Entschlüsseln</button>`,s=>{
  const go=async()=>{const st=s.querySelector('#rst2');st.textContent='Wird entschlüsselt…';try{const d=await bkDecrypt(b.enc,s.querySelector('#rpw').value);s.remove();restorePreview({...b,enc:null,summary:d.summary||bkSummary(d.state,d.receipts),data:{state:d.state,receipts:d.receipts||{}}},name)}
   catch(e){st.textContent='Falsches Passwort oder beschädigte Datei.';s.querySelector('#rpw').select()}};
  s.querySelector('#rgo').onclick=go;s.querySelector('#rpw').onkeydown=e=>{if(e.key==='Enter')go()};setTimeout(()=>s.querySelector('#rpw').focus(),50)})}
function restorePreview(b,name){const x=b.summary||bkSummary(b.data.state,b.data.receipts),c=bkSummary(S),row=(n,a,bb)=>`<div class="kv"><span>${n}</span><span class="num"><b>${a}</b> <span class="mute">(jetzt ${bb})</span></span></div>`;
 let mode='merge';
 const s=sheet(`<h2 style="margin-top:0">Backup wiederherstellen</h2><p class="mute" style="margin-top:0">${esc(name||'')}${b.created?' · erstellt am '+new Date(b.created).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}):''}</p>
 <div class="card">${row('Buchungen',x.tx,c.tx)}${row('Missionen',x.goals,c.goals)}${row('Vermögensposten mit Werten',x.assets,c.assets)}${row('Verbindlichkeiten mit Werten',x.liabs,c.liabs)}${row('Badges',x.badges,c.badges)}${x.receipts?`<div class="kv"><span>Belegfotos</span><b>${x.receipts}</b></div>`:''}${x.from?`<div class="kv"><span>Zeitraum</span><span>${fmtD2(x.from)} – ${fmtD2(x.to)}</span></div>`:''}</div>
 <div class="seg" style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="chip" data-rm="merge" aria-pressed="true">Zusammenführen</button><button class="chip" data-rm="replace" aria-pressed="false">Alles ersetzen</button></div>
 <p class="mute" id="rmtxt" style="margin-top:0"></p>
 <button class="btn full" id="rok">Weiter</button>`,s=>{const txt=()=>s.querySelector('#rmtxt').textContent=mode==='merge'?'Deine aktuellen Daten bleiben. Aus dem Backup kommt nur dazu, was fehlt (Buchungen, Missionen, Vermögensstände, Badges …).':'Deine aktuellen Daten werden durch den Stand aus dem Backup ersetzt.';txt();
  s.addEventListener('click',e=>{const t=e.target.closest('[data-rm]');if(!t)return;mode=t.dataset.rm;s.querySelectorAll('[data-rm]').forEach(y=>y.setAttribute('aria-pressed',y===t));txt()});
  s.querySelector('#rok').onclick=()=>{if(s.querySelector('#rok').dataset.sure){doRestore(b,mode).then(()=>s.remove());return}
   const k=s.querySelector('#rok');k.dataset.sure=1;k.textContent=mode==='merge'?'Ja, zusammenführen':'Ja, alles ersetzen';k.style.background='var(--coral)';
   k.insertAdjacentHTML('beforebegin','<div class="warn">Bist du sicher? Vorher sichert die App deinen aktuellen Stand automatisch auf diesem Gerät, du findest ihn in den Einstellungen unter „Automatische Sicherungen“.</div>')}})}
async function doRestore(b,mode){const ok=await snapshot('restore');
 if(!ok){try{localStorage.setItem('lvlfin_prerestore',JSON.stringify(S))}catch(e){toast('Der aktuelle Stand konnte nicht gesichert werden. Wiederherstellung abgebrochen.');return}}
 const keepBk=S.bk,bak=JSON.parse(JSON.stringify(b.data.state));
 if(mode==='replace'){S=migrate(Object.assign(fresh0(),bak))}else{S=migrate(bkMerge(S,migrate(Object.assign(fresh0(),bak))))}
 S.bk=Object.assign({},S.bk,keepBk,{months:[...new Set([...(keepBk.months||[]),...((bak.bk&&bak.bk.months)||[])])].sort()});
 for(const [id,u] of Object.entries(b.data.receipts||{}))await putReceipt(id,u);
 loadCI();applyTheme();save();render();toast(mode==='merge'?'Backup zusammengeführt':'Backup wiederhergestellt')}

/* ---------- App-Sperre ----------
   Bewusst NICHT in S gespeichert (sonst würde ein Backup die Sperre mitbringen bzw. überschreiben), sondern unter 'lvlfin_lock':
   {hash, salt, iter, len, after (Minuten bis zur Sperre im Hintergrund, 0 = sofort), bio:{id}|null, fails, until}
   Die PIN selbst wird nie gespeichert, nur PBKDF2-SHA256(PIN, salt). Das ist eine Bildschirmsperre, keine Verschlüsselung der Daten.
   Biometrie läuft über BIO (WebAuthn-Plattform-Authenticator). In einer nativen Hülle (Capacitor) kann BIO durch ein Biometrie-Plugin ersetzt werden. */
const LOCK={KEY:'lvlfin_lock',ITER:210000,MAXFREE:5,WAIT:30,AFTER:[0,1,5,15]};
const lockGet=()=>{try{return JSON.parse(localStorage.getItem(LOCK.KEY)||'null')}catch(e){return null}};
const lockPut=o=>{try{if(o)localStorage.setItem(LOCK.KEY,JSON.stringify(o));else localStorage.removeItem(LOCK.KEY)}catch(e){}};
async function pinHash(pin,salt,iter){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);
 return b64(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:iter,hash:'SHA-256'},k,256)))}
async function pinMake(pin){const salt=crypto.getRandomValues(new Uint8Array(16));return{salt:b64(salt),iter:LOCK.ITER,hash:await pinHash(pin,salt,LOCK.ITER),len:pin.length}}
async function pinCheck(L,pin){const h=await pinHash(pin,unb64(L.salt),L.iter||LOCK.ITER);if(h.length!==L.hash.length)return false;let d=0;for(let i=0;i<h.length;i++)d|=h.charCodeAt(i)^L.hash.charCodeAt(i);return d===0}
const BIO={
 async available(){if(window.FinanzappNative&&FinanzappNative.bio)return FinanzappNative.bio.available();try{return !!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){return false}},
 async register(){if(window.FinanzappNative&&FinanzappNative.bio)return FinanzappNative.bio.register();
  const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:APP_NAME},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:APP_NAME,displayName:APP_NAME},
   pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000,attestation:'none'}});
  return c?{id:b64(new Uint8Array(c.rawId))}:null},
 async verify(bio){if(window.FinanzappNative&&FinanzappNative.bio)return FinanzappNative.bio.verify(bio);
  const a=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:unb64(bio.id)}],userVerification:'required',timeout:60000}});
  if(!a)return false;const ad=new Uint8Array(a.response.authenticatorData);return ad.length>32&&!!(ad[32]&4)}};// Flag „User Verified“
let lockOn=false,hiddenAt=0;
function lockWait(L){return L.until&&L.until>Date.now()?Math.ceil((L.until-Date.now())/1000):0}
function lockShow(){const L=lockGet();if(!L||lockOn)return;lockOn=true;document.documentElement.classList.add('locked');document.activeElement&&document.activeElement.blur&&document.activeElement.blur();
 let pin='',busy=false;const o=document.createElement('div');o.id='lockscr';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','App gesperrt');
 o.innerHTML=`<div class="lk-in"><div class="lk-logo">${ico('shield','rgba(255,255,255,.18)',72)}</div><div class="lk-name">${esc(APP_NAME)}</div><div class="lk-msg" id="lkm" role="status">PIN eingeben</div>
 <div class="lk-dots" id="lkd"></div><div class="lk-pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-lk="${n}">${n}</button>`).join('')}<button type="button" id="lkbio" aria-label="Mit Face ID oder Fingerabdruck entsperren" hidden><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 3H5a2 2 0 0 0-2 2v2M17 3h2a2 2 0 0 1 2 2v2M7 21H5a2 2 0 0 1-2-2v-2M17 21h2a2 2 0 0 0 2-2v-2M9 9v1.5M15 9v1.5M12 9v4h-1M9 16c1.8 1.3 4.2 1.3 6 0"/></svg></button><button type="button" data-lk="0">0</button><button type="button" data-lk="del" aria-label="Löschen">⌫</button></div>
 <button type="button" class="lk-forgot" id="lkf">PIN vergessen?</button></div>`;document.body.append(o);
 const q=x=>o.querySelector(x),dots=()=>{q('#lkd').innerHTML=Array.from({length:lockGet().len||4},(_,i)=>`<i class="${i<pin.length?'on':''}"></i>`).join('')};
 const msg=t=>q('#lkm').textContent=t;let tick=null;
 const waitUi=()=>{clearInterval(tick);const L=lockGet(),w=lockWait(L);o.querySelectorAll('[data-lk]').forEach(b=>b.disabled=w>0);if(w>0){msg('Zu viele Fehlversuche. Bitte '+w+' s warten.');tick=setInterval(()=>{const r=lockWait(lockGet());if(r>0)msg('Zu viele Fehlversuche. Bitte '+r+' s warten.');else{clearInterval(tick);msg('PIN eingeben');o.querySelectorAll('[data-lk]').forEach(b=>b.disabled=false)}},1000)}};
 const done=()=>{const L=lockGet();if(L){L.fails=0;L.until=0;lockPut(L)}clearInterval(tick);o.remove();lockOn=false;document.documentElement.classList.remove('locked');document.removeEventListener('keydown',kd,true)};
 const tryPin=async()=>{busy=true;msg('Wird geprüft…');const L=lockGet();let ok=false;try{ok=await pinCheck(L,pin)}catch(e){}busy=false;
  if(ok){done();return}L.fails=(L.fails||0)+1;if(L.fails>=LOCK.MAXFREE)L.until=Date.now()+Math.min(3600,LOCK.WAIT*Math.pow(2,L.fails-LOCK.MAXFREE))*1000;lockPut(L);
  pin='';dots();q('#lkd').classList.remove('shake');void q('#lkd').offsetWidth;q('#lkd').classList.add('shake');if(navigator.vibrate)navigator.vibrate(120);
  if(lockWait(L))waitUi();else msg('Falsche PIN'+(L.fails>=LOCK.MAXFREE-2?' · noch '+(LOCK.MAXFREE-L.fails)+' Versuch'+(LOCK.MAXFREE-L.fails===1?'':'e')+' ohne Wartezeit':''))};
 const press=k=>{if(busy||lockWait(lockGet()))return;const L=lockGet();if(k==='del'){pin=pin.slice(0,-1);dots();return}if(pin.length>=L.len)return;pin+=k;dots();if(pin.length===L.len)setTimeout(tryPin,80)};
 const kd=e=>{if(!lockOn)return;if(/^[0-9]$/.test(e.key)){press(e.key);e.preventDefault();e.stopPropagation()}else if(e.key==='Backspace'){press('del');e.preventDefault();e.stopPropagation()}else if(e.key==='Escape'){e.stopPropagation();e.preventDefault()}};
 document.addEventListener('keydown',kd,true);
 o.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.lk)press(b.dataset.lk);if(b.id==='lkf')lockForgot(o);if(b.id==='lkbio')bioTry()});
 const bioTry=async()=>{const L=lockGet();if(!L.bio)return;try{if(await BIO.verify(L.bio))done();else msg('Nicht erkannt. Bitte PIN eingeben.')}catch(e){msg('Bitte PIN eingeben')}};
 dots();waitUi();const L0=lockGet();if(L0.bio)BIO.available().then(ok=>{if(!ok||!lockOn)return;q('#lkbio').hidden=false;if(!lockWait(lockGet())&&document.visibilityState==='visible')bioTry()})}
function lockForgot(o){const box=document.createElement('div');box.className='lk-sheet';
 box.innerHTML=`<div><h2 style="margin-top:0">PIN vergessen?</h2><p>Die PIN kann nicht zurückgesetzt werden. Sie wird nirgends im Klartext gespeichert.</p>
 <p>Die einzige Möglichkeit: <b>alle App-Daten auf diesem Gerät löschen</b> und danach ein <b>Backup wiederherstellen</b> (Einstellungen → Backup &amp; Wiederherstellung). Was nach deinem letzten Backup dazukam, geht dabei verloren. Auch die automatischen Sicherungen auf diesem Gerät werden gelöscht.</p>
 <button class="btn full" id="lkx" style="background:var(--coral)">App-Daten löschen</button><button class="btn alt full" id="lkc" style="margin-top:8px">Abbrechen</button></div>`;o.append(box);
 box.querySelector('#lkc').onclick=()=>box.remove();const x=box.querySelector('#lkx');
 x.onclick=async()=>{if(!x.dataset.sure){x.dataset.sure=1;x.textContent='Wirklich alles löschen? Das ist endgültig.';return}x.disabled=true;x.textContent='Wird gelöscht…';await wipeAll();location.reload()}}
/* Alle lokalen App-Daten löschen (für „PIN vergessen“) */
async function wipeAll(){try{Object.keys(localStorage).filter(k=>k.startsWith('lvlfin')).forEach(k=>localStorage.removeItem(k))}catch(e){}
 try{if(idbP){(await idbP).close();idbP=null}}catch(e){}
 try{if(store.db){store.db.close();store.db=null}}catch(e){}
 for(const n of ['lvlfin_bak','lvlfin_data'])await new Promise(ok=>{try{const r=indexedDB.deleteDatabase(n);r.onsuccess=r.onerror=r.onblocked=()=>ok()}catch(e){ok()}})}
document.addEventListener('visibilitychange',()=>{const L=lockGet();if(!L)return;if(document.visibilityState==='hidden'){hiddenAt=Date.now();if(!(L.after>0))lockShow()}
 else if(hiddenAt&&Date.now()-hiddenAt>=(L.after||0)*60000)lockShow()});
/* Einstellungen */
function lockSettingsHtml(){const L=lockGet();return `<h2>App-Sperre</h2><div class="card">${L?`<div class="kv"><span>Status</span><b style="color:var(--ok)">Aktiv · PIN mit ${L.len} Ziffern</b></div>
 <label style="margin-top:12px">Sperren, wenn die App im Hintergrund war</label><div class="chips">${LOCK.AFTER.map(m=>`<button class="chip" data-lkaft="${m}" aria-pressed="${(L.after||0)===m}">${m?m+' Min.':'Sofort'}</button>`).join('')}</div>
 <div class="chips" style="margin-top:10px" id="lkbiorow"></div>
 <div class="row" style="flex-wrap:wrap;margin-top:12px"><button class="btn sm alt" data-lkset="change">PIN ändern</button><button class="btn sm alt" data-lkset="off">Sperre ausschalten</button><button class="btn sm alt" data-lkset="now">Jetzt sperren</button></div>`
 :`<p class="mute" style="margin:0 0 10px">Schützt die App mit einer PIN (4 bis 6 Ziffern), optional mit Face ID oder Fingerabdruck.</p><button class="btn sm" data-lkset="on">App-Sperre einschalten</button>`}
 <p class="note">Die Sperre schützt vor fremden Blicken. Deine Daten auf dem Gerät werden dadurch nicht verschlüsselt. Für verschlüsselte Sicherungen nutze ein Backup mit Passwort.</p></div>`}
async function lockBioRow(s){const el=s.querySelector('#lkbiorow'),L=lockGet();if(!el||!L)return;if(!await BIO.available()){el.innerHTML='';return}
 el.innerHTML=`<button class="chip" data-lkbio="1" aria-pressed="${!!L.bio}">Mit Face ID / Fingerabdruck entsperren</button>`}
function pinSheet(title,cb){let a='',step=1,pin1='',len=null;
 const s=sheet(`<h2 style="margin-top:0">${esc(title)}</h2><p class="mute" id="pnm">Neue PIN eingeben (4 bis 6 Ziffern)</p>
 <input id="pni" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" style="font-size:28px;text-align:center;letter-spacing:.4em">
 <button class="btn full" id="pnok" style="margin-top:14px">Weiter</button>`,s=>{const i=s.querySelector('#pni'),m=s.querySelector('#pnm');setTimeout(()=>i.focus(),60);
  i.oninput=()=>{i.value=i.value.replace(/\D/g,'').slice(0,6)};
  const go=async()=>{const v=i.value;if(!/^\d{4,6}$/.test(v)){toast('Bitte 4 bis 6 Ziffern eingeben');i.focus();return}
   if(step===1){pin1=v;step=2;i.value='';m.textContent='PIN zur Bestätigung noch einmal eingeben';i.focus();return}
   if(v!==pin1){step=1;pin1='';i.value='';m.textContent='Die PINs stimmen nicht überein. Bitte neu eingeben.';i.focus();return}
   s.querySelector('#pnok').disabled=true;await cb(v);s.remove()};
  s.querySelector('#pnok').onclick=go;i.onkeydown=e=>{if(e.key==='Enter')go()}})}
function pinAsk(title,cb){const s=sheet(`<h2 style="margin-top:0">${esc(title)}</h2><p class="mute">Aktuelle PIN eingeben</p><input id="pai" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="off" style="font-size:28px;text-align:center;letter-spacing:.4em"><div class="note" id="pas" role="status"></div><button class="btn full" id="paok" style="margin-top:14px">Bestätigen</button>`,s=>{
 const i=s.querySelector('#pai');setTimeout(()=>i.focus(),60);const go=async()=>{const L=lockGet();if(lockWait(L)){s.querySelector('#pas').textContent='Bitte '+lockWait(L)+' s warten.';return}
  if(await pinCheck(L,i.value)){L.fails=0;L.until=0;lockPut(L);s.remove();cb()}else{L.fails=(L.fails||0)+1;if(L.fails>=LOCK.MAXFREE)L.until=Date.now()+Math.min(3600,LOCK.WAIT*Math.pow(2,L.fails-LOCK.MAXFREE))*1000;lockPut(L);i.value='';s.querySelector('#pas').textContent='Falsche PIN.'}};
 s.querySelector('#paok').onclick=go;i.onkeydown=e=>{if(e.key==='Enter')go()}})}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-lkset],[data-lkaft],[data-lkbio]');if(!b)return;const host=b.closest('.sheet'),reopen=()=>{host&&host.remove();settings()};
 if(b.dataset.lkaft!==undefined){const L=lockGet();if(!L)return;L.after=+b.dataset.lkaft;lockPut(L);host.querySelectorAll('[data-lkaft]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
 if(b.dataset.lkbio){const L=lockGet();if(!L)return;if(L.bio){L.bio=null;lockPut(L);b.setAttribute('aria-pressed','false');toast('Biometrie ausgeschaltet');return}
  try{const r=await BIO.register();if(r){L.bio=r;lockPut(L);b.setAttribute('aria-pressed','true');toast('Face ID / Fingerabdruck eingerichtet')}}catch(err){toast('Biometrie konnte nicht eingerichtet werden')}return}
 const k=b.dataset.lkset;
 if(k==='on'){pinSheet('App-Sperre einschalten',async p=>{lockPut({...await pinMake(p),after:1,bio:null,fails:0,until:0});toast('App-Sperre ist aktiv');reopen()})}
 if(k==='change')pinAsk('PIN ändern',()=>pinSheet('Neue PIN',async p=>{const L=lockGet();lockPut({...L,...await pinMake(p),fails:0,until:0});toast('PIN geändert');reopen()}));
 if(k==='off')pinAsk('Sperre ausschalten',()=>{lockPut(null);toast('App-Sperre ausgeschaltet');reopen()});
 if(k==='now'){host&&host.remove();lockShow()}});

/* ---------- Export (CSV, PDF) ---------- */
const csvCell=v=>{v=String(v??'');return /[;"\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
const deAmt=n=>(Math.round(n*100)/100).toFixed(2).replace('.',',');
const deDay=d=>d.slice(8,10)+'.'+d.slice(5,7)+'.'+d.slice(0,4);
const hasImg=t=>!!((t.rc&&!t.noimg)||t.img); // rc = per Foto erfasst (XP), noimg = Foto später entfernt, img = Foto später hinzugefügt
const catOf=t=>(t.kind==='in'?S.incCats:S.cats).find(c=>c.id===t.cat)||{name:'Sonstiges',color:'#5b6280',icon:'tag'};
const tagNames=t=>(t.tags||[]).map(id=>(S.tags||[]).find(g=>g.id===id)).filter(Boolean).map(g=>'#'+g.name);
/* Filter: {a,b,kind:'all'|'out'|'in',cats:Set|null,tags:[ids]} – Tags: Buchung braucht alle gewählten Tags */
function txFilter(f){return S.tx.filter(t=>t.date>=f.a&&t.date<=f.b&&(f.kind==='all'||(f.kind==='in')===(t.kind==='in'))&&(!f.cats||f.cats.has(t.cat))&&(!f.tags||!f.tags.length||f.tags.every(g=>(t.tags||[]).includes(g))))
 .sort((x,y)=>x.date.localeCompare(y.date)||(x.ts||0)-(y.ts||0))}
function csvBuild(list){const head=['Datum','Betrag','Typ','Kategorie','Tags','Notiz','Händler'];
 const rows=list.map(t=>[deDay(t.date),(t.kind==='in'?'':'-')+deAmt(t.amt),t.kind==='in'?'Einnahme':'Ausgabe',catOf(t).name,tagNames(t).join(' '),t.note||'',t.merch||'']);
 return '﻿'+[head,...rows].map(r=>r.map(csvCell).join(';')).join('\r\n')+'\r\n'}

/* PDF mit jsPDF (lokal). Bausteine: {h}, {kv:[[l,v]]}, {tiles:[[l,v,farbe]]}, {bars:[{n,v,c}]}, {table:{head,rows,align}}, {p} */
const JSPDF='lib/jspdf/jspdf.umd.min.js';// jsPDF 2.5.2, lokal
const pdfTxt=s=>String(s??'').replace(/−/g,'-').replace(/…/g,'...').replace(/[„“”]/g,'"').replace(/[‚‘’]/g,"'").replace(/ | /g,' ').replace(/[^\x20-\xff€–—•]/g,'');
const hexRgb=h=>{h=String(h||'#5b6280').replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16);return isFinite(n)?[n>>16&255,n>>8&255,n&255]:[91,98,128]};
async function pdfMake(title,sub,blocks){if(!window.jspdf)await loadScript(JSPDF);const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4'});
 const W=210,M=16,CW=W-2*M,BOT=280,blue=hexRgb(getComputedStyle(document.documentElement).getPropertyValue('--blue').match(/#[0-9a-f]{6}/i)?.[0]||'#2346ff');let y=0;
 const T=(s,x,yy,o)=>doc.text(pdfTxt(s),x,yy,o),font=(st,sz,c)=>{doc.setFont('helvetica',st);doc.setFontSize(sz);doc.setTextColor(...(c||[16,20,42]))};
 const need=h=>{if(y+h>BOT){doc.addPage();y=M}};
 doc.setFillColor(...blue);doc.rect(0,0,W,38,'F');font('bold',22,[255,255,255]);T(title,M,19);font('normal',11,[255,255,255]);T(sub,M,28);y=50;
 for(const b of blocks){
  if(b.h){need(34);font('bold',13);T(b.h,M,y);y+=7}
  if(b.p){font('normal',10.5,[60,66,90]);const ls=doc.splitTextToSize(pdfTxt(b.p),CW);need(ls.length*5+3);doc.text(ls,M,y);y+=ls.length*5+3}
  if(b.tiles){const n=b.tiles.length,g=4,w=(CW-g*(n-1))/n;need(22);b.tiles.forEach(([l,v,c],i)=>{const x=M+i*(w+g);doc.setFillColor(242,244,250);doc.roundedRect(x,y,w,18,3,3,'F');font('normal',9,[91,98,128]);T(l,x+4,y+6);font('bold',13,c?hexRgb(c):[16,20,42]);T(v,x+4,y+14)});y+=24}
  if(b.kv){b.kv.forEach(([l,v])=>{need(7);font('normal',10.5);T(l,M,y);font('bold',10.5);T(v,M+CW,y,{align:'right'});doc.setDrawColor(226,230,240);doc.line(M,y+2.2,M+CW,y+2.2);y+=7});y+=3}
  if(b.bars){const mx=Math.max(1,...b.bars.map(x=>x.v)),tot=b.bars.reduce((s,x)=>s+x.v,0)||1;b.bars.forEach(x=>{need(9);font('normal',10);T(x.n,M,y);font('bold',10);T(eur(x.v)+'  ('+Math.round(x.v/tot*100)+' %)',M+CW,y,{align:'right'});
   doc.setFillColor(226,230,240);doc.roundedRect(M,y+1.5,CW,2.6,1.2,1.2,'F');doc.setFillColor(...hexRgb(x.c));doc.roundedRect(M,y+1.5,Math.max(1.5,CW*x.v/mx),2.6,1.2,1.2,'F');y+=9});y+=2}
  if(b.table){const {head,rows,w,align}=b.table,ws=w||head.map(()=>CW/head.length),xs=ws.map((_,i)=>M+ws.slice(0,i).reduce((a,c)=>a+c,0));
   const hd=()=>{need(9);doc.setFillColor(242,244,250);doc.rect(M,y-4.5,CW,7,'F');font('bold',9.5,[91,98,128]);head.forEach((h,i)=>align&&align[i]==='r'?T(h,xs[i]+ws[i]-2,y,{align:'right'}):T(h,xs[i]+2,y));y+=7};hd();
   rows.forEach(r=>{if(y+6>BOT){doc.addPage();y=M;hd()}font('normal',9.5);r.forEach((c,i)=>{let s=pdfTxt(c);while(s.length>3&&doc.getTextWidth(s)>ws[i]-4)s=s.slice(0,-2);if(s!==pdfTxt(c))s=s.slice(0,-1)+'...';align&&align[i]==='r'?T(s,xs[i]+ws[i]-2,y,{align:'right'}):T(s,xs[i]+2,y)});
    doc.setDrawColor(236,239,245);doc.line(M,y+2,M+CW,y+2);y+=6});y+=4}}
 const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);font('normal',8.5,[140,146,170]);T(APP_NAME+' · erstellt am '+fmtD2(today()),M,290);T('Seite '+i+' von '+n,W-M,290,{align:'right'})}
 return doc.output('blob')}
/* Auswertung eines Zeitraums als PDF */
function statsRange(a,b,tg){const k=[rSel,rFrom,rTo,aTags];rSel='c';rFrom=a;rTo=b;aTags=tg||[];try{return stats()}finally{[rSel,rFrom,rTo,aTags]=k}}
async function pdfAuswertung(f){const st=statsRange(f.a,f.b,f.tags),ti=st.mon.reduce((s,x)=>s+x.inn,0),to=st.mon.reduce((s,x)=>s+x.out,0),list=txFilter(f);
 const blocks=[{tiles:[['Einnahmen',eur(ti),'#0f9d6a'],['Ausgaben',eur(to),'#e83a2a'],['Saldo',(ti-to<0?'-':'+')+eur(Math.abs(ti-to))],['Sparquote',ti>0?Math.round((ti-to)/ti*100)+' %':'–']]}];
 const so=st.slices('out'),si=st.slices('in');if(so.length)blocks.push({h:'Ausgaben nach Kategorie'},{bars:so.map(x=>({n:x.n,v:x.v,c:x.c}))});
 if(si.length)blocks.push({h:'Einnahmen nach Kategorie'},{bars:si.map(x=>({n:x.n,v:x.v,c:x.c}))});
 if(st.mon.length)blocks.push({h:'Pro Monat'},{table:{head:['Monat','Einnahmen','Ausgaben','Saldo'],align:['l','r','r','r'],rows:st.mon.map(x=>[mName(x.k),eur(x.inn,2),eur(x.out,2),(x.inn-x.out<0?'-':'')+eur(Math.abs(x.inn-x.out),2)])}});
 if(list.length)blocks.push({h:'Buchungen ('+list.length+')'},{table:{head:['Datum','Kategorie','Notiz','Tags','Betrag'],w:[22,36,56,32,32],align:['l','l','l','l','r'],rows:list.map(t=>[deDay(t.date),catOf(t).name,t.note||t.merch||'',tagNames(t).join(' '),(t.kind==='in'?'+':'-')+eur(t.amt,2)])}});
 blocks.push({p:'Fixkosten und regelmäßige Einnahmen zählen mit dem Betrag, der im jeweiligen Monat galt, und nur in ihren Fälligkeitsmonaten.'});
 return pdfMake('Auswertung',fmtD2(f.a)+' – '+fmtD2(f.b),blocks)}

function exportSheet(){const [a0,b0]=range();const f={a:a0,b:b0,kind:'all',cats:null,tags:[]};
 const allCats=[...S.cats,...S.incCats];
 const s=sheet(`<h2 style="margin-top:0">Exportieren</h2><div class="grid2"><div><label for="xa">Von</label><input type="date" id="xa" value="${a0}"></div><div><label for="xb">Bis</label><input type="date" id="xb" value="${b0}"></div></div>
 <label>Typ</label><div class="chips">${[['all','Alle'],['out','Ausgaben'],['in','Einnahmen']].map(([k,n])=>`<button class="chip" data-xk="${k}" aria-pressed="${k==='all'}">${n}</button>`).join('')}</div>
 <label>Kategorien</label><div class="chips">${allCats.map(c=>`<button class="chip" data-xc="${esc(c.id)}" aria-pressed="true">${ico(c.icon,c.color)}${esc(c.name)}</button>`).join('')}</div>
 ${(S.tags||[]).length?`<label>Nur mit diesen Tags</label><div class="chips">${S.tags.map(g=>`<button class="chip" data-xt="${esc(g.id)}" aria-pressed="false"><span class="dot" style="background:${esc(g.color)}"></span>#${esc(g.name)}</button>`).join('')}</div>`:''}
 <div class="card" style="margin-top:14px" id="xn"></div>
 <div class="grid2"><button class="btn" id="xcsv">CSV für Excel</button><button class="btn alt" id="xpdf">PDF-Auswertung</button></div>
 <p class="note">CSV mit Semikolon, Komma als Dezimalzeichen und UTF-8 (BOM), passend für deutsches Excel und Google Sheets. Ausgaben stehen mit Minus.</p><div class="note" id="xst" role="status"></div>`,s=>{
 const upd=()=>{f.a=s.querySelector('#xa').value||a0;f.b=s.querySelector('#xb').value||b0;if(f.a>f.b)[f.a,f.b]=[f.b,f.a];const on=[...s.querySelectorAll('[data-xc][aria-pressed=true]')].map(x=>x.dataset.xc);f.cats=on.length===allCats.length?null:new Set(on);
  f.tags=[...s.querySelectorAll('[data-xt][aria-pressed=true]')].map(x=>x.dataset.xt);const n=txFilter(f).length;s.querySelector('#xn').innerHTML=`<div class="kv"><span>Buchungen im Export</span><b>${n}</b></div>`;s.querySelector('#xcsv').disabled=!n};
 upd();s.querySelectorAll('input').forEach(i=>i.onchange=upd);
 s.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.xk){f.kind=b.dataset.xk;s.querySelectorAll('[data-xk]').forEach(x=>x.setAttribute('aria-pressed',x===b));upd()}
  if(b.dataset.xc||b.dataset.xt){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');upd()}
  if(b.id==='xcsv'){const how=await saveFile('Finanzapp-Buchungen-'+f.a+'-bis-'+f.b+'.csv',new Blob([csvBuild(txFilter(f))],{type:'text/csv'}));if(how)toast('CSV exportiert')}
  if(b.id==='xpdf'){const st=s.querySelector('#xst');b.disabled=true;st.textContent='PDF wird erstellt…';
   try{const blob=await pdfAuswertung(f),how=await saveFile('Finanzapp-Auswertung-'+f.a+'-bis-'+f.b+'.pdf',blob);st.textContent=how?'PDF exportiert.':''}
   catch(err){st.textContent='Das PDF konnte nicht erstellt werden. Versuch es bitte noch einmal.'}b.disabled=false}})})}

/* ---------- Import von Kontoauszügen (CSV) ---------- */
function csvParse(text,d){const rows=[];let row=[],f='',q=false;for(let i=0;i<text.length;i++){const c=text[i];
 if(q){if(c==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
 else if(c==='"'&&!f.trim())q=true;else if(c===d){row.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=c}
 if(f||row.length){row.push(f);rows.push(row)}return rows.map(r=>r.map(x=>x.trim())).filter(r=>r.some(x=>x))}
function csvSniff(text){let best=null;for(const d of [';','\t',',']){const rows=csvParse(text.slice(0,20000),d),cnt={};rows.forEach(r=>{if(r.length>1)cnt[r.length]=(cnt[r.length]||0)+1});
 const [n,k]=Object.entries(cnt).sort((a,b)=>b[1]-a[1]||b[0]-a[0])[0]||[0,0];const score=k*Math.min(+n,12);if(!best||score>best.score)best={d,n:+n,score}}return best}
function deNum(v){let s=String(v??'').replace(/[€\s  ]|EUR/gi,'');if(!s)return NaN;let neg=false;if(/^\(.*\)$/.test(s)){neg=true;s=s.slice(1,-1)}
 if(/-$/.test(s)){neg=true;s=s.slice(0,-1)}if(/^\+/.test(s))s=s.slice(1);
 if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^-?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
 const n=Number(s);return isFinite(n)?(neg?-n:n):NaN}
function deDate(v){v=String(v??'').trim();let m=v.match(/^(\d{1,2})\.(\d{1,2})\.(\d{2,4})/);if(m){let y=+m[3];if(y<100)y+=2000;return y+'-'+p2(+m[2])+'-'+p2(+m[1])}
 m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return m[1]+'-'+p2(+m[2])+'-'+p2(+m[3]);m=v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);if(m)return m[3]+'-'+p2(+m[1])+'-'+p2(+m[2]);return null}
const IMPF=[['date','Datum','Buchungstag, Datum',true],['amt','Betrag','Betrag, Umsatz (bei getrennten Spalten: Soll/Ausgang)',true],['amt2','Betrag Eingang','nur bei getrennten Spalten (Haben)',false],['sh','Soll/Haben-Kennzeichen','nur falls vorhanden (S/H)',false],['payee','Empfänger/Auftraggeber','Name der Gegenseite',false],['payer','Auftraggeber bei Eingängen','nur bei eigener Spalte für Zahlende',false],['purpose','Verwendungszweck','Text zur Buchung',false]];
function impGuess(head){const h=head.map(x=>x.toLowerCase().trim()),f=(res,no)=>{for(const re of res){const i=h.findIndex(x=>re.test(x)&&!(no&&no.test(x)));if(i>=0)return i}return -1},m={};
 m.date=f([/buchungstag|buchungsdatum/,/^datum|date/,/valuta|wertstellung/]);
 m.amt=f([/^betrag|betrag \(|betrag$/,/betrag|amount/,/^umsatz$|umsatz in|umsatz \(/,/^soll/],/saldo|währung|waehrung|haben|typ|art/);m.amt2=f([/^haben/]);m.sh=f([/^s\/?h$|soll.?\/?.?haben/]);if(m.sh===m.amt)m.sh=-1;
 m.payee=f([/beg(ü|ue)nstigter|zahlungsempf|empf(ä|ae)nger/,/auftraggeber|zahlungspflichtig|gegenpartei|payee/,/^name/],/iban|bic|konto/);
 m.payer=f([/zahlungspflichtig|auftraggeber/],/iban|bic|konto/);if(m.payer===m.payee)m.payer=-1;
 m.purpose=f([/verwendungszweck/,/zweck|beschreibung|purpose/,/buchungstext|^text/]);if(m.purpose===m.payee)m.purpose=-1;return m}
const impKey=s=>String(s||'').toLowerCase().replace(/[0-9]+/g,' ').replace(/[^a-zäöüß ]/g,' ').split(/\s+/).filter(w=>w.length>1).slice(0,3).join(' ');
const KW=[[/rewe|edeka|aldi|lidl|netto|penny|kaufland|norma|globus|tegut|marktkauf|supermarkt|lebensmittel/i,'cart'],[/bäcker|baecker|backhaus/i,'cart'],[/dm[- ]?drog|rossmann|müller drog|apotheke|arzt|praxis/i,'health'],
 [/shell|aral|esso|totalenergies|jet tank|tankstelle|agip|avia|star tank/i,'fuel'],[/deutsche bahn|db vertrieb|bvg|mvg|hvv|vrr|rmv|flixbus|öpnv/i,'train'],[/amazon|zalando|otto|ebay|h&m|primark|about you/i,'bag'],
 [/cinemaxx|cineplex|uci kino|kino|netflix|spotify|disney|dazn|sky|apple\.com|google play|steam|playstation|nintendo/i,'film'],[/lieferando|mcdonald|burger king|restaurant|pizza|döner|imbiss|subway/i,'food'],[/starbucks|café|cafe|coffee/i,'coffee'],
 [/telekom|vodafone|o2|1&1|congstar|telefonica/i,'phone'],[/stadtwerke|eon|e\.on|vattenfall|enbw|strom|gas/i,'bolt'],[/miete|wohnungs|hausverwaltung/i,'home'],[/ikea|obi|bauhaus|hornbach|toom|baumarkt/i,'tools'],[/fitness|mcfit|urban sports|sport/i,'sport']];
const ICON_ALT={fuel:['car'],train:['bus','car'],film:['game','tv'],food:['coffee','game'],coffee:['food','game'],health:['cart'],bag:['shirt'],phone:['wifi'],bolt:['home'],tools:['home']};
function impSuggest(r){const k=impKey(r.payee||r.purpose),cs=r.kind==='in'?S.incCats:S.cats,ok=id=>cs.some(c=>c.id===id);
 const rule=S.impRules[k];if(rule&&rule.kind===r.kind&&ok(rule.cat))return rule.cat;
 const prev=r.payee&&S.tx.slice().reverse().find(t=>t.kind===r.kind&&t.merch&&t.merch.toLowerCase()===r.payee.toLowerCase()&&ok(t.cat));if(prev)return prev.cat;
 const txt=(r.payee+' '+r.purpose).toLowerCase(),byName=cs.find(c=>c.name.length>2&&txt.includes(c.name.toLowerCase()));if(byName)return byName.id;
 if(r.kind==='out'){const icons=[...KW,...GUESS].filter(([re])=>re.test(txt)).map(x=>x[1]);for(const i of icons){for(const j of [i,...(ICON_ALT[i]||[])]){const c=cs.find(c=>c.icon===j);if(c)return c.id}}}
 if(r.kind==='in'&&/gehalt|lohn|bezüge|bezuege/i.test(txt)){const c=cs.find(c=>c.icon==='work');if(c)return c.id}
 return (cs.find(c=>/sonstig/i.test(c.name))||cs[cs.length-1]).id}
function impFlags(r){const txt=(r.payee+' '+r.purpose).toLowerCase(),out=[];
 if(r.kind==='out'){const f=S.fix.filter(regActive).find(f=>Math.abs(f.amt-r.amt)<.005||(f.name.length>3&&txt.includes(f.name.toLowerCase())&&Math.abs(f.amt-r.amt)<=f.amt*.2));if(f)out.push(['reg','Schon als Fixkosten „'+f.name+'“ erfasst'])}
 else{const f=S.incs.filter(regActive).find(f=>f.amt>0&&(Math.abs(f.amt-r.amt)<=f.amt*.1&&(/gehalt|lohn|bezüge|bezuege|rente|kindergeld/.test(txt)||txt.includes(f.name.toLowerCase()))||Math.abs(f.amt-r.amt)<.005));if(f)out.push(['reg','Schon als regelmäßige Einnahme „'+f.name+'“ erfasst'])}
 const dup=S.tx.find(t=>t.date===r.date&&Math.abs(t.amt-r.amt)<.005&&(t.kind==='in')===(r.kind==='in')&&(!t.merch||!r.payee||t.merch.toLowerCase()===r.payee.toLowerCase()));
 if(dup)out.push(['dup','Mögliches Duplikat: '+(dup.note||dup.merch||'Buchung')+' am '+deDay(dup.date)]);return out}

function pickCsv(){const i=document.createElement('input');i.type='file';i.accept='.csv,.txt,text/csv,text/plain';i.onchange=async()=>{const f=i.files[0];if(!f)return;
 const buf=await f.arrayBuffer();let text;try{text=new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch(e){text=new TextDecoder('windows-1252').decode(buf)}
 text=text.replace(/^﻿/,'');const sn=csvSniff(text);if(!sn||sn.n<2){toast('In der Datei wurden keine Spalten erkannt');return}
 mapSheet({name:f.name,text,d:sn.d})};i.click()}
function mapSheet(F){const rows=csvParse(F.text,F.d),n=csvSniff(F.text).n;let hi=rows.findIndex(r=>r.length===n&&r.filter(x=>x&&isNaN(deNum(x))&&!deDate(x)).length>=Math.ceil(n/2));if(hi<0)hi=0;
 const sig=r=>r.join('|').toLowerCase(),tpl0=S.impTpl.find(t=>t.sig===sig(rows[hi]));let map=tpl0?{...tpl0.map}:impGuess(rows[hi]);
 const s=sheet(`<h2 style="margin-top:0">Kontoauszug importieren</h2><p class="mute" style="margin-top:0">${esc(F.name)} · ${rows.length-hi-1} Zeilen · Trennzeichen „${F.d==='\t'?'Tab':F.d}“</p>
 ${S.impTpl.length?`<label for="itpl">Vorlage</label><div class="row"><select id="itpl"><option value="">Automatisch erkennen</option>${S.impTpl.map((t,i)=>`<option value="${i}" ${t===tpl0?'selected':''}>${esc(t.name)}</option>`).join('')}</select><button class="del" id="itdel" aria-label="Vorlage löschen">×</button></div>`:''}
 ${tpl0?`<div class="hint">Vorlage „${esc(tpl0.name)}“ erkannt.</div>`:''}
 <label for="ihead">Kopfzeile ist Zeile</label><input id="ihead" type="number" min="1" max="${rows.length}" value="${hi+1}" style="max-width:110px">
 <div id="imap"></div><div class="card" id="iprev" style="margin-top:12px;font-size:14px"></div>
 <label for="itname">Zuordnung als Vorlage speichern (optional)</label><input id="itname" placeholder="z. B. Meine Sparkasse" value="${tpl0?esc(tpl0.name):''}" maxlength="40">
 <button class="btn full" id="inext" style="margin-top:14px">Weiter zur Vorschau</button>`,s=>{
 const head=()=>rows[hi]||[],opts=(k,req)=>`<option value="-1">${req?'Bitte wählen':'– keine –'}</option>`+head().map((h,i)=>`<option value="${i}" ${map[k]===i?'selected':''}>${esc(h||'Spalte '+(i+1))}</option>`).join('');
 const draw=()=>{s.querySelector('#imap').innerHTML=IMPF.map(([k,n,hint,req])=>`<label for="im_${k}">${n}${req?'':' <span class="mute">(optional)</span>'}</label><select id="im_${k}" data-im="${k}">${opts(k,req)}</select>${k==='amt2'||k==='sh'||k==='payer'?`<div class="note" style="margin-top:2px">${hint}</div>`:''}`).join('');
  s.querySelectorAll('[data-im]').forEach(x=>x.onchange=()=>{map[x.dataset.im]=+x.value;prev()});prev()};
 const prev=()=>{const rs=impRows(rows.slice(hi+1,hi+4),map);s.querySelector('#iprev').innerHTML='<b>So wird gelesen</b>'+(rs.length?rs.map(r=>`<div class="kv"><span>${r.date?deDay(r.date):'<span class="over">Datum?</span>'} · ${esc((r.payee||r.purpose||'').slice(0,34))}</span><span class="num" style="color:${r.kind==='in'?'var(--ok)':'var(--ink)'}">${isFinite(r.amt)?(r.kind==='in'?'+':'−')+eur(r.amt,2):'<span class="over">Betrag?</span>'}</span></div>`).join(''):'<p class="mute" style="margin:0">Keine Zeilen.</p>')};
 draw();
 s.querySelector('#ihead').onchange=e=>{hi=Math.max(0,Math.min(rows.length-1,(+e.target.value||1)-1));map=impGuess(head());draw()};
 const ts=s.querySelector('#itpl');if(ts)ts.onchange=()=>{const t=S.impTpl[+ts.value];map=t?{...t.map}:impGuess(head());s.querySelector('#itname').value=t?t.name:'';draw()};
 const td=s.querySelector('#itdel');if(td)td.onclick=()=>{const i=+ts.value;if(!ts.value){toast('Erst eine Vorlage auswählen');return}if(!td.dataset.sure){td.dataset.sure=1;td.style.color='var(--coral)';toast('Zum Löschen der Vorlage noch einmal tippen');return}S.impTpl.splice(i,1);save();s.remove();mapSheet(F)};
 s.querySelector('#inext').onclick=()=>{if(map.date<0||map.amt<0){toast('Bitte Datum und Betrag zuordnen');return}
  const list=impRows(rows.slice(hi+1),map).filter(r=>r.date&&isFinite(r.amt)&&r.amt>0);if(!list.length){toast('Keine gültigen Buchungen gefunden. Prüf die Zuordnung.');return}
  const nm=s.querySelector('#itname').value.trim();if(nm){const t=S.impTpl.find(t=>t.name===nm||t.sig===sig(head()));if(t)Object.assign(t,{name:nm,sig:sig(head()),map:{...map}});else S.impTpl.push({name:nm,sig:sig(head()),map:{...map}});save()}
  s.remove();impPreview(list,F.name)}})}
function impRows(rows,m){const g=(r,k)=>m[k]>=0?(r[m[k]]||''):'';return rows.map(r=>{let v=deNum(g(r,'amt'));const v2=m.amt2>=0?deNum(g(r,'amt2')):NaN;let kind;
 if(m.amt2>=0){if(isFinite(v2)&&v2!==0&&(!isFinite(v)||v===0)){kind='in';v=Math.abs(v2)}else{kind='out';v=Math.abs(v)}}
 else{kind=v<0?'out':'in';const sh=g(r,'sh').trim().toUpperCase();if(sh){kind=sh.startsWith('S')?'out':'in'}v=Math.abs(v)}
 return{date:deDate(g(r,'date')),amt:Math.round(v*100)/100,kind,payee:(kind==='in'&&m.payer>=0&&g(r,'payer').trim()?g(r,'payer'):g(r,'payee')).replace(/\s+/g,' ').trim(),purpose:g(r,'purpose').replace(/\s+/g,' ').trim()}})}
function impPreview(list,file){list.forEach(r=>{r.cat=impSuggest(r);r.flags=impFlags(r);r.on=!r.flags.length});let only=false;
 const s=sheet(`<h2 style="margin-top:0">Vorschau</h2><p class="mute" style="margin-top:0" id="ipn"></p>
 <div class="chips" style="margin-bottom:10px"><button class="chip" data-if="0" aria-pressed="true">Alle</button><button class="chip" data-if="1" aria-pressed="false">Nur mit Hinweis (${list.filter(r=>r.flags.length).length})</button><button class="chip" id="iall">Alle an/aus</button></div>
 <div id="irows"></div><p class="note">Zeilen mit Hinweis sind abgewählt. Importierte Buchungen bringen keine Tages-XP, zählen aber für Badges und Monatswerte.</p><button class="btn full" id="igo" style="position:sticky;bottom:0"></button>`,s=>{
 const cnt=()=>{const n=list.filter(r=>r.on).length;s.querySelector('#ipn').textContent=list.length+' Buchungen erkannt · '+n+' ausgewählt';const b=s.querySelector('#igo');b.textContent=n?n+' Buchungen importieren':'Nichts ausgewählt';b.disabled=!n};
 const draw=()=>{s.querySelector('#irows').innerHTML=list.map((r,i)=>only&&!r.flags.length?'':`<div class="impr${r.on?'':' off'}"><input type="checkbox" data-ion="${i}" ${r.on?'checked':''} aria-label="Importieren"><div class="sp"><div class="row" style="gap:8px"><span class="sp"><b>${esc((r.payee||r.purpose||'Ohne Text').slice(0,40))}</b><span class="mute" style="display:block;font-size:13px">${deDay(r.date)}${r.payee&&r.purpose?' · '+esc(r.purpose.slice(0,60)):''}</span></span><b class="num" style="color:${r.kind==='in'?'var(--ok)':'var(--ink)'}">${r.kind==='in'?'+':'−'}${eur(r.amt,2)}</b></div>
  ${r.flags.map(([k,t])=>`<div class="iflag ${k}">${esc(t)}</div>`).join('')}<select data-icat="${i}" aria-label="Kategorie">${(r.kind==='in'?S.incCats:S.cats).map(c=>`<option value="${esc(c.id)}" ${c.id===r.cat?'selected':''}>${esc(c.name)}</option>`).join('')}</select></div></div>`).join('');cnt()};
 draw();
 s.addEventListener('change',e=>{const t=e.target;if(t.dataset.ion){const r=list[+t.dataset.ion];r.on=t.checked;t.closest('.impr').classList.toggle('off',!r.on);cnt()}if(t.dataset.icat){list[+t.dataset.icat].cat=t.value}});
 s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.if){only=b.dataset.if==='1';s.querySelectorAll('[data-if]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()}
  if(b.id==='iall'){const v=!list.every(r=>r.on);list.forEach(r=>r.on=v);draw()}
  if(b.id==='igo'){const id='imp'+Date.now(),sel=list.filter(r=>r.on),ts=Date.now();
   sel.forEach((r,i)=>{S.tx.push({id:id+'_'+i,amt:r.amt,cat:r.cat,kind:r.kind,note:(r.payee||r.purpose).slice(0,60),merch:r.payee.slice(0,60),memo:r.purpose.slice(0,140),date:r.date,ts:ts+i,imp:id});
    const k=impKey(r.payee||r.purpose);if(k)S.impRules[k]={cat:r.cat,kind:r.kind}});
   const keys=Object.keys(S.impRules);if(keys.length>800)keys.slice(0,keys.length-800).forEach(k=>delete S.impRules[k]);
   S.imports.push({id,at:ts,file:String(file).slice(0,80),n:sel.length});if(S.imports.length>20)S.imports=S.imports.slice(-20);save();s.remove();render();
   toast(sel.length+' Buchungen importiert',()=>undoImport(id,true))}})})}
function undoImport(id,quiet){const im=S.imports.find(x=>x.id===id);if(!im)return;const go=async()=>{await snapshot('undo');S.tx=S.tx.filter(t=>t.imp!==id);S.imports=S.imports.filter(x=>x.id!==id);save();render();toast('Import rückgängig gemacht')};
 if(quiet){go();return}
 sheet(`<h2 style="margin-top:0">Import rückgängig machen?</h2><p class="mute">${im.n} Buchungen aus „${esc(im.file)}“ vom ${new Date(im.at).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})} werden gelöscht. Was du danach selbst eingetragen hast, bleibt.</p><div class="grid2"><button class="btn alt" data-x>Abbrechen</button><button class="btn" id="uok" style="background:var(--coral)">Löschen</button></div>`,s=>{s.querySelector('[data-x]').onclick=()=>s.remove();s.querySelector('#uok').onclick=()=>{s.remove();go()}})}
function ocrSettingsHtml(){return `<h2>Belegerkennung</h2><div class="card"><p class="mute" style="margin:0 0 10px">Belege werden direkt auf deinem Gerät gelesen, ohne Internet und ohne dass Fotos das Gerät verlassen. Beim ersten Scan lädt die App dafür einmalig ca. 5 MB.</p>
 <div class="row" style="flex-wrap:wrap"><button class="btn sm ${ocrCached()?'alt':''}" id="ocrpre">${ocrCached()?'Offline verfügbar · erneut prüfen':'Belegerkennung offline verfügbar machen'}</button></div><div class="note" id="ocrst" role="status"></div></div>`}
document.addEventListener('click',async e=>{const b=e.target.closest('#ocrpre');if(!b)return;const st=document.getElementById('ocrst');b.disabled=true;
 try{await ocrPrefetch(m=>{st.textContent=ocrStatus(m)});st.textContent='Fertig. Belege werden jetzt auch offline erkannt.';b.textContent='Offline verfügbar · erneut prüfen';b.classList.add('alt')}
 catch(err){st.textContent=navigator.onLine?'Das Laden ist fehlgeschlagen. Bitte später noch einmal versuchen.':'Dafür brauchst du einmal eine Internetverbindung.'}b.disabled=false});
function ioSettingsHtml(){const li=S.imports[S.imports.length-1];return `<h2>Import &amp; Export</h2><div class="card"><div class="row" style="flex-wrap:wrap"><button class="btn sm" data-io="imp">Kontoauszug (CSV) importieren</button><button class="btn sm alt" data-io="exp">Exportieren (CSV/PDF)</button></div>
 ${li?`<div class="kv reg" style="margin-top:10px"><span class="sp">Letzter Import<span class="mute" style="display:block;font-size:13px">${li.n} Buchungen · ${esc(li.file)} · ${new Date(li.at).toLocaleDateString('de-DE')}</span></span><button class="btn sm alt" data-io="undo">Rückgängig</button></div>`:''}
 ${S.impTpl.length?`<p class="note">Gespeicherte Vorlagen: ${S.impTpl.map(t=>esc(t.name)).join(', ')}</p>`:''}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-io]');if(!b)return;const k=b.dataset.io;b.closest('.sheet')?.remove();
 if(k==='imp')pickCsv();if(k==='exp')exportSheet();if(k==='undo'){const li=S.imports[S.imports.length-1];if(li)undoImport(li.id)}});

/* ---------- Tags ----------
   S.tags=[{id,name,color,created}], Buchung: t.tags=[tagId,…]. Kategorie bleibt unabhängig davon. */
const TAGCOL=['#2346ff','#ff8a00','#0fb58f','#8a5cff','#e83a8f','#00a6d6','#c9a100','#e83a2a','#0f9d6a','#5b6280'];
const tagById=id=>S.tags.find(g=>g.id===id);
const tagUse=()=>{const u={};S.tx.forEach(t=>(t.tags||[]).forEach(g=>u[g]=(u[g]||0)+1));return u};
const tagClean=s=>String(s||'').replace(/^#+/,'').replace(/[\s,;#<>"'&]+/g,'').slice(0,30);
function tagNew(name){const n=tagClean(name);if(!n)return null;const ex=S.tags.find(g=>g.name.toLowerCase()===n.toLowerCase());if(ex)return ex.id;
 const g={id:'tg'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:n,color:TAGCOL[S.tags.length%TAGCOL.length],created:today()};S.tags.push(g);return g.id}
const tagChip=(g,rm)=>g?`<span class="tagc" style="--tc:${esc(g.color)}">#${esc(g.name)}${rm?`<button type="button" data-tgrm="${esc(g.id)}" aria-label="Tag ${esc(g.name)} entfernen">×</button>`:''}</span>`:'';
const tagChips=t=>(t.tags||[]).length?`<span class="tagl">${t.tags.map(id=>tagChip(tagById(id))).join('')}</span>`:'';
/* Vorschläge: Tags früherer Buchungen beim selben Händler bzw. mit derselben Notiz */
function tagSuggest(text){const k=impKey(text);if(!k)return[];const cnt={};S.tx.forEach(t=>{if(!(t.tags||[]).length)return;if(impKey(t.merch||'')===k||impKey(t.note||'')===k)t.tags.forEach(g=>cnt[g]=(cnt[g]||0)+1)});
 return Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).filter(tagById).slice(0,4)}
/* Eingabefeld mit Autovervollständigung. sel = Array der gewählten Tag-IDs (wird verändert) */
function tagInput(el,sel,o={}){let q='';
 const drawSug=()=>{const w=el.querySelector('.tagsgw');if(!w)return;const sug=(o.suggest?o.suggest():[]).filter(id=>!sel.includes(id)&&tagById(id)),key=sug.join();if(w.dataset.k===key)return;w.dataset.k=key;
  w.innerHTML=sug.length?`<div class="tagsg"><span class="mute">Vorschlag:</span>${sug.map(id=>{const g=tagById(id);return `<button type="button" class="tagc" style="--tc:${esc(g.color)}" data-tgadd="${esc(id)}">+ #${esc(g.name)}</button>`}).join('')}</div>`:''};
 const draw=()=>{
  el.innerHTML=`<div class="tagin">${sel.map(id=>tagChip(tagById(id),true)).join('')}<input type="text" placeholder="${sel.length?'':'#Tag eingeben, z. B. Urlaub2027'}" aria-label="Tag hinzufügen" autocomplete="off" autocapitalize="off" enterkeyhint="done" value="${esc(q)}"></div>
  <div class="tagdd" role="listbox"></div><div class="tagsgw"></div>`;drawSug();
  const i=el.querySelector('input');i.oninput=()=>{q=i.value;dd()};i.onkeydown=e=>{if((e.key==='Enter'||e.key===','||e.key===' ')&&tagClean(i.value)){e.preventDefault();pick()}else if(e.key==='Backspace'&&!i.value&&sel.length){sel.pop();ch();draw();el.querySelector('input').focus()}};
  i.onblur=()=>setTimeout(()=>{if(!el.contains(document.activeElement)&&tagClean(q)&&document.body.contains(el)){pick(true)}},180);dd()};
 const matches=()=>{const n=tagClean(q).toLowerCase(),u=tagUse();if(!n)return[];return S.tags.filter(g=>!sel.includes(g.id)&&g.name.toLowerCase().includes(n)).sort((a,b)=>(b.name.toLowerCase().startsWith(n)-a.name.toLowerCase().startsWith(n))||(u[b.id]||0)-(u[a.id]||0)).slice(0,6)};
 const dd=()=>{const box=el.querySelector('.tagdd'),n=tagClean(q),m=matches(),exact=S.tags.some(g=>g.name.toLowerCase()===n.toLowerCase());
  box.innerHTML=n?m.map(g=>`<button type="button" data-tgadd="${esc(g.id)}"><span class="dot" style="background:${esc(g.color)}"></span>#${esc(g.name)}</button>`).join('')+(exact?'':`<button type="button" data-tgnew="1"><b>+</b> „#${esc(n)}“ neu anlegen</button>`):''};
 const ch=()=>{o.onChange&&o.onChange(sel)};
 const pick=silent=>{const n=tagClean(q);if(!n)return;const m=S.tags.find(g=>g.name.toLowerCase()===n.toLowerCase());const id=m?m.id:tagNew(n);if(id&&!sel.includes(id))sel.push(id);q='';ch();draw();if(!silent)el.querySelector('input').focus()};
 el.onclick=e=>{const b=e.target.closest('button');if(!b){if(e.target.closest('.tagin'))el.querySelector('input').focus();return}e.stopPropagation();
  if(b.dataset.tgrm){sel.splice(sel.indexOf(b.dataset.tgrm),1);ch();draw();return}
  if(b.dataset.tgadd){if(!sel.includes(b.dataset.tgadd))sel.push(b.dataset.tgadd);q='';ch();draw();el.querySelector('input').focus();return}
  if(b.dataset.tgnew){pick()}};
 draw();return{refresh:drawSug}}

/* ---------- Buchung bearbeiten ----------
   Ändert Betrag, Typ, Kategorie, Datum, Notiz, Tags und Beleg. ts (Erfassungszeitpunkt, Grundlage der Tages-XP), id, imp, merch und memo bleiben unverändert.
   Belege: rc = per Foto erfasst (zählt für XP/Badges und bleibt), noimg = Foto entfernt, img = Foto nachträglich hinzugefügt (ohne XP). */
function txEditSheet(id){const t=S.tx.find(x=>x.id===id);if(!t)return;
 const E={kind:t.kind==='in'?'in':'out',cat:t.cat,tags:(t.tags||[]).slice(),rc:null,rcDel:false};// rc: neues Foto {url}, rcDel: Foto entfernen
 const had=hasImg(t);
 const s=sheet(`<h2 style="margin-top:0">Buchung bearbeiten</h2>
 ${t.imp||t.merch&&t.merch!==t.note||t.memo?`<p class="mute" style="margin:0 0 10px;font-size:14px">${t.imp?'Importiert':'Erfasst'} am ${t.ts?fmtD2(dkey(new Date(t.ts))):fmtD2(t.date)}${t.merch&&t.merch!==t.note?' · '+esc(t.merch):''}${t.memo?`<span style="display:block;font-size:13px">${esc(t.memo)}</span>`:''}</p>`:''}
 <div class="seg"><button class="chip" data-ek="out">Ausgabe</button><button class="chip" data-ek="in">Einnahme</button></div>
 <input class="amount" id="eamt" inputmode="decimal" placeholder="0,00 €" value="${(+t.amt).toFixed(2).replace('.',',')}" aria-label="Betrag in Euro" autocomplete="off">
 <label>Kategorie</label><div class="chips" id="ecats"></div>
 <div class="grid2"><div><label for="enote">Notiz</label><input id="enote" value="${esc(t.note||'')}" maxlength="60"></div><div><label for="edate">Datum</label><input id="edate" type="date" value="${esc(t.date)}"></div></div>
 <label>Tags <span class="mute">(optional)</span></label><div id="etg"></div>
 <label>Beleg</label><div id="erc"></div><input type="file" id="efile" accept="image/*,application/pdf" hidden>
 <button class="btn full" id="eok" style="margin-top:18px">Speichern</button>
 <button class="btn alt full" id="edel" style="margin-top:8px;color:var(--coral)">Buchung löschen</button>`,s=>{});
 const q=x=>s.querySelector(x);
 const drawKind=()=>{s.querySelectorAll('[data-ek]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ek===E.kind));const cs=E.kind==='in'?S.incCats:S.cats;
  if(!cs.some(c=>c.id===E.cat))E.cat=(E.kind==='in'?draft.icat:draft.cat);if(!cs.some(c=>c.id===E.cat))E.cat=cs[0].id;
  q('#ecats').innerHTML=cs.map(c=>`<button class="chip" type="button" data-ec="${esc(c.id)}" aria-pressed="${E.cat===c.id}">${ico(c.icon,c.color)}${esc(c.name)}</button>`).join('')};
 const drawRc=()=>{const show=E.rc?true:E.rcDel?false:had;
  q('#erc').innerHTML=`<div class="row" style="flex-wrap:wrap">${E.rc?`<span class="mute sp" style="font-size:14px">Neues Foto ausgewählt</span>`:E.rcDel?`<span class="mute sp" style="font-size:14px">Beleg wird beim Speichern entfernt</span>`:show?'':'<span class="mute sp" style="font-size:14px">Kein Beleg</span>'}
  ${show&&!E.rc?`<button class="btn sm alt" type="button" id="ercv">Ansehen</button>`:''}${E.rc?`<button class="btn sm alt" type="button" id="ercv2">Ansehen</button>`:''}
  <button class="btn sm alt" type="button" id="ercn">${show?'Ersetzen':'Hinzufügen'}</button>${show?`<button class="btn sm alt" type="button" id="ercx" style="color:var(--coral)">Entfernen</button>`:''}${E.rcDel||E.rc?`<button class="btn sm alt" type="button" id="ercu">Zurücksetzen</button>`:''}</div>`};
 drawKind();drawRc();
 tagInput(q('#etg'),E.tags,{suggest:()=>tagSuggest(q('#enote').value||t.merch||'')});
 s.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!s.contains(b))return;
  if(b.dataset.ek){E.kind=b.dataset.ek;drawKind();return}
  if(b.dataset.ec){E.cat=b.dataset.ec;s.querySelectorAll('[data-ec]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(b.id==='ercv'){showReceipt(t.id);return}
  if(b.id==='ercv2'){const v=sheet(`<h2 style="margin-top:0">Neuer Beleg</h2><img class="rimg" style="max-height:70vh" alt="Beleg" src="${E.rc.url}"><button class="btn full" data-x style="margin-top:14px">Schließen</button>`,v=>v.querySelector('[data-x]').onclick=()=>v.remove());return}
  if(b.id==='ercn'){q('#efile').click();return}
  if(b.id==='ercx'){E.rc=null;E.rcDel=true;drawRc();return}
  if(b.id==='ercu'){E.rc=null;E.rcDel=false;drawRc();return}});
 q('#efile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const box=q('#erc');box.innerHTML='<span class="mute" style="font-size:14px">Bild wird vorbereitet…</span>';
  try{let src=f;if(f.type==='application/pdf'||/\.pdf$/i.test(f.name))src=await pdfBlob(f);const r=await shrink(src,1100,230000);E.rc={url:r.url};E.rcDel=false}catch(err){toast('Die Datei konnte nicht geöffnet werden')}drawRc()};
 q('#eok').onclick=async()=>{const a=numIn(q('#eamt').value),d=q('#edate').value;
  if(!(a>0)){q('#eamt').focus();toast('Bitte einen Betrag eingeben');return}if(!/^\d{4}-\d{2}-\d{2}$/.test(d)){q('#edate').focus();toast('Bitte ein Datum wählen');return}
  const before=JSON.parse(JSON.stringify(t));let oldImg=null;
  if(E.rc||E.rcDel){if(had)oldImg=await getReceipt(t.id).catch(()=>null)}
  t.amt=Math.round(a*100)/100;t.date=d;t.cat=E.cat;t.note=q('#enote').value.trim().slice(0,60);
  if(E.kind==='in')t.kind='in';else if(t.kind==='in')t.kind='out';
  if(E.tags.length)t.tags=E.tags.slice();else delete t.tags;
  if(E.rc){await putReceipt(t.id,E.rc.url);if(t.rc)delete t.noimg;else t.img=1}
  else if(E.rcDel){await delReceipt(t.id);delete t.img;if(t.rc)t.noimg=1}
  save();s.remove();render();
  toast('Buchung gespeichert',async()=>{const i=S.tx.indexOf(t);if(i<0)return;Object.keys(t).forEach(k=>delete t[k]);Object.assign(t,before);
   if(E.rc||E.rcDel){if(oldImg)await putReceipt(t.id,oldImg);else await delReceipt(t.id)}save();render()})};
 q('#edel').onclick=()=>{const i=S.tx.indexOf(t);if(i<0)return;S.tx.splice(i,1);save();s.remove();render();toast('Buchung gelöscht',()=>{S.tx.splice(Math.min(i,S.tx.length),0,t);save();render()})}}
const txTagSheet=txEditSheet;

/* ---------- Buchungsliste mit Suche und Filtern ---------- */
let bQ='',bKind='all',bTags=[],bAny=false,bMax=150;
function txMatch(t){if(bKind!=='all'&&(bKind==='in')!==(t.kind==='in'))return false;
 if(bTags.length){const tg=t.tags||[];if(bAny?!bTags.some(g=>tg.includes(g)):!bTags.every(g=>tg.includes(g)))return false}
 if(bQ){const s=(t.note+' '+(t.merch||'')+' '+(t.memo||'')+' '+catOf(t).name+' '+tagNames(t).join(' ')).toLowerCase();if(!bQ.toLowerCase().split(/\s+/).every(w=>s.includes(w.replace(/^#/,''))))return false}return true}
function txRow(t){const c=catOf(t);return `<button class="tx txb" data-txed="${esc(t.id)}">${ico(c.icon,c.color)}<span class="sp"><span style="display:block">${esc(t.note||c.name)}</span><span class="mute" style="display:block">${esc(c.name)} · ${new Date(t.date+'T12:00').toLocaleDateString('de-DE',{day:'numeric',month:'short'})}${t.imp?' · importiert':''}${hasImg(t)?' · <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-1px" aria-label="mit Beleg">'+ICONS.receipt+'</svg>':''}</span>${tagChips(t)}</span>${t.kind==='in'?`<span class="num" style="color:var(--ok);font-weight:600">+${eur(t.amt,2)}</span>`:`<span class="num">${eur(t.amt,2)}</span>`}</button>`}
function txListHtml(){const all=S.tx.filter(txMatch).sort((a,b)=>b.date.localeCompare(a.date)||(b.ts||0)-(a.ts||0)),list=all.slice(0,bMax);
 const out=all.filter(t=>t.kind!=='in').reduce((a,t)=>a+t.amt,0),inn=all.filter(t=>t.kind==='in').reduce((a,t)=>a+t.amt,0);let m='';
 return `<div class="tiles"><div class="tile">Buchungen<b>${fmtN(all.length)}</b></div><div class="tile">Ausgaben<b>${eur(out)}</b></div><div class="tile">Einnahmen<b>${eur(inn)}</b></div></div>
 <div class="card">${list.length?list.map(t=>{const k=t.date.slice(0,7),h=k!==m?`<div class="mute" style="font-weight:700;margin:${m?'14px':'0'} 0 2px">${mName(k)}</div>`:'';m=k;return h+txRow(t)}).join(''):'<p class="mute" style="margin:0">Keine Buchungen für diesen Filter.</p>'}
 ${all.length>list.length?`<button class="btn alt full" id="bmore" style="margin-top:10px">Weitere ${Math.min(150,all.length-list.length)} anzeigen</button>`:''}</div>`}
V.buchungen=()=>`<h2>Buchungen</h2><input id="bq" type="search" placeholder="Suchen: Notiz, Händler, Kategorie, #Tag" value="${esc(bQ)}" aria-label="Buchungen durchsuchen" style="margin-bottom:10px">
 <div class="chips" style="margin-bottom:10px">${[['all','Alle'],['out','Ausgaben'],['in','Einnahmen']].map(([k,n])=>`<button class="chip" data-bk2="${k}" aria-pressed="${bKind===k}">${n}</button>`).join('')}</div>
 ${S.tags.length?`<div class="chips" style="margin-bottom:6px">${S.tags.map(g=>`<button class="chip" data-btag="${esc(g.id)}" aria-pressed="${bTags.includes(g.id)}"><span class="dot" style="background:${esc(g.color)}"></span>#${esc(g.name)}</button>`).join('')}</div>
 ${bTags.length>1?`<div class="chips" style="margin-bottom:10px"><button class="chip" data-bany="0" aria-pressed="${!bAny}">Alle gewählten Tags</button><button class="chip" data-bany="1" aria-pressed="${bAny}">Mindestens einer</button></div>`:''}`:''}
 <div id="blist" style="margin-top:8px">${txListHtml()}</div><p class="note">Tipp auf eine Buchung, um sie zu bearbeiten oder zu löschen.</p>`;
document.addEventListener('input',e=>{if(e.target.id==='bq'){bQ=e.target.value;bMax=150;const l=$('#blist');if(l)l.innerHTML=txListHtml()}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.txed){txEditSheet(d.txed);return}
 if(d.bk2){bKind=d.bk2;render();return}
 if(d.btag){const i=bTags.indexOf(d.btag);if(i<0)bTags.push(d.btag);else bTags.splice(i,1);render();return}
 if(d.bany!==undefined){bAny=d.bany==='1';render();return}
 if(b.id==='bmore'){bMax+=150;$('#blist').innerHTML=txListHtml();return}
 if(d.atag){const i=aTags.indexOf(d.atag);if(i<0)aTags.push(d.atag);else aTags.splice(i,1);render();return}
 if(d.tsel){const i=tSel.indexOf(d.tsel);if(i<0)tSel.push(d.tsel);else tSel.splice(i,1);render();return}
 if(d.tged){b.closest('.sheet')?.remove();tagEditSheet(d.tged);return}
 if(d.tgnewset){b.closest('.sheet')?.remove();tagEditSheet(null);return}});

/* ---------- Auswertung pro Tag ---------- */
let aTags=[],tSel=[];
function tagStats(ids){const tx=S.tx.filter(t=>ids.every(g=>(t.tags||[]).includes(g))).sort((a,b)=>b.date.localeCompare(a.date));
 const out=tx.filter(t=>t.kind!=='in'),inn=tx.filter(t=>t.kind==='in'),so=out.reduce((a,t)=>a+t.amt,0),si=inn.reduce((a,t)=>a+t.amt,0);
 const per={};out.forEach(t=>per[t.cat]=(per[t.cat]||0)+t.amt);const cats=Object.entries(per).map(([id,v])=>{const c=S.cats.find(x=>x.id===id)||{name:'Sonstiges',color:'#5b6280',icon:'tag'};return{n:c.name,c:c.color,i:c.icon,v}}).sort((a,b)=>b.v-a.v);
 const mon={};out.forEach(t=>{const k=t.date.slice(0,7);mon[k]=(mon[k]||0)+t.amt});const ks=Object.keys(mon).sort();let months=[];
 if(ks.length){for(let k=ks[0];k<=ks[ks.length-1]&&months.length<36;k=mAdd(k,1))months.push({k,v:mon[k]||0});months=months.slice(-24)}
 return{tx,so,si,cats,months,from:tx.length?tx[tx.length-1].date:null,to:tx.length?tx[0].date:null}}
function tagsHtml(){if(!S.tags.length)return `<div class="card empty"><h2 style="margin-top:0">Noch keine Tags</h2><p class="mute">Tags sind Stichwörter zusätzlich zur Kategorie, z. B. #Urlaub2027 oder #Auto. Vergib sie beim Eintragen oder in der Buchungsliste. Hier siehst du dann, was dich ein Tag insgesamt gekostet hat.</p><button class="btn" data-go="eintragen">Buchung eintragen</button></div>`;
 const u=tagUse(),sel=tSel.filter(tagById);
 let h=`<p class="mute" style="margin-top:0">Wähle einen oder mehrere Tags. Bei mehreren zählen nur Buchungen, die alle gewählten Tags haben.</p><div class="chips" style="margin-bottom:12px">${S.tags.slice().sort((a,b)=>(u[b.id]||0)-(u[a.id]||0)).map(g=>`<button class="chip" data-tsel="${esc(g.id)}" aria-pressed="${sel.includes(g.id)}"><span class="dot" style="background:${esc(g.color)}"></span>#${esc(g.name)} <span style="opacity:.65">${u[g.id]||0}</span></button>`).join('')}</div>`;
 if(!sel.length){const rows=S.tags.map(g=>({g,s:tagStats([g.id])})).sort((a,b)=>b.s.so-a.s.so),mx=Math.max(1,...rows.map(r=>r.s.so));
  return h+`<div class="card"><b>Ausgaben pro Tag (gesamt)</b>${rows.map(({g,s})=>`<button class="leg full" data-tsel="${esc(g.id)}" style="background:none;border:0;font:inherit;color:inherit;text-align:left;display:block;padding:8px 0"><span class="row"><span class="sp">${tagChip(g)} <span class="mute" style="font-size:13px">${s.tx.length} Buchungen</span></span><b class="num">${eur(s.so)}</b></span><span class="meter" style="display:block"><i style="width:${s.so/mx*100}%;background:${esc(g.color)}"></i></span></button>`).join('')}</div>`}
 const s=tagStats(sel),mx=Math.max(1,...s.months.map(x=>x.v)),col=sel.length===1?tagById(sel[0]).color:'var(--blue)';
 return h+`<div class="result"><small>${sel.map(id=>'#'+esc(tagById(id).name)).join(' + ')} hat dich insgesamt gekostet</small><div class="big">${eur(s.so,2)}</div>
  <div class="sub"><span><b>${s.tx.length}</b> Buchungen</span>${s.si?`<span>Einnahmen <b>+${eur(s.si,2)}</b></span><span>Netto <b>${eur(s.so-s.si,2)}</b></span>`:''}${s.from?`<span>${fmtD2(s.from)} – ${fmtD2(s.to)}</span>`:''}</div></div>
  ${s.months.length>1?`<div class="card tipbox"><b>Ausgaben pro Monat</b><div class="gb" style="height:140px"><div class="gl"><span>${eur(mx)}</span></div>${s.months.map(x=>`<div class="m" data-tip="${mName(x.k)}: ${eur(x.v,2)}"><span style="height:${x.v/mx*100}%;background:${esc(col)};width:min(22px,70%)"></span></div>`).join('')}</div><div class="ml">${s.months.map((x,i)=>`<span>${s.months.length>8&&i%2?'':MN[+x.k.slice(5,7)-1]}</span>`).join('')}</div><div class="tipline mute">Tipp auf einen Monat für den Betrag.</div></div>`:''}
  ${s.cats.length?`<div class="card"><b>Nach Kategorie</b>${s.cats.map(x=>`<div class="leg">${ico(x.i,x.c)}<span class="sp">${esc(x.n)}</span><span class="num">${eur(x.v,2)}</span><span class="mute num" style="width:40px">${Math.round(x.v/(s.so||1)*100)} %</span></div>`).join('')}</div>`:''}
  <div class="card"><b>Buchungen</b>${s.tx.slice(0,100).map(txRow).join('')||'<p class="mute">Keine Buchungen mit dieser Kombination.</p>'}${s.tx.length>100?`<p class="note">Die ersten 100 von ${s.tx.length}. Alle findest du in der Buchungsliste.</p>`:''}</div>`}

/* ---------- Tag-Verwaltung (Einstellungen) ---------- */
function tagSettingsHtml(){const u=tagUse();return `<h2>Tags</h2><div class="card">${S.tags.length?S.tags.map(g=>`<button class="kv reg full" data-tged="${esc(g.id)}" style="background:none;border:0;border-bottom:1px solid var(--line);font:inherit;color:inherit;cursor:pointer;text-align:left"><span class="sp">${tagChip(g)}</span><span class="mute">${u[g.id]||0} Buchungen</span><span aria-hidden="true" style="font-size:20px;margin-left:6px">›</span></button>`).join(''):'<p class="mute" style="margin:0">Noch keine Tags. Lege sie beim Eintragen an oder hier.</p>'}
 <button class="addrow" data-tgnewset="1"><span class="mini plus" aria-hidden="true">+</span>Tag anlegen</button></div>`}
function tagEditSheet(id){const g=id?tagById(id):{name:'',color:TAGCOL[S.tags.length%TAGCOL.length]};if(!g)return;const n=id?tagUse()[id]||0:0;let col=g.color;
 sheet(`<h2 style="margin-top:0">${id?'Tag bearbeiten':'Neuer Tag'}</h2><label for="tgn">Name</label><input id="tgn" value="${esc(g.name)}" maxlength="30" placeholder="z. B. Urlaub2027">
 <label>Farbe</label><div class="sw">${[...new Set([...TAGCOL,...SWATCH])].map(c=>`<button type="button" style="background:${c}" data-tgc="${c}" aria-pressed="${c===col}" aria-label="Farbe ${c}"></button>`).join('')}<label class="tgcol" title="Eigene Farbe"><input type="color" id="tgcc" value="${esc(col)}" aria-label="Eigene Farbe"></label></div>
 <button class="btn full" id="tgok" style="margin-top:16px">Speichern</button>
 ${id?`<h2>Zusammenführen</h2><p class="mute" style="margin-top:0">Alle ${n} Buchungen mit #${esc(g.name)} bekommen stattdessen den gewählten Tag. #${esc(g.name)} wird danach entfernt.</p>${S.tags.length>1?`<div class="row"><select id="tgm">${S.tags.filter(x=>x.id!==id).map(x=>`<option value="${esc(x.id)}">#${esc(x.name)}</option>`).join('')}</select><button class="btn sm alt" id="tgmg">Zusammenführen</button></div>`:'<p class="mute">Dafür brauchst du mindestens zwei Tags.</p>'}
 <h2>Löschen</h2><button class="btn sm alt" id="tgdel" style="color:var(--coral)">Tag löschen</button>`:''}`,s=>{
 s.addEventListener('click',e=>{const b=e.target.closest('[data-tgc]');if(!b)return;col=b.dataset.tgc;s.querySelector('#tgcc').value=col;s.querySelectorAll('[data-tgc]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 s.querySelector('#tgcc').oninput=e=>{col=e.target.value;s.querySelectorAll('[data-tgc]').forEach(x=>x.setAttribute('aria-pressed','false'))};
 const back=()=>{s.remove();render();settings()};
 s.querySelector('#tgok').onclick=()=>{const nm=tagClean(s.querySelector('#tgn').value);if(!nm){toast('Bitte einen Namen eingeben');return}
  const dup=S.tags.find(x=>x.id!==id&&x.name.toLowerCase()===nm.toLowerCase());if(dup){toast('#'+nm+' gibt es schon. Zum Vereinen nutze „Zusammenführen“.');return}
  if(id){g.name=nm;g.color=col}else S.tags.push({id:'tg'+Date.now().toString(36),name:nm,color:col,created:today()});save();back()};
 const mg=s.querySelector('#tgmg');if(mg)mg.onclick=()=>{const to=s.querySelector('#tgm').value,tg=tagById(to);if(!mg.dataset.sure){mg.dataset.sure=1;mg.textContent='Wirklich in #'+tg.name+' zusammenführen?';mg.style.color='var(--coral)';return}
  S.tx.forEach(t=>{if((t.tags||[]).includes(id)){t.tags=[...new Set(t.tags.map(x=>x===id?to:x))]}});S.tags=S.tags.filter(x=>x.id!==id);save();toast('#'+g.name+' in #'+tg.name+' zusammengeführt');back()};
 const dl=s.querySelector('#tgdel');if(dl)dl.onclick=()=>{if(!dl.dataset.sure){dl.dataset.sure=1;dl.textContent=n?'Wirklich löschen? Der Tag wird von '+n+' Buchungen entfernt.':'Wirklich löschen?';return}
  S.tx.forEach(t=>{if(t.tags){t.tags=t.tags.filter(x=>x!==id);if(!t.tags.length)delete t.tags}});S.tags=S.tags.filter(x=>x.id!==id);bTags=bTags.filter(x=>x!==id);aTags=aTags.filter(x=>x!==id);tSel=tSel.filter(x=>x!==id);save();toast('Tag gelöscht');back()}})}
let tagBoxI=null;
function mountTagBox(){const el=$('#tagbox');if(!el)return;draft.tags=draft.tags||[];tagBoxI=tagInput(el,draft.tags,{suggest:()=>tagSuggest(($('#note')||{}).value||'')})}
document.addEventListener('change',e=>{if(e.target.id==='note'&&$('#tagbox')&&tagBoxI){draft.note=e.target.value;tagBoxI.refresh()}});

/* ---------- Monatsbericht ----------
   Wird bei jedem Aufruf frisch aus den Daten berechnet (repData). Gespeichert wird nur S.rep {seen:{JJJJ-MM:Datum},note:'JJJJ-MM'}. */
const mEndD=m=>dkey(new Date(+m.slice(0,4),+m.slice(5,7),0));
function repMonths(){const now=today().slice(0,7),ms=[...new Set(S.tx.map(t=>t.date.slice(0,7)))].filter(m=>m<now).sort().reverse();return ms}
function monthSums(m){const t=S.tx.filter(x=>x.date.slice(0,7)===m);if(!t.length)return null;const vin=t.filter(x=>x.kind==='in').reduce((a,x)=>a+x.amt,0),vout=t.filter(x=>x.kind!=='in').reduce((a,x)=>a+x.amt,0);
 const inn=incFor(m)+vin,out=fixFor(m)+vout;return{inn,out,sal:inn-out,rate:inn>0?(inn-out)/inn*100:null,vout}}
const pctCh=(a,b)=>b?(a-b)/Math.abs(b)*100:null;
const txKey=t=>impKey(t.merch||t.note||'');
function repData(m){const a=m+'-01',b=mEndD(m),pm=mAdd(m,-1),cur=monthSums(m);if(!cur)return null;const prev=monthSums(pm);
 const hist=[];for(let k=1;k<=12;k++){const x=monthSums(mAdd(m,-k));if(x)hist.push(x)}const avg=hist.length?{inn:hist.reduce((s,x)=>s+x.inn,0)/hist.length,out:hist.reduce((s,x)=>s+x.out,0)/hist.length,sal:hist.reduce((s,x)=>s+x.sal,0)/hist.length,rate:hist.filter(x=>x.rate!==null).reduce((s,x,i,arr)=>s+x.rate/arr.length,0)}:null;
 const tx=S.tx.filter(t=>t.date>=a&&t.date<=b),out=tx.filter(t=>t.kind!=='in'),st=statsRange(a,b,[]),slices=st.slices('out');
 const per=(list,id)=>list.filter(t=>t.cat===id).reduce((s,t)=>s+t.amt,0),ptx=S.tx.filter(t=>t.date.slice(0,7)===pm&&t.kind!=='in');
 /* Auffälligkeiten */
 const notes=[];S.cats.forEach(c=>{const x=per(out,c.id),y=per(ptx,c.id);if(y>=20&&x>0){const p=pctCh(x,y);if(p>=30&&x-y>=25)notes.push({t:'up',s:c.name+' +'+Math.round(p)+' % ggü. Vormonat ('+eur(x)+' statt '+eur(y)+')'});else if(p<=-30&&y-x>=25)notes.push({t:'down',s:c.name+' '+Math.round(p)+' % ggü. Vormonat. Stark!'})}});
 const fixN=S.fix.map(f=>impKey(f.name));const seenBefore=new Set(S.tx.filter(t=>t.date<mAdd(m,-1)+'-01').map(txKey));const rec=new Map();
 out.forEach(t=>{const k=txKey(t);if(!k||rec.has(k)||fixN.some(f=>f&&k.includes(f)))return;const p=ptx.find(x=>txKey(x)===k&&Math.abs(x.amt-t.amt)<=t.amt*.05);if(p&&!seenBefore.has(k))rec.set(k,t)});
 rec.forEach(t=>notes.push({t:'rec',s:'Neue wiederkehrende Zahlung erkannt: '+(t.merch||t.note)+' ('+eur(t.amt,2)+' im Monat). Als Fixkosten eintragen?'}));
 if(hist.length>=3&&cur.rate!==null&&hist.every(x=>x.rate===null||cur.rate>x.rate))notes.push({t:'down',s:'Beste Sparquote seit mindestens '+hist.length+' Monaten.'});
 const big=out.slice().sort((x,y)=>y.amt-x.amt).slice(0,5);
 const bud=S.cats.filter(c=>c.budget>0).map(c=>({c,sp:per(out,c.id)}));
 const tg={};out.forEach(t=>(t.tags||[]).forEach(g=>tg[g]=(tg[g]||0)+t.amt));const tags=Object.entries(tg).map(([id,v])=>({g:tagById(id),v})).filter(x=>x.g).sort((x,y)=>y.v-x.v);
 /* Vermögen */
 const hasNW=[...S.assets,...S.liabs].some(x=>x.hist.some(h=>h.d<=b)),pe=mEndD(pm),aS=S.assets.reduce((s,x)=>s+valAt(x,pe),0),aE=S.assets.reduce((s,x)=>s+valAt(x,b),0),lS=S.liabs.reduce((s,x)=>s+valAt(x,pe),0),lE=S.liabs.reduce((s,x)=>s+valAt(x,b),0);
 /* Missionen, Bosse, Gamification */
 const ms=[];S.goals.forEach(g=>{const dep=mDeps(g).filter(d=>d.date>=a&&d.date<=b).reduce((s,d)=>s+d.amt,0),mst=Object.entries(g.ms||{}).filter(([k,x])=>x&&x.d>=a&&x.d<=b).map(([k])=>k),done=g.doneAt&&g.doneAt>=a&&g.doneAt<=b;
  if(dep>0||mst.length||done)ms.push({g,dep,mst,done})});
 const won=bossesWon().filter(w=>w.d>=a&&w.d<=b),mb=S.boss.month[m],mbc=mb&&S.cats.find(c=>c.id===mb.cat);
 const r=G||compute(),xp=r.log.filter(x=>x.d>=a&&x.d<=b).reduce((s,x)=>s+x.xp,0),xpEnd=r.log.filter(x=>x.d<=b).reduce((s,x)=>s+x.xp,0),xpStart=xpEnd-xp;
 const badges=BADGES.filter(x=>S.badges[x.id]&&S.badges[x.id]>=a&&S.badges[x.id]<=b);
 const days=[...new Set(S.days)].filter(d=>d>=a&&d<=b).sort();let run=0,best=0,pd=null;days.forEach(d=>{run=pd&&mAddDay(pd)===d?run+1:1;pd=d;best=Math.max(best,run)});
 return{m,a,b,cur,prev,avg,hist:hist.length,slices,big,notes,bud,tags,nw:hasNW?{s:aS-lS,e:aE-lE,aS,aE,lS,lE}:null,ms,won,mb,mbc,xp,rkS:rankOf(xpStart).i,rkE:rankOf(xpEnd).i,xpEnd,badges,days:days.length,best,n:tx.length}}
function repFazit(R){const c=R.cur,out=[],mn=MNL[+R.m.slice(5,7)-1];
 if(c.sal>=0)out.push(`Im ${mn} hast du ${eur(c.sal)} mehr eingenommen als ausgegeben${c.rate!==null?', das ist eine Sparquote von '+Math.round(c.rate)+' %':''}.`);
 else out.push(`Im ${mn} hast du ${eur(-c.sal)} mehr ausgegeben als eingenommen. Das passiert, wichtig ist, dass du es siehst.`);
 if(R.prev){const d=c.out-R.prev.out;if(Math.abs(d)>=20)out.push(d<0?`Deine Ausgaben lagen ${eur(-d)} unter dem Vormonat.`:`Deine Ausgaben lagen ${eur(d)} über dem Vormonat${R.notes.find(n=>n.t==='up')?', vor allem bei '+R.notes.find(n=>n.t==='up').s.split(' +')[0]:''}.`)}
 const ok=R.bud.filter(x=>x.sp<=x.c.budget).length;if(R.bud.length)out.push(ok===R.bud.length?'Alle Budgets eingehalten, stark!':`${ok} von ${R.bud.length} Budgets eingehalten.`);
 out.push(R.badges.length?`Dazu ${R.xp} XP und ${R.badges.length} neue${R.badges.length>1?'':'s'} Badge${R.badges.length>1?'s':''}. Weiter so!`:R.xp?`Dafür gab es ${R.xp} XP. Weiter so!`:'Nächsten Monat holst du dir wieder XP.');
 return out.slice(0,3).join(' ')}
const arrow=(a,b,good,pp)=>{if(b===null||b===undefined||!isFinite(a)||!isFinite(b))return '<span class="mute">–</span>';const p=pp?a-b:Math.abs(b)>0?(a-b)/Math.abs(b)*100:0,up=a>b,ok=good==='up'?up:!up,u=pp?' Pp':' %';if(Math.abs(a-b)<.5)return '<span class="mute">= 0'+u+'</span>';
 return `<span style="color:${ok?'var(--ok)':'var(--coral)'};white-space:nowrap">${up?'▲':'▼'} ${Math.abs(p)>=999?'>999':Math.round(Math.abs(p))}${u}</span>`};
let repSel=null;
V.bericht=()=>{const ms=repMonths();if(!ms.length)return `<h2>Monatsbericht</h2><div class="card empty"><p class="mute">Sobald ein Monat mit Buchungen abgeschlossen ist, erscheint hier dein Bericht.</p><button class="btn" data-go="auswertung">Zur Auswertung</button></div>`;
 if(!repSel||!ms.includes(repSel))repSel=ms[0];const R=repData(repSel);if(!S.rep.seen[repSel]){S.rep.seen[repSel]=today();save()}
 const c=R.cur,row=(n,v,vp,va,good,f,pp)=>`<div class="rrow"><span>${n}</span><b class="num">${f(v)}</b><span class="num">${R.prev?arrow(v,vp,good,pp):'<span class="mute">–</span>'}</span><span class="num">${R.avg?arrow(v,va,good,pp):'<span class="mute">–</span>'}</span></div>`;
 const tot=R.slices.reduce((s,x)=>s+x.v,0);
 return `<div class="row"><h2 class="sp">Monatsbericht</h2><button class="btn sm alt" data-go="auswertung">Zurück</button></div>
 <label for="repm">Monat</label><select id="repm" style="margin-bottom:12px">${ms.map(m=>`<option value="${m}" ${m===repSel?'selected':''}>${mName(m)}${S.rep.seen[m]?'':' · neu'}</option>`).join('')}</select>
 <div class="result"><small>${mName(R.m)} · ${R.n} Buchungen</small><div class="big">${c.sal<0?'−':'+'}${eur(Math.abs(c.sal))}</div><div class="sub"><span>Saldo${c.rate!==null?' · Sparquote <b>'+Math.round(c.rate)+' %</b>':''}</span></div><p style="margin:10px 0 0;font-size:15px;line-height:1.45">${esc(repFazit(R))}</p></div>
 <div class="card"><div class="rrow rh"><span></span><span>Betrag</span><span>Vormonat</span><span>Ø 12 Mon.</span></div>
 ${row('Einnahmen',c.inn,R.prev&&R.prev.inn,R.avg&&R.avg.inn,'up',v=>eur(v))}${row('Ausgaben',c.out,R.prev&&R.prev.out,R.avg&&R.avg.out,'down',v=>eur(v))}${row('Saldo',c.sal,R.prev&&R.prev.sal,R.avg&&R.avg.sal,'up',v=>(v<0?'−':'')+eur(Math.abs(v)))}
 ${c.rate!==null?row('Sparquote',c.rate,R.prev&&R.prev.rate,R.avg&&R.avg.rate,'up',v=>Math.round(v)+' %',1):''}
 <p class="note" style="margin-bottom:0">${R.avg?'Pp = Prozentpunkte. Durchschnitt aus '+R.hist+' Monat'+(R.hist>1?'en':'')+' mit Buchungen davor.':'Für Vergleiche fehlen noch frühere Monate.'}</p></div>
 ${R.notes.length?`<h2>Auffälligkeiten</h2><div class="card">${R.notes.map(n=>`<div class="amp"><i style="background:${n.t==='up'?'var(--coral)':n.t==='rec'?'var(--blue)':'var(--ok)'}"></i><span>${esc(n.s)}</span></div>`).join('')}</div>`:''}
 <h2>Ausgaben nach Kategorie</h2><div class="card tipbox">${tot?`<div class="donut">${donut(R.slices)}<div>${R.slices.slice(0,5).map(x=>`<div class="leg" data-tip="${esc(x.n)}: ${eur(x.v)} · ${Math.round(x.v/tot*100)} %">${ico(x.i,x.c)}<span class="sp">${esc(x.n)}</span><span class="num">${eur(x.v)}</span></div>`).join('')}</div></div><div class="tipline mute">Top 5 der ${R.slices.length} Bereiche. Tipp auf ein Segment für Details.</div>`:'<p class="mute">Keine Ausgaben.</p>'}</div>
 ${R.big.length?`<h2>Größte Einzelausgaben</h2><div class="card">${R.big.map(txRow).join('')}</div>`:''}
 ${R.bud.length?`<h2>Budgets</h2><div class="card">${R.bud.map(({c:k,sp})=>`<div class="cat"><div class="row">${ico(k.icon,k.color,30)}<span class="sp">${esc(k.name)}</span><span class="num ${sp>k.budget?'over':''}">${sp>k.budget?eur(sp-k.budget)+' drüber':'eingehalten'}</span></div><div class="meter"><i style="width:${Math.min(100,sp/k.budget*100)}%;background:${sp>k.budget?'var(--coral)':esc(k.color)}"></i></div><div class="mute num" style="text-align:left">${eur(sp)} von ${eur(k.budget)}</div></div>`).join('')}</div>`:''}
 ${R.tags.length?`<h2>Tags</h2><div class="card">${R.tags.map(x=>`<div class="kv"><span>${tagChip(x.g)}</span><b class="num">${eur(x.v,2)}</b></div>`).join('')}</div>`:''}
 ${R.nw?`<h2>Vermögen</h2><div class="card"><div class="kv"><span>Nettovermögen Monatsanfang</span><span class="num">${eur(R.nw.s)}</span></div><div class="kv"><span>Nettovermögen Monatsende</span><b class="num">${eur(R.nw.e)}</b></div>
  <div class="kv"><span>Veränderung</span><b class="num" style="color:${R.nw.e>=R.nw.s?'var(--ok)':'var(--coral)'}">${R.nw.e>=R.nw.s?'+':'−'}${eur(Math.abs(R.nw.e-R.nw.s))}</b></div><div class="kv"><span>Investments & Vermögenswerte</span><span class="num">${R.nw.aE>=R.nw.aS?'+':'−'}${eur(Math.abs(R.nw.aE-R.nw.aS))}</span></div><div class="kv"><span>Verbindlichkeiten</span><span class="num">${R.nw.lE<=R.nw.lS?'−':'+'}${eur(Math.abs(R.nw.lE-R.nw.lS))}</span></div></div>`:''}
 ${R.ms.length?`<h2>Missionen</h2><div class="card">${R.ms.map(x=>`<div class="kv"><span>${esc(x.g.name)}${x.mst.length?`<span class="mute" style="display:block;font-size:13px">Meilenstein ${x.mst.join(', ')} % erreicht</span>`:''}${x.done?'<span style="display:block;font-size:13px;color:var(--ok);font-weight:700">Mission erfüllt!</span>':''}</span><span class="num">${x.dep?'+'+eur(x.dep):''}</span></div>`).join('')}</div>`:''}
 ${R.won.length||R.mb?`<h2>Bosse</h2><div class="card">${R.mb&&R.mbc&&R.mb.st!=='offer'&&R.mb.st!=='expired'?`<div class="kv"><span>Monats-Boss ${esc(monthName(R.mbc))}</span><b style="color:${R.mb.st==='won'?'var(--ok)':R.mb.st==='lost'?'var(--coral)':'var(--ink)'}">${R.mb.st==='won'?'besiegt':R.mb.st==='lost'?'entkommen':'läuft'}</b></div>`:''}${R.won.map(w=>`<div class="kv"><span>${esc(w.n)}</span><b style="color:var(--ok)">besiegt · +${w.xp} XP</b></div>`).join('')}${!R.won.length&&(!R.mb||R.mb.st==='offer'||R.mb.st==='expired')?'<p class="mute" style="margin:0">Kein Boss-Kampf in diesem Monat.</p>':''}</div>`:''}
 <h2>Level & Badges</h2><div class="card"><div class="kv"><span>Gesammelte XP</span><b class="num" style="color:var(--ok)">+${fmtN(R.xp)}</b></div><div class="kv"><span>Rang</span><span>${R.rkE>R.rkS?esc(RANKS[R.rkS][0])+' → <b>'+esc(RANKS[R.rkE][0])+'</b>':esc(RANKS[R.rkE][0])}</span></div>
  <div class="kv"><span>Tracking-Tage</span><span class="num">${R.days} · längster Streak ${R.best}</span></div>${R.badges.length?`<div class="kv"><span>Neue Badges</span><span style="text-align:right">${R.badges.map(x=>esc(x.n)).join(', ')}</span></div>`:''}</div>
 <div class="grid2" style="margin-top:4px"><button class="btn" id="reppdf">Als PDF</button><button class="btn alt" id="repcp">Text kopieren</button></div><div class="note" id="repst" role="status"></div>`};
function repText(R){const c=R.cur;return `Mein Finanzbericht ${mName(R.m)}\nEinnahmen: ${eur(c.inn)}\nAusgaben: ${eur(c.out)}\nSaldo: ${c.sal<0?'-':'+'}${eur(Math.abs(c.sal))}${c.rate!==null?'\nSparquote: '+Math.round(c.rate)+' %':''}\n\n${repFazit(R)}`}
async function repPdf(R){const c=R.cur,ch=(v,p)=>p===null||p===undefined||!isFinite(p)?'–':((v>=p?'+':'-')+Math.round(Math.abs(pctCh(v,p)||0))+' %');
 const blocks=[{p:repFazit(R)},{tiles:[['Einnahmen',eur(c.inn),'#0f9d6a'],['Ausgaben',eur(c.out),'#e83a2a'],['Saldo',(c.sal<0?'-':'+')+eur(Math.abs(c.sal))],['Sparquote',c.rate!==null?Math.round(c.rate)+' %':'–']]},
  {table:{head:['','Betrag','Vormonat','Ø 12 Monate'],align:['l','r','r','r'],rows:[['Einnahmen',eur(c.inn),ch(c.inn,R.prev&&R.prev.inn),ch(c.inn,R.avg&&R.avg.inn)],['Ausgaben',eur(c.out),ch(c.out,R.prev&&R.prev.out),ch(c.out,R.avg&&R.avg.out)],['Saldo',eur(c.sal),ch(c.sal,R.prev&&R.prev.sal),ch(c.sal,R.avg&&R.avg.sal)]]}}];
 if(R.notes.length)blocks.push({h:'Auffälligkeiten'},{kv:R.notes.map(n=>[n.s,''])});
 if(R.slices.length)blocks.push({h:'Ausgaben nach Kategorie'},{bars:R.slices.map(x=>({n:x.n,v:x.v,c:x.c}))});
 if(R.big.length)blocks.push({h:'Größte Einzelausgaben'},{table:{head:['Datum','Kategorie','Notiz','Betrag'],w:[24,40,82,32],align:['l','l','l','r'],rows:R.big.map(t=>[deDay(t.date),catOf(t).name,t.note||t.merch||'',eur(t.amt,2)])}});
 if(R.bud.length)blocks.push({h:'Budgets'},{table:{head:['Kategorie','Ausgegeben','Budget','Status'],align:['l','r','r','l'],rows:R.bud.map(({c:k,sp})=>[k.name,eur(sp,2),eur(k.budget),sp>k.budget?'überschritten':'eingehalten'])}});
 if(R.tags.length)blocks.push({h:'Tags'},{kv:R.tags.map(x=>['#'+x.g.name,eur(x.v,2)])});
 if(R.nw)blocks.push({h:'Vermögen'},{kv:[['Nettovermögen Monatsanfang',eur(R.nw.s)],['Nettovermögen Monatsende',eur(R.nw.e)],['Veränderung',(R.nw.e>=R.nw.s?'+':'-')+eur(Math.abs(R.nw.e-R.nw.s))],['Veränderung Verbindlichkeiten',(R.nw.lE<=R.nw.lS?'-':'+')+eur(Math.abs(R.nw.lE-R.nw.lS))]]});
 if(R.ms.length)blocks.push({h:'Missionen'},{kv:R.ms.map(x=>[x.g.name+(x.mst.length?' (Meilenstein '+x.mst.join(', ')+' %)':'')+(x.done?' – erfüllt!':''),x.dep?'+'+eur(x.dep):''])});
 if(R.won.length||(R.mb&&R.mbc&&/won|lost/.test(R.mb.st)))blocks.push({h:'Bosse'},{kv:[...(R.mb&&R.mbc&&/won|lost/.test(R.mb.st)?[['Monats-Boss '+monthName(R.mbc),R.mb.st==='won'?'besiegt':'entkommen']]:[]),...R.won.map(w=>[w.n,'besiegt, +'+w.xp+' XP'])]});
 blocks.push({h:'Level & Badges'},{kv:[['Gesammelte XP','+'+fmtN(R.xp)],['Rang',R.rkE>R.rkS?RANKS[R.rkS][0]+' -> '+RANKS[R.rkE][0]:RANKS[R.rkE][0]],['Tracking-Tage / längster Streak',R.days+' / '+R.best],...(R.badges.length?[['Neue Badges',R.badges.map(x=>x.n).join(', ')]]:[])]});
 return pdfMake('Monatsbericht '+mName(R.m),R.n+' Buchungen · erstellt aus deinen Daten',blocks)}
document.addEventListener('change',e=>{if(e.target.id==='repm'){repSel=e.target.value;render();window.scrollTo(0,0)}});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='reppdf'){const R=repData(repSel),st=$('#repst');b.disabled=true;st.textContent='PDF wird erstellt…';try{const how=await saveFile('Finanzbericht-'+R.m+'.pdf',await repPdf(R));st.textContent=how?'PDF gespeichert.':''}catch(err){st.textContent='Das PDF konnte nicht erstellt werden. Versuch es bitte noch einmal.'}b.disabled=false}
 if(b.id==='repcp'){try{await navigator.clipboard.writeText(repText(repData(repSel)));toast('Zusammenfassung kopiert, zum Teilen einfügen')}catch(err){toast('Kopieren wurde vom Browser blockiert')}}
 if(b.dataset.repgo){repSel=b.dataset.repgo;b.closest('.sheet,.rankup')?.remove();go('bericht')}});
function repCard(){const ms=repMonths();if(!ms.length)return '';const m=ms[0],nw=!S.rep.seen[m];
 return `<button class="card row full" data-repgo="${m}" style="border:0;font:inherit;color:inherit;text-align:left;cursor:pointer;margin-bottom:12px">${ico('receipt','#8a5cff',40)}<span class="sp"><b>Monatsbericht ${mName(m)}</b><span class="mute" style="display:block">${nw?'Neu · noch nicht angesehen':'Archiv mit '+ms.length+' Bericht'+(ms.length>1?'en':'')}</span></span>${nw?'<span class="tagc" style="--tc:var(--lime)">Neu</span>':''}<span aria-hidden="true" style="font-size:22px">›</span></button>`}
/* Hinweis am Monatsanfang: „Dein Novemberbericht ist da!“ */
function repCheck(){const ms=repMonths(),m=ms[0];if(!m||m!==mAdd(today().slice(0,7),-1)||S.rep.note===m||S.rep.seen[m])return;S.rep.note=m;save();
 bigMoment(()=>{ding('ms');const o=document.createElement('div');o.className='rankup';o.setAttribute('role','dialog');const R=repData(m);
  o.innerHTML=`<div style="width:110px;height:110px;border-radius:30px;background:#8a5cff;display:grid;place-items:center;box-shadow:0 0 40px rgba(212,255,58,.5)"><svg viewBox="0 0 24 24" width="62" height="62" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS.receipt}</svg></div>
  <h2 style="font-size:30px;margin:18px 0 6px">Dein ${MNL[+m.slice(5,7)-1]}bericht ist da!</h2><p style="opacity:.9;margin:0 0 6px">Saldo ${R.cur.sal<0?'−':'+'}${eur(Math.abs(R.cur.sal))}${R.xp?' · +'+fmtN(R.xp)+' XP gesammelt':''}</p><p style="opacity:.75;margin:0 0 18px;font-size:14px">Ansehen zählt für die Badges „Berichtsleser“ und „Analytiker“.</p>
  <button class="btn lime" data-repgo="${m}" style="min-width:220px">Bericht ansehen</button><button class="btn" style="background:none;margin-top:6px" data-x>Später</button>`;
  o.querySelector('[data-x]').onclick=()=>{o.remove();momentNext()};o.querySelector('[data-repgo]').addEventListener('click',()=>momentNext());document.body.append(o);confetti(o)})}

/* ---------- Finanzprognose ----------
   Reine Rechenfunktionen (fcMonthEnd, fcYear) bekommen alle Werte als Eingabe und greifen nicht auf S zu.
   fcInputs() sammelt die Eingaben aus den App-Daten. Zum Testen: window.Prognose = {monthEnd, year, inputs}. */
const dim=(y,m)=>new Date(y,m,0).getDate();
/* A) Monatsende. inp: {today, inc:[{name,amt,day}], fix:[{name,amt,day}], tx:[{date,amt,kind}] (nur aktueller Monat), avgDay, paceDay, plans:[{name,amt,kind}], bal:{v,d}|null}
   Ohne Kontostand startet der Monat bei 0 € – Ergebnis = „frei am Monatsende“. Mit Kontostand ab dessen Datum. */
function fcMonthEnd(inp){const t=inp.today,y=+t.slice(0,4),mo=+t.slice(5,7),D=dim(y,mo),td=+t.slice(8,10);
 const bal=inp.bal&&inp.bal.d&&inp.bal.d.slice(0,7)===t.slice(0,7)&&inp.bal.d<=t?inp.bal:null,b0=bal?+bal.d.slice(8,10):0;
 const flow=Array(D+2).fill(0),up=[],dd=x=>Math.min(D,Math.max(1,x.day||1));
 inp.inc.forEach(x=>{const d=dd(x);if(d>b0)flow[d]+=x.amt;if(d>td&&x.day)up.push({d,name:x.name,amt:x.amt,kind:'in'})});
 inp.fix.forEach(x=>{const d=dd(x);if(d>b0)flow[d]-=x.amt;if(d>td&&x.day)up.push({d,name:x.name,amt:x.amt,kind:'out'})});
 inp.tx.forEach(x=>{const d=+x.date.slice(8,10);if(d>b0&&d<=D)flow[d]+=x.kind==='in'?x.amt:-x.amt});
 const pd=Math.min(D,td+1);inp.plans.forEach(x=>{flow[pd]+=x.kind==='in'?x.amt:-x.amt;up.push({d:null,name:x.name,amt:x.amt,kind:x.kind,plan:true})});
 const left=D-td,run=(rate)=>{let v=bal?bal.v:0,low=null,atT=null;for(let d=b0+1;d<=D;d++){v+=flow[d];if(d>td)v-=rate;if(d===td)atT=v;if(d>=td&&v<0&&low===null)low=d}if(atT===null)atT=bal&&b0>=td?bal.v:v+(left*rate)-flow.slice(td+1).reduce((a,x)=>a+x,0);return{end:v,low,atT}};
 const base=run(inp.avgDay),fast=run(Math.max(inp.paceDay||0,inp.avgDay));
 const inc=inp.inc.reduce((a,x)=>a+x.amt,0),light=base.end<0||base.low!==null||fast.low!==null?'red':base.end<Math.max(50,inc*.1)?'yellow':'green';
 if(left>0&&inp.avgDay>0)up.push({d:null,name:'Variable Ausgaben (geschätzt, '+left+' Tag'+(left>1?'e':'')+')',amt:inp.avgDay*left,kind:'out',est:true});
 return{end:base.end,atToday:base.atT,low:base.low,fastEnd:fast.end,fastLow:fast.low,light,left,up:up.sort((a,b)=>(a.d||99)-(b.d||99)),withBal:!!bal}}
/* B) 12 Monate. inp: {month (aktueller Monat), start:{saved,nw}, inc, fix, incM/fixM:{JJJJ-MM:€} (optional, je Monat inkl. Intervall), varIn, varOut, plans:[{m,amt,kind,yearly,name}], liabs:[{name,bal,rate,zins}]}, scen:{inc:€/Monat, exp:% Ausgaben} */
function fcYear(inp,scen){scen=scen||{inc:0,exp:0};const pts=[],ends=[],L=inp.liabs.map(l=>({...l}));let saved=inp.start.saved,nw=inp.start.nw,freed=0;
 for(let i=1;i<=12;i++){const m=mAdd(inp.month,i);let princ=0;
  L.forEach(l=>{if(l.bal<=0.005||!(l.rate>0))return;const int=l.bal*(l.zins||0)/1200,p=Math.min(l.bal,Math.max(0,l.rate-int));l.bal-=p;princ+=p;if(l.bal<=0.005){l.bal=0;ends.push({m,name:l.name,rate:l.rate});l.free=m}});
  const pl=inp.plans.filter(p=>p.m===m||(p.yearly&&p.m<m&&p.m.slice(5)===m.slice(5))).reduce((a,p)=>a+(p.kind==='in'?p.amt:-p.amt),0);
  const iM=inp.incM&&inp.incM[m]!==undefined?inp.incM[m]:inp.inc,fM=inp.fixM&&inp.fixM[m]!==undefined?inp.fixM[m]:inp.fix;
  const net=iM+scen.inc+inp.varIn-(fM+inp.varOut)*(1+scen.exp/100)+freed+pl;
  L.forEach(l=>{if(l.free===m){freed+=l.rate;l.free=null}});
  saved+=net;nw+=net+princ;pts.push({m,saved,nw,net})}
 return{pts,ends}}
/* Eingaben aus den App-Daten */
function fcInputs(){const t=today(),ym=t.slice(0,7),done=[...new Set(S.tx.map(x=>x.date.slice(0,7)))].filter(m=>m<ym).sort().slice(-3);
 let days=0,vout=0,vin=0;done.forEach(m=>{days+=dim(+m.slice(0,4),+m.slice(5,7));S.tx.filter(x=>x.date.slice(0,7)===m).forEach(x=>{if(x.kind==='in')vin+=x.amt;else vout+=x.amt})});
 const cur=S.tx.filter(x=>x.date.slice(0,7)===ym&&x.date<=t),td=+t.slice(8,10),curOut=cur.filter(x=>x.kind!=='in').reduce((a,x)=>a+x.amt,0);
 const paceDay=td>=5?curOut/td:0,avgDay=days?vout/days:paceDay;
 const plansFor=m=>S.plans.filter(p=>p.m===m||(p.yearly&&p.m<m&&p.m.slice(5)===m.slice(5)));
 const nw=S.assets.reduce((a,x)=>a+val(x),0)-S.liabs.reduce((a,x)=>a+val(x),0);
 return{today:t,month:ym,nMonths:done.length,inc:S.incs.map(x=>({name:x.name,amt:regFor(x,ym),day:x.day||0})).filter(x=>x.amt>0),fix:S.fix.map(x=>({name:x.name,amt:regFor(x,ym),day:x.day||0})).filter(x=>x.amt>0),incM:Object.fromEntries([...Array(12)].map((_,i)=>{const k=mAdd(ym,i+1);return[k,incFor(k)]})),fixM:Object.fromEntries([...Array(12)].map((_,i)=>{const k=mAdd(ym,i+1);return[k,fixFor(k)]})),tx:cur.map(x=>({date:x.date,amt:x.amt,kind:x.kind})),
  avgDay,paceDay,plans:plansFor(ym),bal:S.fc.bal,nw,varOut:days?vout/days*30.44:curOut,varIn:days?vin/days*30.44:0,allPlans:S.plans,
  liabs:S.liabs.filter(l=>val(l)>0&&l.rate>0).map(l=>({name:l.name,bal:val(l),rate:l.rate,zins:l.zins||0}))}}
function fcAll(scen){const I=fcInputs(),me=fcMonthEnd(I),start={saved:me.end,nw:I.nw+(me.end-me.atToday)};
 const y=fcYear({month:I.month,start,inc:I.inc.reduce((a,x)=>a+x.amt,0),fix:I.fix.reduce((a,x)=>a+x.amt,0),incM:I.incM,fixM:I.fixM,varIn:I.varIn,varOut:I.varOut,plans:I.allPlans,liabs:I.liabs},scen);return{I,me,y,start}}
window.Prognose={monthEnd:fcMonthEnd,year:fcYear,inputs:fcInputs};
/* Für das Badge „Hellseher“: Prognose ab dem 10. eines Monats einmal festhalten (ohne Kontostand und Einmalzahlungen) */
function fcSnap(){try{const t=today(),ym=t.slice(0,7);if(+t.slice(8,10)<10||S.fc.snap[ym]||!S.tx.some(x=>x.date.slice(0,7)===ym))return;const I=fcInputs();I.bal=null;I.plans=[];S.fc.snap[ym]={p:Math.round(fcMonthEnd(I).end),d:t};save()}catch(e){}}
function fcHits(){const out={};Object.entries(S.fc.snap).forEach(([m,x])=>{if(m>=today().slice(0,7))return;const a=monthSums(m);if(a)out[m]=Math.abs(x.p-a.sal)<=Math.max(1,a.inn)*.05});return out}
function fcMetrics(){const h=fcHits(),ms=Object.keys(h).sort();let run=0,best=0,pm=null;ms.forEach(m=>{run=h[m]?(pm&&mAdd(pm,1)===m?run+1:1):0;pm=m;best=Math.max(best,run)});return{fcRun:best}}

/* ---------- Oberfläche ---------- */
const LIGHT={green:['var(--ok)','Alles im grünen Bereich'],yellow:['#e0a800','Es wird eng'],red:['var(--coral)','Achtung, es wird knapp']};
const sgn=v=>(v<0?'−':'')+eur(Math.abs(v));
function fcCard(){if(!S.tx.length&&!S.incs.some(x=>x.amt))return '';let r;try{r=fcAll().me}catch(e){return ''}const L=LIGHT[r.light];
 return `<button class="card row full" data-go="prognose" style="border:0;font:inherit;color:inherit;text-align:left;cursor:pointer;margin-bottom:12px"><span class="ampel" style="background:${L[0]}"></span><span class="sp"><span class="mute" style="display:block">Prognose${r.withBal?' Kontostand':''} am Monatsende</span><b style="font-size:20px">${sgn(r.end)}</b>${r.fastLow||r.low?`<span style="display:block;color:var(--coral);font-size:14px;font-weight:600">Mit deinem aktuellen Tempo wird es am ${r.low||r.fastLow}. knapp</span>`:''}</span><span aria-hidden="true" style="font-size:22px">›</span></button>`}
let fcScen={inc:0,exp:0};
function fcChart(base,scen){const P=[{k:'heute',saved:base.start.saved,nw:base.start.nw},...base.y.pts],Q=scen?[{saved:base.start.saved,nw:base.start.nw},...scen.y.pts]:null;
 const vals=[...P,...(Q||[])].flatMap(p=>[p.saved,p.nw]),lo=Math.min(0,...vals),hi=Math.max(1,...vals),rg=hi-lo||1,X=i=>i/(P.length-1)*100,Y=v=>100-(v-lo)/rg*100;
 const line=(arr,k)=>arr.map((p,i)=>X(i).toFixed(2)+','+Y(p[k]).toFixed(2)).join(' ');
 return `<div class="fcc"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lo<0?`<line x1="0" x2="100" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke"/>`:''}
  ${Q?`<polyline points="${line(P,'saved')}" fill="none" stroke="var(--blue)" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/><polyline points="${line(P,'nw')}" fill="none" stroke="var(--ok)" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`:''}
  <polyline points="${line(Q||P,'saved')}" fill="none" stroke="var(--blue)" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><polyline points="${line(Q||P,'nw')}" fill="none" stroke="var(--ok)" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>
  <span class="fcy" style="top:0">${eur(hi)}</span>${lo<0&&Y(0)>12&&Y(0)<85?`<span class="fcy" style="top:${Y(0)}%">0 €</span>`:''}<span class="fcy" style="bottom:0">${eur(lo)}</span>
  <div class="fcol">${(Q||P).map((p,i)=>`<span data-tip="${i?mName((p.m||P[i].m)):'Ende '+mName(today().slice(0,7))}: Erspartes ${sgn(p.saved)}, Nettovermögen ${sgn(p.nw)}${scen&&i?' (ohne Szenario: '+sgn(P[i].saved)+')':''}"></span>`).join('')}</div></div>
  <div class="ml">${P.map((p,i)=>`<span>${i===0?'jetzt':i%2?'':MN[+p.m.slice(5,7)-1]}</span>`).join('')}</div>
  <div class="legend"><span><span class="dot" style="display:inline-block;background:var(--blue)"></span> ${base.me.withBal?'Kontostand':'Erspartes ab heute'}</span><span><span class="dot" style="display:inline-block;background:var(--ok)"></span> Nettovermögen</span>${scen?'<span>gestrichelt: ohne Szenario</span>':''}</div>`}
function fcFire(base,scenOn){try{const b=fireIn(),r0=fireCalc(b);if(!scenOn)return r0.done?'Du hast deine FIRE-Zahl bereits erreicht.':r0.reached?`Finanzielle Freiheit voraussichtlich <b>${fYear(r0.months)}</b> (in ${fYM(r0.months)}).`:'Mit der aktuellen Sparrate ist die FIRE-Zahl nicht erreichbar.';
 const fx=fixAvg()+base.I.varOut,d=fcScen.inc-fx*fcScen.exp/100,r1=fireCalc(fireIn({save:b.save+d,exp:b.exp*(1+fcScen.exp/100)}));
 const y0=r0.reached?fYear(r0.months):null,y1=r1.done?'jetzt':r1.reached?fYear(r1.months):null;if(!y1)return 'Mit diesem Szenario ist die FIRE-Zahl nicht erreichbar.';
 const diff=y0&&y1!=='jetzt'?y0-y1:null;return `Finanzielle Freiheit: ${y0||'nie'} → <b>${y1}</b>${diff?` (${Math.abs(diff)} Jahr${Math.abs(diff)>1?'e':''} ${diff>0?'früher':'später'})`:''}`}catch(e){return ''}}
function fcScenHtml(base){const s=fcScen.inc||fcScen.exp?fcAll(fcScen):null,end=(s||base).y.pts[11],b=base.y.pts[11];
 return `${fcChart(base,s)}<div class="tiles" style="margin-top:12px"><div class="tile">${base.me.withBal?'Kontostand':'Erspartes'} in 12 Mon.<b>${sgn(end.saved)}</b></div><div class="tile">Nettovermögen<b>${sgn(end.nw)}</b></div><div class="tile">Pro Monat<b>${sgn(end.net)}</b></div></div>
 ${s?`<div class="hint">Szenario: nach 12 Monaten ${end.saved>=b.saved?'+':'−'}${eur(Math.abs(end.saved-b.saved))} ${end.saved>=b.saved?'mehr':'weniger'} als ohne.</div>`:''}<p class="mute" id="fcfire" style="margin:10px 0 0">${fcFire(base,!!s)}</p>`}
V.prognose=()=>{const B=fcAll(),I=B.I,me=B.me,L=LIGHT[me.light];
 const goals=S.goals.filter(g=>!g.doneAt&&g.target>0).map(g=>{const rem=g.target-gSaved(g),p=mPace(g);if(rem<=0)return{g,t:'Ziel erreicht – Mission wird gleich abgeschlossen'};if(p<=0)return{g,t:'Noch keine Einzahlungen in den letzten 3 Monaten, keine Schätzung'};
  const n=Math.ceil(rem/p),d=new Date();d.setMonth(d.getMonth()+n);const k=dkey(d).slice(0,7),late=g.due&&k>g.due.slice(0,7);return{g,t:`voraussichtlich im <b>${mName(k)}</b> erreicht${n>60?' (in über 5 Jahren)':''}${late?' <span class="over">– später als dein Zieldatum</span>':''}`,ok:!late}});
 return `<div class="row"><h2 class="sp">Prognose</h2><button class="btn sm alt" data-go="start">Zurück</button></div>
 <div class="warn"><b>Schätzung, keine Garantie.</b> Grundlage: deine Fixkosten, regelmäßigen Einnahmen und der Schnitt deiner variablen Ausgaben${I.nMonths?' aus '+I.nMonths+' Monat'+(I.nMonths>1?'en':''):''}.${I.nMonths<3?` <b>Noch wenig Daten</b> (${I.nMonths} von 3 Monaten), die Prognose wird mit der Zeit genauer.`:''}</div>
 <div class="result"><div class="row" style="gap:10px"><span class="ampel" style="background:${L[0]};box-shadow:0 0 0 3px rgba(255,255,255,.35)"></span><small class="sp">${L[1]}</small></div><small>Voraussichtlich ${me.withBal?'auf dem Konto':'verfügbar'} am Monatsende</small><div class="big">${sgn(me.end)}</div>
  <div class="sub"><span>Tempo diesen Monat <b>${eur(I.paceDay,0)}/Tag</b></span><span>Schnitt <b>${eur(I.avgDay,0)}/Tag</b></span></div>
  ${me.low||me.fastLow?`<p style="margin:10px 0 0;font-weight:700">Achtung: Mit deinem aktuellen Tempo wird es am ${me.low||me.fastLow}. knapp.</p>`:me.fastEnd<me.end-20?`<p style="margin:10px 0 0">Mit deinem aktuellen Tempo wären es nur ${sgn(me.fastEnd)}.</p>`:''}</div>
 <div class="card"><b>Bis Monatsende noch erwartet</b>${me.up.length?me.up.map(x=>`<div class="kv"><span>${x.d?x.d+'. · ':''}${esc(x.name)}${x.plan?' <span class="mute">(geplant)</span>':''}</span><span class="num" style="color:${x.kind==='in'?'var(--ok)':'var(--ink)'}">${x.kind==='in'?'+':'−'}${eur(x.amt,x.est?0:2)}</span></div>`).join(''):'<p class="mute" style="margin:6px 0 0">Nichts mehr offen.</p>'}
  ${I.fix.some(x=>!x.day)||I.inc.some(x=>!x.day)?'<p class="note">Trag unten die Tage ein, an denen Fixkosten und Einnahmen gebucht werden. Dann erkennt die Prognose, was noch kommt und wann es knapp wird.</p>':''}</div>
 <h2>Die nächsten 12 Monate</h2><div class="card tipbox" id="fcbox">${fcScenHtml(B)}<div class="tipline mute">Tipp auf einen Monat für die Werte.</div></div>
 ${B.y.ends.length||I.allPlans.length?`<div class="card">${B.y.ends.map(e=>`<div class="amp"><i style="background:var(--ok)"></i><span>Kredit <b>${esc(e.name)}</b> ist voraussichtlich im ${mName(e.m)} abbezahlt. Danach ${eur(e.rate)} mehr Spielraum pro Monat.</span></div>`).join('')}${I.allPlans.length?`<div class="amp"><i style="background:var(--blue)"></i><span>${I.allPlans.length} geplante Einmalzahlung${I.allPlans.length>1?'en sind':' ist'} eingerechnet.</span></div>`:''}</div>`:''}
 ${goals.length?`<h2>Missionen</h2><div class="card">${goals.map(x=>`<div class="kv"><span>${esc(x.g.name)}</span><span style="text-align:right;font-size:14px">${x.t}</span></div>`).join('')}</div>`:''}
 <h2>Was wäre wenn?</h2><div class="card"><label for="fsi">Einnahmen pro Monat: <b id="fsiv">${fcScen.inc>=0?'+':'−'}${eur(Math.abs(fcScen.inc))}</b></label><input type="range" id="fsi" min="-1000" max="1000" step="50" value="${fcScen.inc}" class="rng">
  <label for="fse">Ausgaben: <b id="fsev">${fcScen.exp>0?'+':''}${fcScen.exp} %</b></label><input type="range" id="fse" min="-30" max="30" step="5" value="${fcScen.exp}" class="rng">
  <div class="row" style="justify-content:space-between;margin-top:8px"><span class="note" style="margin:0">z. B. +200 € Nebeneinkommen oder −10 % Ausgaben</span><button class="btn sm alt" id="fsr">Zurücksetzen</button></div></div>
 <h2>Grundlagen</h2><div class="card"><b>Kontostand (optional)</b><p class="mute" style="margin:2px 0 8px">Mit deinem echten Kontostand rechnet die Prognose ab heute weiter, statt ab 0 € zum Monatsanfang.</p>
  <div class="row"><input id="fbal" inputmode="decimal" placeholder="z. B. 1.250,00" value="${S.fc.bal?String(S.fc.bal.v).replace('.',','):''}" aria-label="Kontostand in Euro"><button class="btn sm" id="fbalok">Übernehmen</button>${S.fc.bal?'<button class="del" id="fbaldel" aria-label="Kontostand entfernen">×</button>':''}</div>
  ${S.fc.bal?`<p class="note">Stand vom ${fmtD2(S.fc.bal.d)}${S.fc.bal.d.slice(0,7)!==I.month?'. Der Stand ist aus einem früheren Monat und wird nicht verwendet, bitte aktualisieren.':''}</p>`:''}</div>
 <div class="card"><b>Tage im Monat</b><p class="mute" style="margin:2px 0 8px">An welchem Tag wird gebucht? Leer = Monatsanfang.</p>
  ${[...S.incs.filter(regActive).map(x=>['inc',x.id,x,true]),...S.fix.filter(regActive).map(x=>['fix',x.id,x,false])].map(([k,i,x,inn])=>`<div class="kv reg"><span class="sp">${esc(x.name)}<span class="mute" style="display:block;font-size:13px">${inn?'+':'−'}${eur(x.amt,2)}</span></span><input class="dayin" type="number" min="1" max="31" inputmode="numeric" placeholder="Tag" value="${x.day||''}" data-fcd="${k}:${i}" aria-label="Tag für ${esc(x.name)}"></div>`).join('')||'<p class="mute" style="margin:0">Noch keine Fixkosten oder Einnahmen eingetragen.</p>'}</div>
 <div class="card"><b>Geplante Einmalzahlungen</b><p class="mute" style="margin:2px 0 8px">Z. B. Versicherung im Januar, Weihnachtsgeld im November.</p>
  ${S.plans.slice().sort((a,b)=>a.m.localeCompare(b.m)).map(p=>`<div class="kv reg"><span class="sp">${esc(p.name)}<span class="mute" style="display:block;font-size:13px">${mName(p.m)}${p.yearly?' · jährlich':''}</span></span><span class="num" style="color:${p.kind==='in'?'var(--ok)':'var(--ink)'}">${p.kind==='in'?'+':'−'}${eur(p.amt,2)}</span><button class="mini" data-fcpdel="${esc(p.id)}" aria-label="${esc(p.name)} entfernen">−</button></div>`).join('')}
  <button class="addrow" id="fcpadd"><span class="mini plus" aria-hidden="true">+</span>Einmalzahlung planen</button></div>`};
function fcRedraw(){const box=$('#fcbox');if(!box)return;box.innerHTML=fcScenHtml(fcAll())+'<div class="tipline mute">Tipp auf einen Monat für die Werte.</div>'}
document.addEventListener('input',e=>{const t=e.target;if(t.id==='fsi'||t.id==='fse'){fcScen={inc:+$('#fsi').value,exp:+$('#fse').value};$('#fsiv').textContent=(fcScen.inc>=0?'+':'−')+eur(Math.abs(fcScen.inc));$('#fsev').textContent=(fcScen.exp>0?'+':'')+fcScen.exp+' %';fcRedraw()}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.fcd){const [k,i]=t.dataset.fcd.split(':'),arr=k==='inc'?S.incs:S.fix,x=arr.find(y=>y.id===i);if(!x)return;const v=Math.round(+t.value);if(v>=1&&v<=31)x.day=v;else delete x.day;save();render()}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='fsr'){fcScen={inc:0,exp:0};render();return}
 if(b.id==='fbalok'){const raw=$('#fbal').value.trim();if(!raw){toast('Bitte einen Kontostand eingeben');return}const v=num(raw);S.fc.bal={v,d:today()};save();render();toast('Kontostand übernommen');return}
 if(b.id==='fbaldel'){S.fc.bal=null;save();render();return}
 if(b.dataset.fcpdel){S.plans=S.plans.filter(p=>p.id!==b.dataset.fcpdel);save();render();return}
 if(b.id==='fcpadd'){planSheet();return}});
function planSheet(){let kind='out',yearly=false;const ms=[];for(let i=0;i<=12;i++)ms.push(mAdd(today().slice(0,7),i));
 sheet(`<h2 style="margin-top:0">Einmalzahlung planen</h2><div class="seg"><button class="chip" data-pk="out" aria-pressed="true">Ausgabe</button><button class="chip" data-pk="in" aria-pressed="false">Einnahme</button></div>
 <label for="pn">Bezeichnung</label><input id="pn" maxlength="40" placeholder="z. B. Kfz-Versicherung"><div class="grid2"><div><label for="pa">Betrag (€)</label><input id="pa" inputmode="decimal"></div><div><label for="pm">Monat</label><select id="pm">${ms.map(m=>`<option value="${m}">${mName(m)}</option>`).join('')}</select></div></div>
 <div class="chips" style="margin-top:12px"><button class="chip" id="py" aria-pressed="false">Jedes Jahr wiederholen</button></div><button class="btn full" id="pok" style="margin-top:16px">Speichern</button>`,s=>{
 s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.pk){kind=b.dataset.pk;s.querySelectorAll('[data-pk]').forEach(x=>x.setAttribute('aria-pressed',x===b))}if(b.id==='py'){yearly=!yearly;b.setAttribute('aria-pressed',yearly)}
  if(b.id==='pok'){const n=s.querySelector('#pn').value.trim(),a=num(s.querySelector('#pa').value);if(!n){toast('Bitte eine Bezeichnung eingeben');return}if(a<=0){toast('Bitte einen Betrag eingeben');return}
   S.plans.push({id:'p'+Date.now(),name:n.slice(0,40),amt:Math.round(a*100)/100,kind,m:s.querySelector('#pm').value,yearly});save();s.remove();render()}})})}

function picker(c,back){const pv=()=>`${ico(c.icon,c.color,56)}<b style="font-size:18px">${esc(c.name)}</b>`;
 sheet(`<h2 style="margin-top:0">Icon &amp; Farbe</h2><div class="row" id="pv" style="margin-bottom:14px">${pv()}</div>
 <div class="ipick">${pickIcons().map(k=>`<button data-ic="${k}" aria-pressed="${c.icon===k}" aria-label="${k}"><svg viewBox="0 0 24 24">${ICONS[k]}</svg></button>`).join('')}</div>
 <h2>Farbe</h2><div class="sw">${SWATCH.map(x=>`<button data-col="${x}" aria-pressed="${c.color===x}" style="background:${x}" aria-label="Farbe ${x}"></button>`).join('')}</div>
 <button class="btn full" data-ok style="margin-top:20px">Fertig</button>`,s=>{s.onclick=e=>{if(e.target===s){s.remove();back()}};
 s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.ic){c.icon=b.dataset.ic;s.querySelectorAll('[data-ic]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  if(b.dataset.col){c.color=b.dataset.col;s.querySelectorAll('[data-col]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  s.querySelector('#pv').innerHTML=pv();if(b.dataset.ok!==undefined){s.remove();back()}})})}
function demo(){const d=new Date();const day=n=>{const x=new Date(d);x.setDate(Math.max(1,d.getDate()-n));return dkey(x)};
 S.incs=[{name:'Gehalt',amt:2250},{name:'Nebenjob',amt:150}];S.fix=[{name:'Miete',amt:780},{name:'Handy',amt:15},{name:'Streaming',amt:13.99},{name:'Fitnessstudio',amt:29.9},{name:'Versicherungen',amt:42},{name:'Kfz-Versicherung',amt:480,intervall:'jaehrlich',due:+mAdd(curM(),2).slice(5,7)}];
 [...S.incs,...S.fix].forEach(x=>regNorm(x,mAdd(curM(),-6)));
 [[42.8,'c1','Wocheneinkauf',6],[12.5,'c2','Kino',5],[60,'c3','Tanken',4],[23.4,'c1','Bäcker & Markt',3],[39.99,'c4','Sneaker-Rabatt',2],[8.9,'c2','Döner mit Freunden',1],[18.2,'c1','Supermarkt',0]]
 .forEach(([a,c,n,o],i)=>S.tx.push({id:'t'+Date.now()+i,amt:a,cat:c,note:n,date:day(o),ts:Date.now()+i}));
 for(let k=1;k<=5;k++){const x=new Date(d.getFullYear(),d.getMonth()-k,12),dd=dkey(x);[[310+k*17,'c1'],[95+k*21,'c2'],[110-k*6,'c3'],[60+k*13,'c4'],[25+k*5,'c5']].forEach(([a,c],j)=>S.tx.push({id:'h'+k+'_'+j,amt:a,cat:c,note:'',date:dd,ts:x.getTime()+j}));if(k%2)S.tx.push({id:'h'+k+'_in',amt:120+k*10,cat:'i1',kind:'in',note:'Nebenjob extra',date:dd,ts:x.getTime()+9})}
 S.tx.push({id:'t'+Date.now()+'x',amt:25,cat:'i2',kind:'in',note:'Pfandrückgabe',date:day(1),ts:Date.now()+9});
 const hd=k=>{const x=new Date(d.getFullYear(),d.getMonth()-k,1);return dkey(x)};
 [[0,'inv_boerse',[11800,12450,12100,13300,14020]],[0,'inv_tg',[1800,2100,2350,2600,2850]],[0,'inv_av',[8200,8350,8500,8650,8800]],[1,'lia_auto',[9600,9200,8800,8400,8000]]].forEach(([l,id,vs])=>{const it=(l?S.liabs:S.assets).find(x=>x.id===id);if(it)vs.forEach((v,i)=>addHist(it,i===4?today():hd(4-i),v))});
 const al=S.liabs.find(x=>x.id==='lia_auto');if(al){al.rate=420;al.zins=4.9}
 S.goals.push({id:'g'+Date.now(),name:'Notgroschen',target:5000,saved:0,rate:150,link:'inv_tg',created:today(),ms:{},icon:'shield',color:'#0fb58f',reward:'Ein Wochenende an der Ostsee'});S.calc.demo=true;save();toast('Beispieldaten geladen');render()}

/* ---------- PWA: Service Worker, Update-Hinweis, Installation ---------- */
let swReg=null,instEvt=null,reloading=false;
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function updBanner(){if(document.querySelector('.upd'))return;const e=document.createElement('div');e.className='upd';e.setAttribute('role','status');
 e.innerHTML='<span class="sp">Neue Version verfügbar</span><button class="btn sm lime" type="button">Jetzt neu laden</button><button class="del" type="button" aria-label="Später" style="color:inherit">×</button>';
 e.querySelector('.lime').onclick=async()=>{e.querySelector('.lime').disabled=true;if(wT)await flush();const w=swReg&&swReg.waiting;if(w)w.postMessage('skipWaiting');else location.reload()};
 e.querySelector('.del').onclick=()=>e.remove();document.body.append(e)}
function pwaInit(){
 if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{swReg=reg;const watch=w=>{if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)updBanner()})};
   if(reg.waiting&&navigator.serviceWorker.controller)updBanner();watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));
   document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')reg.update().catch(()=>{})})}).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading||!swReg)return;reloading=true;location.reload()})}
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEvt=e;if(cur==='start')render()});
 addEventListener('appinstalled',()=>{instEvt=null;try{localStorage.setItem('lvlfin_inst','done')}catch(e){}if(cur==='start')render()})}
function instCard(){if(isStandalone())return '';let st=null;try{st=localStorage.getItem('lvlfin_inst')}catch(e){}if(st==='done'||(st&&+st>Date.now()))return '';
 if(instEvt)return `<div class="card row" style="gap:12px;margin-bottom:12px"><img src="icons/icon-192.png" alt="" width="44" height="44" style="border-radius:12px;flex:none"><div class="sp"><b>App installieren</b><div class="mute">Startet wie eine normale App, auch offline.</div></div><div style="display:flex;flex-direction:column;gap:6px"><button class="btn sm" id="instGo">Installieren</button><button class="btn sm alt" id="instNo">Später</button></div></div>`;
 if(isIOS()&&/^https?:$/.test(location.protocol))return `<div class="card row" style="gap:12px;margin-bottom:12px;align-items:flex-start"><img src="icons/icon-192.png" alt="" width="44" height="44" style="border-radius:12px;flex:none"><div class="sp"><b>Als App auf dem Home-Bildschirm</b><div class="mute">Tippe in Safari unten auf <b>Teilen</b> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px" aria-label="Teilen-Symbol"><path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg> und dann auf <b>„Zum Home-Bildschirm“</b>.</div></div><button class="del" id="instNo" aria-label="Hinweis ausblenden">×</button></div>`;
 return ''}
document.addEventListener('click',async e=>{const b=e.target.closest('#instGo,#instNo');if(!b)return;
 if(b.id==='instGo'&&instEvt){instEvt.prompt();try{const r=await instEvt.userChoice;if(r&&r.outcome==='accepted')localStorage.setItem('lvlfin_inst','done')}catch(err){}instEvt=null;render();return}
 try{localStorage.setItem('lvlfin_inst',String(Date.now()+14*864e5))}catch(err){}render()});
function aboutHtml(){return `<h2>Über die App</h2><div class="card about"><div class="row" style="gap:12px"><img src="icons/icon-192.png" alt="" width="52" height="52" style="border-radius:14px;flex:none"><div class="sp"><b style="font-size:18px">${esc(APP_NAME)}</b><div class="mute">Version ${esc(APP_VERSION)}</div></div></div>
 <p style="margin:12px 0 4px">Deine Daten bleiben auf deinem Gerät. Es gibt kein Konto und keine Übertragung an einen Server.</p>
 <a href="datenschutz.html">Datenschutz ›</a><a href="impressum.html">Impressum ›</a>
 <p class="note">Verwendet: Schrift Outfit (SIL Open Font License 1.1), jsPDF (MIT), pdf.js (Apache 2.0), Tesseract.js (Apache 2.0).</p></div>`}

/* ---------- Start: erst laden (inkl. einmaliger Übernahme aus localStorage), dann rendern ---------- */
async function boot(){await store.init();let mig=null;try{mig=await store.migrateLS()}catch(e){}
 let raw=null;try{raw=await store.getState()}catch(e){}
 if(raw)S=migrate(Object.assign(fresh0(),raw));READY=true;
 loadCI();applyTheme();go(location.hash.slice(1)||'start');
 if(store.mode==='ls')setTimeout(()=>toast('Hinweis: Dieser Browser erlaubt keine Datenbank. Deine Daten liegen im kleinen Browser-Speicher (ca. 5 MB).'),800);
 else if(mig&&mig.fail)setTimeout(()=>toast('Einige ältere Daten konnten noch nicht übernommen werden. Sie bleiben erhalten, die App versucht es beim nächsten Start erneut.'),800);
 store.persist();pwaInit();setTimeout(dailySnapshot,1500);setTimeout(repCheck,2200);setTimeout(fcSnap,2600)}
if(lockGet())lockShow();boot();
}
