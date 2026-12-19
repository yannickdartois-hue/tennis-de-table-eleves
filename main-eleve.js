/* main-eleve.js — 19/12/2026 : saisie à la main par le prof, pour un élève sans téléphone.
   L'appli s'ouvre DANS l'outil prof (cadre plein écran, même adresse ; ?main=1), réglée pour cet élève et cette séance.
   Carnet en mémoire, rien n'est enregistré sur l'appareil. « Terminer et envoyer » passe les QR de la séance
   directement à l'outil prof (aucun scan). Hors de l'outil prof, ce fichier ne fait rien. */
(function(){
const APPN=CLE==='tte-v1'?'tennis-de-table':'badminton';
const M=(()=>{try{return window.top!==window.self&&/[?&]main=1/.test(location.search)&&window.parent.EPS_MAIN&&window.parent.EPS_MAIN.app===APPN?window.parent.EPS_MAIN:null}catch(e){return null}})();
if(!M)return;
window.MAINP=M;
ecrireRoot=function(){};sauver=function(){};   /* rien n'est écrit sur l'appareil */
const o=M.qc||{},s=vide();s.classe=M.classe;
/* réglages de la classe comme si l'élève avait scanné le QR d'inscription (parcours, défis…) ; jamais l'envoi en ligne (gr) : tout passe par l'outil prof */
s.cfg={classe:M.classe,eleves:o.l&&o.l.length?o.l:(M.eleves&&M.eleves.length?M.eleves:[M.nom]),lien:'',k:o.k||''};
if(o.po)s.cfg.po=o.po;if(o.pa){s.cfg.pa=o.pa;if(o.pal)s.cfg.pal=o.pal;if(o.pp)s.cfg.pp=o.pp;if(o.h)s.cfg.h=o.h;if(o.atp)s.cfg.atp=o.atp;if(o.ap)s.cfg.atpPal=o.ap}
const E={id:uid(),nom:M.nom};s.eleves=[E];s.d[E.id]={};s.seance=Math.max(1,Math.min(NB_SEANCES,+M.seance||1));s.tab='seance';s.cur=0;
S=s;ACTIF=null;CLEF=null;DEMO=true;
const st=document.createElement('style');st.textContent='.eps-demo,.demo-bandeau{display:none!important}.main-bandeau{position:sticky;top:0;z-index:50;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;background:#c2410c;color:#fff;padding:10px 12px;border-radius:12px;margin:0 0 10px;font-size:17px}.main-bandeau .bt{min-height:44px}';
document.head.appendChild(st);
async function envoyer(){
  QRS=null;try{await montrerQR(0)}catch(e){}
  const L=(QRS||[]).map(q=>q.txt);fermer();
  if(!L.length)return toast('Rien à envoyer : la séance est vide.');
  M.recevoirTextes(L);
}
const r0=rendre;
rendre=function(){r0();const m=document.getElementById('main');if(!m||!S)return;
  m.insertAdjacentHTML('afterbegin',`<div class="main-bandeau"><span>✏️ <b>Saisie à la main par le prof</b> · ${esc(M.nom)} · séance ${S.seance}</span><span class="rangee" style="gap:6px;margin:0"><button type="button" class="bt mini" data-act="mainannul">Annuler</button><button type="button" class="bt mini noir" data-act="mainfin">✓ Terminer et envoyer</button></span></div>`)};
const c0=window.EPLUS&&EPLUS.clic;window.EPLUS=window.EPLUS||{};
EPLUS.clic=async function(a,v,b,ev){
  if(a==='mainfin'||a==='enligne'){await envoyer();return true}
  if(a==='mainannul'||a==='changer'||a==='demoQuitter'){if(confirm('Abandonner cette saisie à la main ?'))M.annuler();return true}
  if(a==='qr'||a==='montrerqr'){await envoyer();return true}
  return c0?c0(a,v,b,ev):false};
rendre();window.scrollTo(0,0);
})();
