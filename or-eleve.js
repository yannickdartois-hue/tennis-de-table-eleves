/* =====================================================================
   or-eleve.js — « Partenaire en Or » dans l'appli élève (tennis de table, badminton)
   Recopié TEL QUEL dans tennis-de-table-eleves et badminton-eleves.
   Chargé après app.js et eleve-plus.js : <script src="or-eleve.js" data-act="tt|bad">.
   - L'onglet « Défis » n'apparaît que les séances choisies par le professeur
     (réglage transmis par le QR du jour, champ « po »), ou en démo.
   - Chaque élève du groupe note SES défis réussis : niveau + partenaire.
     Partenaire du même groupe et réciprocité : le défi est noté pour les deux.
   - Envoi avec la séance : un fichier « …_or.json » ou un QR « Défis or » (t:'O').
   ===================================================================== */
(function(){
'use strict';
const ACT=(document.currentScript&&document.currentScript.dataset.act)||'tt';
const O=window.EPSOr;if(!O)return;
const PREF=ACT==='bad'?'BDE':'TTE',APP=ACT==='bad'?'badminton-eleves':'tennis-de-table-eleves';
const enDemo=()=>typeof DEMO!=='undefined'&&DEMO;
const R=()=>O.reglage(ACT,S&&S.cfg&&S.cfg.po);
const liste=()=>((S&&S.cfg&&S.cfg.eleves)||[]).slice();
const pn=n=>O.esc(O.prenom(n));
function jour(n){S.po=S.po||{};return S.po[n==null?S.seance:n]||(S.po[n==null?S.seance:n]={})}
function defis(nom,n){const J=jour(n);return J[nom]||(J[nom]=[])}
const aDesDefis=n=>!!(S&&S.po&&S.po[n]&&Object.values(S.po[n]).some(L=>L&&L.length));
function actif(){
  if(!S||!S.eleves||!S.eleves.length)return false;
  if(enDemo()||aDesDefis(S.seance))return true;
  const po=S.cfg&&S.cfg.po;return !!(po&&Array.isArray(po.s)&&po.s.includes(S.seance));
}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* ---------- Écran ---------- */
function vue(){
  O.styles();
  const E=elv(),P=R(),L=defis(E.nom),nbClasse=liste().length||(S.eleves.length+1),max=O.maxDefis(P,nbClasse),b=O.bilan(P,L,0);
  const plein=L.length>=max;
  let h=`<h2 class="or-titre"><button type="button" class="or-logo" data-act="porimg" aria-label="Voir l’image en grand"><img src="img/partenaire-or.webp" alt=""></button>Partenaire en Or · séance ${S.seance}</h2>${typeof barreTourS==='function'?barreTourS():''}
  <div class="or-score"><div><b>${O.fr(b.pts)}</b><small>points</small></div><div><b>${b.nb}<small style="font-size:16px"> / ${max}</small></b><small>défis</small></div><div><b>${b.part}</b><small>partenaires</small></div></div>
  <section class="carte"><h3 style="margin-top:0">${plein?'Tous tes défis sont faits ! Bravo':'Défi réussi ? Touche le niveau'}</h3>
  <div class="or-niv">${P.n.map((x,i)=>`<button type="button" data-act="porniv" data-v="${i+1}" style="background:${O.COUL[i]}"${plein?' disabled':''}><i aria-hidden="true">${O.MED[i]}</i><span><b>${O.esc(x.nom)}</b><small>${O.esc(x.c)}</small></span><span class="pt">+${O.fr(x.pts)}</span></button>`).join('')}</div></section>
  <details class="carte"><summary><b>ℹ️ Objectif et consignes</b></summary>
  <p><b>Objectif :</b> réussir le défi avec le plus de camarades différents. Ton partenaire n’est pas un adversaire : vous réussissez ensemble.</p>
  <ul><li>${O.esc(P.regle)}</li><li>${O.esc(O.REJOUER[P.r])}.</li>${P.rc?'<li>Le défi réussi compte pour toi <b>et</b> pour ton partenaire.</li>':''}<li>${max} défis au plus aujourd’hui.</li></ul></details>`;
  h+=`<section class="carte"><h3 style="margin-top:0">Défis de ${pn(E.nom)}</h3>${L.length?`<ul class="or-liste">${L.map((d,i)=>`<li><span class="n">D${i+1}</span>${O.pastille(P,d.k)}<span>avec <b>${pn(d.p)}</b></span><button type="button" class="bt mini x" data-act="porsuppr" data-v="${O.esc(d.id)}" aria-label="Retirer le défi ${i+1}">✕</button></li>`).join('')}</ul>`:'<p class="small muted" style="margin:0">Aucun défi pour l’instant.</p>'}</section>`;
  return h+(typeof barreTourS==='function'?barreTourS(true):'');
}

/* Choix du partenaire (après le niveau) */
function choisirPartenaire(k){
  const E=elv(),P=R(),L=liste(),dispo=O.possibles(P,E.nom,L,defis(E.nom),k).sort((a,b)=>O.norm(O.prenom(a)).localeCompare(O.norm(O.prenom(b))));
  const x=P.n[k-1];
  fen(`<h3>${O.MED[k-1]} ${O.esc(x.nom)} réussi par ${pn(E.nom)} : avec qui ?</h3>
  ${L.length?(dispo.length?`<div class="or-part">${dispo.map(n=>`<button type="button" data-act="porok" data-k="${k}" data-v="${O.esc(n)}">${O.esc(n)}</button>`).join('')}</div>`
    :`<p>${pn(E.nom)} a déjà réussi ce niveau avec tous les autres. Choisis un autre niveau.</p>`)
   :`<label class="ch" for="por-txt">Prénom et nom du partenaire</label><input id="por-txt" type="text" autocomplete="off" placeholder="Prénom NOM"><div class="rangee" style="margin-top:10px"><button class="bt orange" type="button" data-act="porok" data-k="${k}" data-v="">Valider</button></div>`}
  <div class="rangee" style="margin-top:12px"><button class="bt" type="button" data-act="fermer">Annuler</button></div>`);
}
function noter(k,p){
  const E=elv(),P=R(),nbClasse=liste().length||(S.eleves.length+1),max=O.maxDefis(P,nbClasse);
  if(!p){toast('Choisis ton partenaire.');return}
  if(O.norm(p)===O.norm(E.nom)){toast('Ton partenaire est un autre élève.');return}
  const L=defis(E.nom);if(L.length>=max){toast('Tous tes défis sont faits.');return}
  const d={k,p,ts:Math.round(Date.now()/1000),id:uid()};L.push(d);
  let msg='+'+O.fr(O.ptsDe(P,k))+' · '+P.n[k-1].nom+' avec '+O.prenom(p);
  // partenaire du même groupe : le défi est noté pour lui aussi (même identifiant)
  const G=S.eleves.find(x=>O.norm(x.nom)===O.norm(p));
  if(P.rc&&G){const LG=defis(G.nom);if(LG.length<max&&!LG.some(y=>y.id===d.id)){LG.push({k,p:E.nom,ts:d.ts,id:d.id,m:1});msg+=' (noté aussi pour '+O.prenom(G.nom)+')'}}
  modif();sauver();fermer();rendre();toast(msg);try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}
}

/* ---------- Actions (chaînées avec celles de l'appli) ---------- */
const prec=window.EPLUS&&EPLUS.clic;
if(window.EPLUS)EPLUS.clic=async function(a,v,b,ev){
  if(a.slice(0,3)!=='por')return prec?prec(a,v,b,ev):false;
  if(!S)return true;
  switch(a){
    case 'porimg':fen(`<div style="text-align:center"><img src="img/partenaire-or.webp" alt="Partenaire en Or" style="width:min(80vw,320px);border-radius:22%"></div><div class="rangee" style="margin-top:12px;justify-content:center"><button class="bt" type="button" data-act="fermer">Fermer</button></div>`);return true;
    case 'porniv':choisirPartenaire(+v);return true;
    case 'porok':{let p=v;if(!p){const t=document.getElementById('por-txt');p=t?t.value.trim().replace(/\s+/g,' '):''}noter(+b.dataset.k,p);return true}
    case 'porsuppr':{const E=elv(),L=defis(E.nom),i=L.findIndex(d=>d.id===v);if(i<0)return true;const d=L[i];
      if(!confirm('Retirer le défi '+(i+1)+' ('+R().n[d.k-1].nom+' avec '+O.prenom(d.p)+') ?'))return true;
      L.splice(i,1);S.eleves.forEach(G=>{const LG=jour()[G.nom];if(LG){const j=LG.findIndex(y=>y.id===v);if(j>=0)LG.splice(j,1)}});
      modif();sauver();rendre();toast('Défi retiré.');return true}
  }
  return true;
};

/* ---------- Envoi ---------- */
function brut(n){const J=(S.po||{})[n]||{};return S.eleves.map(E=>[E.nom,(J[E.nom]||[]).map(d=>({k:d.k,p:d.p,ts:d.ts,id:d.id,m:d.m?1:0}))]).filter(x=>x[1].length)}
function fichiers(n){const G=brut(n);if(!G.length)return [];
  const P=R(),def={};G.forEach(([nom,L])=>def[nom]=L.map(d=>({niveau:d.k,nomNiveau:(P.n[d.k-1]||{}).nom,partenaire:d.p,ts:d.ts,id:d.id,miroir:d.m||undefined})));
  return [{nom:TTL.nomFichier(S.classe,'Or_'+(S.eleves.map(e=>O.prenom(e.nom)).join('-')||'tel'),n,'or'),o:{app:APP,version:typeof VERSION!=='undefined'?VERSION:'',type:'or',activite:O.PRESETS[ACT].nom,classe:S.classe,seance:n,date:today(),exportedAt:new Date().toISOString(),saisiPar:S.eleves.map(e=>e.nom).join(', '),reglage:O.compact(R()),defis:def}}];
}
async function qrs(n){const G=brut(n);if(!G.length)return [];const nb=G.reduce((s,x)=>s+x[1].length,0);
  return [{titre:'Partenaire en Or ('+nb+' défi'+(nb>1?'s':'')+')',txt:await chaineBrute({a:PREF,v:1,t:'O',c:S.classe,s:+n,d:today(),ts:Math.round(Date.now()/1000),g:G.map(([nom,L])=>[nom,L.map(d=>[d.k,d.p,d.ts,d.id,d.m])])})}]}

/* ---------- Mode d'emploi ---------- */
function aide(){const A=window.EPS_AIDE;if(!A||!A.publics||A._or)return;const p=A.publics.find(x=>x.id==='eleve')||A.publics[0];if(!p)return;A._or=1;
  p.chapitres.push({t:'🥇 Partenaire en Or (défis)',html:`<p style="text-align:center"><img src="img/partenaire-or.webp" alt="" width="96" height="96" style="border-radius:22%"></p><ul>
<li>Les jours où le professeur le prévoit, l’onglet <b>Défis</b> apparaît.</li>
<li>Avec un partenaire, réussissez un défi : <b>bronze</b>, <b>argent</b> ou <b>or</b>. Le critère est écrit sur chaque bouton.</li>
<li>Touchez le niveau réussi, puis le nom du partenaire. Le défi compte pour vous deux. Puis changez de partenaire.</li>
<li>Erreur ? ✕ à côté du défi. Les défis partent avec la séance (onglet Envoyer).</li></ul>`})}
window.addEventListener('load',aide);

window.PORE={actif,vue,fichiers,qrs};
})();
