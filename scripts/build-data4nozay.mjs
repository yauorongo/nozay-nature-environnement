// Régénère data4nozay.html depuis ../Data4Nozay/index.html aux couleurs NNE.
// Usage (depuis le dossier CLAUDE) : node NozayNatureEnvironnement/scripts/build-data4nozay.mjs Data4Nozay/index.html NozayNatureEnvironnement/data4nozay.html
import fs from 'fs';
const [src,out]=process.argv.slice(2);
let h=fs.readFileSync(src,'utf8');
const rep=(a,b,all=true)=>{const n=h.split(a).length-1;if(!n)throw new Error('missing: '+a.slice(0,60));h=all?h.split(a).join(b):h.replace(a,b);};
// palette
h=h.replace(/#000000/gi,'#1f4d2b').replace(/#000(?![0-9a-f])/gi,'#1f4d2b')
 .replace(/#f50500/gi,'#c8641e').replace(/#ff3b33/gi,'#d9772b').replace(/#f8564f/gi,'#cf6f2c')
 .replace(/#ffc900/gi,'#e3ad3c').replace(/#f7f7f7/gi,'#f3f8ef').replace(/#e3e3e3/gi,'#dfe8d8')
 .replace(/#aeaeae/gi,'#a9b8ab').replace(/#5e5e5e/gi,'#5b6b5f').replace(/#fafafa/gi,'#f8fbf5')
 .replace(/#fff0ef/gi,'#fbefe7').replace(/#ffe6e5/gi,'#f8e4d8').replace(/#fdd9d6/gi,'#f3d6c4')
 .replace(/#00a36e/gi,'#3d7a2a').replace(/#00613f/gi,'#1f4d2b').replace(/#e3f6ee/gi,'#e7f2df')
 .replace(/#0d0d0d/gi,'#0f2018');
// fonts
rep('family=Archivo:wdth,wght@100..125,300..800','family=Nunito:wght@700;800;900&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700');
h=h.split("'Instrument Sans'").join("'Nunito Sans'");h=h.split('"Archivo"').join('"Nunito"').split('"Instrument Sans"').join('"Nunito Sans"').replace('&family=Instrument+Sans:wght@400;600','');
rep('<title>Nozay PAR3 — Observatoire</title>','<title>Data Centers — un projet de Nozay Nature Environnement</title>');
h=h.replace(/<link rel="icon"[^>]*>/,'<link rel="icon" href="brand_assets/logo-hd.png" type="image/png">');
rep('</style>\n<script>new Mut',`/* NNE skin */
h1,h2{text-transform:none!important;letter-spacing:-.03em!important;font-variation-settings:"opsz" 144}
h1,h2,h3{font-weight:900;color:#1f4d2b}.d4hero h1,.d4hero h2{color:inherit}
.menu a,.tb-link,.brand small{font-family:"Nunito Sans",system-ui,sans-serif!important;font-weight:700;text-transform:none!important;font-size:14px!important;letter-spacing:0!important}
.nne-logo{width:48px;height:48px;display:grid;place-items:center;flex:none}.nne-logo img{width:48px;height:48px;object-fit:contain}
.brand b{font-size:19px!important;letter-spacing:-.02em}
.proto{background:#fff6dc;color:#6b4b0f;font:600 13px/1.4 "Nunito Sans",system-ui,sans-serif;text-align:center;padding:7px 16px}
.proto a{color:inherit}
.backhome{display:inline-flex;align-items:center;gap:6px}
</style>
<script>new Mut`,false);
// header
rep(`<span class="tb-note"><b>Site citoyen indépendant</b> · non affilié à Data4 ni à la mairie de Nozay</span>`,
`<span class="tb-note"><b>Data Centers</b> · un projet de <a href="index.html" style="color:inherit">Nozay Nature Environnement</a> · non affilié à Data4 ni à la mairie</span>`);
h=h.replace(/<a class="brand" href="#top"[\s\S]*?<\/a>/,`<a class="brand" href="index.html" aria-label="Nozay Nature Environnement, accueil"><span class="nne-logo"><img src="brand_assets/logo-hd.png" alt="Logo Nozay Nature Environnement"></span><span><b>Nozay Nature Environnement</b><small>Projet Data Centers</small></span></a>`);
rep('<div class="menu" id="menu">','<div class="menu" id="menu"><a class="backhome" href="index.html">← Association</a>');
rep('<header>','<div class="proto" role="note">Prototype proposé à Nozay Nature Environnement — en attente de validation par l\'association.</div>\n<header>');
// footer
rep(`<p><strong>Initiative citoyenne indépendante d'information</strong>`,`<p><strong>Data Centers, un projet de <a href="index.html">Nozay Nature Environnement</a>.</strong> Information citoyenne indépendante`);

// ===== Textes NNE (tracts de l'association) — mêmes blocs, même apparence =====
h=h.replace(/<title>[^<]*<\/title>/,'<title>Data Centers — Data centers DATA4 à Nozay : quels impacts ? · Nozay Nature Environnement</title>');
// Hero
rep('Observatoire citoyen · Nozay 91620</div>','Nozay Nature Environnement · Nozay 91620</div>');
rep('<h1 class="rv">Campus de data centers PAR3 <span>à Nozay</span></h1>','<h1 class="rv">Data centers DATA4 à Nozay <span>quels impacts sur notre santé ?</span></h1>');
rep(`<p class="lede rv">Data4 présente son campus de l'ancien site Nokia comme <q>le plus grand campus de data centers dédié à l'IA en France</q>. Ce site indépendant rassemble les chiffres publics et vous laisse simuler ce que vous entendrez chez vous.</p>`,
 `<p class="lede rv">Le campus DATA4 PAR3 est en construction sur l'ancien site Nokia, près des habitations et de la future ZAC du Verger. C'est une <q>installation industrielle classée pour la protection de l'environnement</q> (ICPE) : quels impacts sur notre santé, notre environnement et notre cadre de vie ? Simulez ce que vous entendrez chez vous.</p>`);
rep('<a class="btn-o" href="#projet">Le projet en chiffres','<a class="btn-o" href="#ecarts">Nos inquiétudes');
rep(`<ul class="facts rv"><li>127,5 MW IT</li><li>3 data centers</li><li>2 Md€</li><li>2027 → 2030</li><small>Puissance informatique et calendrier : dossier d'autorisation. Investissement : annonce Data4 du 16 mai 2025.</small></ul>`,
 `<ul class="facts rv"><li>87 groupes électrogènes</li><li>Cheminées de 27,8 m</li><li>Batteries au plomb</li><li>1 378 GWh/an</li><small>Chiffres du dossier d'autorisation, relevés par Nozay Nature Environnement.</small></ul>`);
// Menu (libellé)
rep('<a href="#ecarts">Points ouverts</a>','<a href="#ecarts">Nos inquiétudes</a>');
// Bloc « projet en bref »
rep(`<h2>Le campus de data centers PAR3 est autorisé. Voici ce que disent les dossiers publics.</h2>`,`<h2>Data centers DATA4 à Nozay : quels impacts sur notre santé, notre environnement et notre cadre de vie ?</h2>`);
rep(`<p class="lead">Sur l'ancien site Nokia, route de Villejust, Data4 construit trois data centers. L'autorisation préfectorale date du 29 mai 2026 ; les mises en service s'étalent de fin 2027 à fin 2030. Cet observatoire rassemble les chiffres publiés et permet à chaque Nozéen de simuler le bruit chez lui.</p>`,
 `<p class="lead">Le site PAR3, c'est 2 milliards € investis pour 3 data centers qui s'ajouteront aux 23 du site de Marcoussis, à 1 km, pour constituer « le plus grand hub numérique jamais construit en Europe » (500 MW au total). Autorisé le 29 mai 2026, mises en service de fin 2027 à fin 2030. Nozay Nature Environnement rassemble ici les chiffres publics et vous permet de simuler le bruit chez vous.</p>`);
rep('<div class="kpi"><strong>127,5 MW</strong><span>de puissance informatique (3 data centers)</span></div>','<div class="kpi"><strong>250 MW</strong><span>de puissance électrique prévue</span></div>');
rep('<div class="kpi"><strong>2027→2030</strong><span>mises en service progressives</span></div>','<div class="kpi"><strong>1 378 GWh</strong><span>d\'électricité consommée par an en 2030</span></div>');
// Cartes du bloc « projet »
rep(`<p>Le bâtiment de récupération est dimensionné pour 10 MW de chaleur ; la demande anticipée est de 4,25 MW, pour l'écoquartier, les bureaux et le préchauffage des groupes.</p>`,
 `<p>Le bâtiment de récupération est dimensionné pour 10 MW de chaleur ; la demande anticipée n'est que de 4,25 MW. Quid de la récupération réelle, au-delà de l'affichage ?</p>`);
rep(`<p>600 logements au nord du site (Villarceau, Lunézy), phase 1 de mi-2026 à début 2028. La MRAe demande d'étudier le bruit cumulé avec les data centers et les nuits d'été fenêtres ouvertes.</p>`,
 `<p>600 logements juste à côté du site (Villarceau, Lunézy). Nous demandons que les effets cumulés, dont l'îlot de chaleur, soient étudiés et que les protections soient vérifiables. <a href="brand_assets/tracts/tract-zac-verger.jpg" target="_blank" rel="noopener">Notre tract</a></p>`);
// Bloc « écarts » → nos inquiétudes et demandes
rep(`<h2>Ce que les données ne disent pas encore</h2>
<p>Croiser les sources fait apparaître des écarts qu'un habitant ne peut pas trancher seul. Les signaler, c'est le travail d'un data manager.</p>`,
`<h2>Nos inquiétudes, nos demandes</h2>
<p>À la suite de notre rencontre avec DATA4 le 10 novembre 2026, plusieurs questions essentielles restent sans réponses suffisamment précises ni documentées. Nous demandons des garanties concrètes : la protection de notre santé n'est pas négociable. Nos tracts : <a href="brand_assets/tracts/tract-data4-impacts.jpg" target="_blank" rel="noopener">les impacts</a> · <a href="brand_assets/tracts/tract-data4-garanties.jpg" target="_blank" rel="noopener">nos demandes</a> · <a href="brand_assets/tracts/infographie-documents.jpg" target="_blank" rel="noopener">ce que disent les documents</a>.</p>`);
const OLD_GAPS=/<div class="gap"><h3>250 MW ou 127,5 MW \?<\/h3>[\s\S]*?Le cumul Marcoussis–Nozay<\/h3><p>[\s\S]*?<\/p><\/div>/;
if(!OLD_GAPS.test(h))throw new Error('cartes écarts introuvables');
h=h.replace(OLD_GAPS,()=>[
 ['Pollution de l\'air','En cas de panne électrique, les 87 groupes électrogènes pourraient fonctionner ensemble 24 h, 48 h, voire 8 jours. Les SCR réduisent les NOx sans les supprimer, et aucune mesure initiale de PM2,5 n\'a été faite sur le site. Nous demandons une dépollution réellement efficace et des simulations actualisées.'],
 ['Nuisances sonores','Un riverain a mesuré 45 à 48 dB(A) la nuit à 1 km du site de Marcoussis, 5 à 8 dB au-dessus du seuil OMS. Nous demandons des mesures acoustiques indépendantes et le respect des normes OMS, notamment les nuits d\'été fenêtres ouvertes.'],
 ['Batteries au plomb','156 MW de batteries au plomb sont prévues. En cas d\'incendie : risque de contamination irréversible des sols et des jardins. Nous demandons l\'abandon du plomb à PAR3 et l\'étude des alternatives lithium (LFP, LTO).'],
 ['Îlot de chaleur','Avec Marcoussis, quels effets cumulés lors des canicules ? Nous demandons une étude des rejets thermiques des deux sites et de leurs effets sur les quartiers.'],
 ['Mesurer et publier en continu','Les analyseurs Airparif sont à 4 et 5 km (Les Ulis, Montlhéry), hors des vents dominants. Nous demandons un réseau indépendant de mesure de l\'air (NO₂, PM2,5, PM10) et du bruit autour du site, avec des résultats publics.'],
 ['Seveso ou simple ICPE ?','Sans classement Seveso, les obligations de DATA4 (études de dangers, plans d\'urgence, alerte des riverains) sont moins strictes. L\'absence de statut Seveso ne signifie pas l\'absence de risque.']
].map(([t,x])=>`<div class="gap"><h3>${t}</h3><p>${x}</p></div>`).join('\n'));
// Retombées, actualités, pied de page
rep('<h2>Engagements &amp; retombées pour Nozay</h2><p>Investissement, emplois, chaleur, partenariats : ce que le projet promet à la ville,',"<h2>Les promesses du projet : qu'est-ce qui est vérifié ?</h2><p>Investissement, emplois, chaleur, partenariats : ce que DATA4 promet à la ville,");
const NNE_NEWS=`{d:'2026-12-11',h:'18:00',lieu:'Salle Arthur Rimbaud, Nozay',tag:'Réunion publique',rdv:1,t:'Première assemblée générale de Nozay Nature Environnement',x:"L'association invite les habitants à sa première assemblée générale.",src:'Tract Nozay Nature Environnement',url:'brand_assets/tracts/tract-data4-garanties.jpg'},
{d:'2026-11-10',tag:"Réunion d'information",t:'Rencontre entre Nozay Nature Environnement et DATA4',x:"Plusieurs questions essentielles restent sans réponses suffisamment précises ni documentées. L'association a adressé un courrier à DATA4 pour préciser ses demandes.",src:'Tract Nozay Nature Environnement',url:'brand_assets/tracts/tract-data4-garanties.jpg'},`;
h=h.replace('const NEWS=[',()=>'const NEWS=[\n'+NNE_NEWS);
h=h.replace('Seules les informations publiées par une source officielle sont listées.','Chaque information est accompagnée de sa source.');
rep('Simulations indicatives, sans valeur réglementaire.','Simulations indicatives, sans valeur réglementaire. Contact : <a href="mailto:nne91@etik.com">nne91@etik.com</a>.');
fs.writeFileSync(out,h);
console.log('ok',h.length);
