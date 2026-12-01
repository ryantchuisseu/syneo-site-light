/* SYNEO — scripts du site (aucune animation). Chaque bloc ne s'active que si la page en a besoin. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const WA = 'https://wa.me/237657300479?text=';

/* Menu téléphone */
(function () {
  const b = $('#burger'), n = $('#nav');
  if (!b || !n) return;
  const set = o => { n.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o)); b.textContent = o ? 'Fermer' : 'Menu'; };
  b.addEventListener('click', () => set(!n.classList.contains('open')));
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
})();

/* Compte à rebours : 18 nov. 2026, 11h00 à Yaoundé (UTC+1), mis à jour chaque minute */
(function () {
  const box = $('#cd');
  if (!box) return;
  const t = Date.UTC(2026, 10, 18, 10, 0, 0);
  function tick() {
    const d = t - Date.now();
    if (d <= 0) {
      /* le jour même, puis « Terminé » : on n'affiche plus un compte à rebours dépassé */
      box.innerHTML = Date.now() < t + 6 * 36e5 ? '<span><b>Aujourd\'hui</b>en cours</span>' : '<span><b>Terminé</b>18 nov.</span>';
      return;
    }
    $('#cd-j').textContent = Math.floor(d / 864e5);
    $('#cd-h').textContent = Math.floor(d % 864e5 / 36e5);
    $('#cd-m').textContent = Math.floor(d % 36e5 / 6e4);
  }
  tick(); setInterval(tick, 60000);
})();

/* Copier (téléphone, e-mail) */
function copy(txt, btn) {
  const o = btn.textContent, done = () => { btn.textContent = 'Copié'; setTimeout(() => btn.textContent = o, 1500); };
  if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done).catch(() => { btn.textContent = txt; });
  else btn.textContent = txt;
}
$$('[data-copy]').forEach(b => b.addEventListener('click', () => copy(b.dataset.copy, b)));

const val = id => (document.getElementById(id) || {}).value?.trim() || '';

/* Formulaire « Contribuer » → message WhatsApp prêt */
(function () {
  const f = $('#form-contrib');
  if (!f) return;
  let msg = '';
  f.addEventListener('submit', e => {
    e.preventDefault();
    const ok = ['f-nom', 'f-tel', 'f-titre', 'f-txt'].every(val);
    $('#f-err').hidden = ok;
    if (!ok) return;
    msg = `Proposition de contenu SYNEO\nRubrique : ${val('f-rub')}\nTitre : ${val('f-titre')}\nAuteur : ${val('f-nom')} (${val('f-tel')})\n\n${val('f-txt')}`;
    $('#f-wa').href = WA + encodeURIComponent(msg);
    $('#f-ok').hidden = false;
  });
  $('#f-copy').addEventListener('click', e => copy(msg, e.currentTarget));
})();

/* Formulaire « Contact » → message WhatsApp prêt */
(function () {
  const f = $('#form-contact');
  if (!f) return;
  f.addEventListener('submit', e => {
    e.preventDefault();
    const ok = val('c-nom') && val('c-msg');
    $('#c-err').hidden = !!ok;
    if (!ok) return;
    const objet = val('c-obj') ? `Objet : ${val('c-obj')}\n` : '';
    const m = `Bonjour SYNEO,\n${objet}${val('c-msg')}\n\n${val('c-nom')}${val('c-tel') ? ' · ' + val('c-tel') : ''}`;
    const a = $('#c-wa'); a.href = WA + encodeURIComponent(m); a.hidden = false;
  });
})();

/* Actualités : filtre par rubrique */
(function () {
  const bar = $('#filters');
  if (!bar) return;
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', bar).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const k = b.dataset.f;
    $$('#posts .post').forEach(p => { p.hidden = k !== 'all' && p.dataset.r !== k; });
  });
})();

/* PRISME : conférences thématiques en onglets */
(function () {
  const tabs = $('#tabs'), panel = $('#panel');
  if (!tabs || !panel) return;
  const F = [
    { n: 'Intelligence Artificielle', c: 'var(--f1)' },
    { n: 'Ingénierie Spatiale', c: 'var(--f2)' },
    { n: 'Cryptomonnaies & Cybersécurité', c: 'var(--f3)' },
    { n: 'Gestion des Données Numériques', c: 'var(--f4)' },
    { n: 'Écosystème Entrepreneurial', c: 'var(--f5)' }
  ];
  const C = [
    { e: 'Compréhension', t: "Technologies de Rupture : Cartographie des Opportunités pour l'Écosystème Camerounais", g: "Poser les fondamentaux et le vocabulaire commun de chaque filière : comprendre avant de bâtir.", cp: "ENSPY — École Nationale Supérieure Polytechnique de Yaoundé",
      p: [["Intelligence Artificielle : Fondements, Promesses et Limites pour les Économies Émergentes", "Diagnostic et audit de maturité IA pour les entreprises locales."], ["Technologies Spatiales et Géospatiales : de l'Observation Satellite à la Donnée Terrain", "Vulgarisation cartographique pour collectivités locales."], ["Cryptomonnaies et Cybersécurité : Principes, Réglementation et Culture du Risque en Zone CEMAC", "Conseil réglementaire et sensibilisation cybersécurité pour PME et administrations."], ["Gestion des Données Numériques : Collecte, Conservation et Valorisation à l'Ère Digitale", "Audit documentaire et maturité data des organisations."], ["Écosystème Entrepreneurial : Logiques de Spécialisation et de Coopération entre Acteurs", "Diagnostic de positionnement dans la chaîne de valeur."]] },
    { e: 'Construction', t: "Ingénierie des Solutions Technologiques : du Concept au Prototype", g: "Comment on conçoit, développe et architecture une solution dans chaque filière.", cp: "Université de Yaoundé I — Département d'Informatique",
      p: [["Ingénierie des Modèles d'IA : Construire des Systèmes Adaptés aux Données Locales", "Studios de développement IA sur mesure."], ["Conception de Solutions Géospatiales : Images Satellite et SIG", "Bureaux d'étude cartographiques pour l'urbanisme et l'agriculture."], ["Infrastructures Numériques Sécurisées : Smart Contracts et Sécurité par Conception", "Contrats intelligents pour la traçabilité agricole ou les paiements."], ["Ingénierie des Systèmes de Gestion des Données : Infrastructures Pérennes", "Coffres-forts numériques pour notaires, banques, administrations."], ["Construire son Modèle d'Affaires : de l'Idée à la Proposition de Valeur", "Accompagnement à la structuration du business model."]] },
    { e: 'Application', t: "Technologies en Action : Cas d'Usage et Déploiements Terrain au Cameroun", g: "Les technologies déployées dans des contextes réels et sectoriels camerounais.", cp: "SUP'PTIC — Postes, Télécommunications et TIC",
      p: [["IA Appliquée : Agriculture de Précision, Santé et Services Publics", "Solutions IA packagées pour coopératives et centres de santé."], ["Applications Géospatiales : Foncier, Catastrophes et Agriculture", "Services cartographiques pour litiges fonciers et assurance agricole."], ["Cryptomonnaies et Cybersécurité en Pratique : Traçabilité et Infrastructures Critiques", "Traçabilité cacao/café pour l'export ; réponse à incident pour PME."], ["Données en Pratique : Dématérialisation, Preuve Juridique et Valorisation", "Dématérialisation pour tribunaux, mairies, entreprises."], ["Écosystèmes en Action : Collaborations Réussies au Cameroun", "Courtage de partenariats intersectoriels."]] },
    { e: 'Production', t: "De la Preuve de Concept à l'Échelle : Industrialiser les Solutions", g: "Passage à l'échelle, qualité et robustesse : du prototype au produit.", cp: "IAI-Cameroun — Centre d'Excellence Technologique Paul BIYA",
      p: [["Industrialisation de l'IA : MLOps, Qualité des Données et Passage à l'Échelle", "Maintenance et supervision de modèles en production."], ["Industrialisation des Services Géospatiaux à Grande Échelle", "Cartographie automatisée pour l'État et l'agro-industrie."], ["Industrialiser la Confiance : Scalabilité Blockchain et SOC", "Paiements blockchain à bas coût ; SOC mutualisés pour PME."], ["Plateformes de Données à Grande Échelle : Standards et Certification", "Hébergement certifié pour grands groupes et administrations."], ["Structurer une Organisation pour Passer à l'Échelle", "Conseil organisationnel pour startups en croissance."]] },
    { e: 'Modèles économiques', t: "Monétiser l'Innovation : Modèles Économiques et Stratégies de Marché", g: "La question du modèle économique et du positionnement commercial de chaque filière.", cp: "ESSTIC — Sciences et Techniques de l'Information et de la Communication",
      p: [["Modèles Économiques de l'IA : de la Licence au Service Prédictif à la Demande", "Facturation à l'usage pour PME."], ["Monétiser la Donnée Spatiale : Abonnements, Licences et Services", "Bulletins cartographiques pour assureurs et agro-industriels."], ["Monétiser la Confiance : Tokenisation, Abonnements et Assurance Cyber", "Tokens communautaires ; assurance cyber packagée."], ["La Conformité et la Donnée comme Services", "Contrats récurrents de conformité documentaire."], ["Financer la Croissance : Mécanismes de Financement au Cameroun", "Levée de fonds et mise en relation investisseurs."]] },
    { e: 'Entrepreneuriat', t: "L'Écosystème comme Chaîne de Création de Valeur : Spécialisation et Collaboration", g: "Comment chaque filière devient une entreprise viable, insérée dans un écosystème interdépendant.", cp: "NUMIATECH — clôture du cycle itinérant",
      p: [["De la Startup IA à l'Entreprise Pérenne : Lever des Fonds et Bâtir une Équipe", "Structuration juridique et levée de fonds."], ["Entrepreneuriat Spatial : Partenariats Institutionnels et Marchés Publics", "Appels d'offres publics (cadastre, cartographie nationale)."], ["Entreprendre dans la Crypto et la Cybersécurité : Cadre, Investisseurs, Confiance", "Accompagnement réglementaire CEMAC ; certification internationale."], ["Entreprendre dans les Données : Contrats Publics et Confiance comme Actif", "Contrats-cadres de dématérialisation avec l'administration."], ["La Chaîne de Valeur Inter-Filières", "Consortiums inter-filières pour grands appels à projets."]] }
  ];
  const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin'];
  $('#fils').innerHTML = F.map(f => `<span class="fil"><i style="background:${f.c}"></i>${f.n}</span>`).join('');
  tabs.innerHTML = C.map((c, i) => `<button class="tab" type="button" role="tab" data-i="${i}" aria-selected="${i === 0}"><small>${months[i]} 2027 · Étape ${i + 1}</small>${c.e}</button>`).join('');
  function show(i) {
    const c = C[i];
    $$('.tab', tabs).forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
    panel.innerHTML = `<span class="k">Conférence ${i + 1} / 6 · ${c.e}</span><h3>${c.t}</h3><p class="goal">${c.g}</p><span class="campus">Campus hôte suggéré : ${c.cp}</span>
      <div class="talks">${c.p.map((p, j) => `<div class="talk"><div class="f"><i style="background:${F[j].c}"></i>${F[j].n}</div><div class="t">${p[0]}</div><div class="o"><b>Opportunité</b> · ${p[1]}</div></div>`).join('')}</div>`;
  }
  tabs.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) show(+b.dataset.i); });
  show(0);
})();

/* =====================================================================
   Contenu modifiable : les textes, photos et vidéos viennent du dossier
   data/ (édité via Pages CMS). Tout ce qui est saisi est échappé.
   ===================================================================== */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* Image : chemin du site (assets/…) ou adresse https. Sinon, rien. */
const img = u => {
  u = String(u || '').trim();
  if (/^https:\/\/[^\s"'<>]+$/i.test(u)) return u;
  if (/^\/?assets\/[^"'<>\\]+$/i.test(u) && !u.includes('..')) return u.replace(/^\//, '');
  return '';
};
/* Lien : https ou page du site. Sinon, rien. */
const link = u => {
  u = String(u || '').trim();
  if (/^https?:\/\/[^\s"'<>]+$/i.test(u)) return u;
  if (/^[\w-]+\.html([?#][\w=&%.-]*)?$/i.test(u)) return u;
  return '';
};
const slug = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const dateFr = a => {
  const m = String(a.date || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[3]} ${MOIS[+m[2] - 1] || ''} ${m[1]}`;
  return a.date_label || '';
};
const RUB = { ent: 'Entrepreneuriat', inn: 'Innovation', opp: 'Opportunités', bat: 'Les Bâtisseurs' };
const rubKey = v => RUB[v] ? v : (Object.keys(RUB).find(k => RUB[k] === v) || 'ent');
const CAT = { inst: 'Institutionnel', tech: 'Technique', prod: 'Production' };
const catKey = v => CAT[v] ? v : (Object.keys(CAT).find(k => CAT[k] === v) || 'tech');
const AVATAR = '<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="100" fill="#1B3B6E"/><g fill="#F2701E" stroke="#F2701E" stroke-linecap="round"><circle cx="103" cy="40" r="16" stroke="none"/><path d="M88 62h30a11 11 0 0 1 11 11v57H77V73a11 11 0 0 1 11-11z" stroke="none"/><path d="M94 126l-1 50M113 126l2 50" stroke-width="17"/><path d="M125 74l9 54M81 74l-21 42" stroke-width="11"/></g></svg>';

/* YouTube : tous les formats de lien courants. */
const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/i); return m ? m[1] : ''; };
const videoEmbed = u => `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(u)}" title="Vidéo" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
const videoHtml = u => {
  if (ytId(u)) return videoEmbed(u);
  const h = link(u);
  return h ? `<p><a class="btn btn-o" href="${esc(h)}" target="_blank" rel="noopener">Voir la vidéo</a></p>` : '';
};

const load = name => fetch('data/' + name + '.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).catch(() => null);
const fail = (box, what) => {
  box.innerHTML = `<p class="empty">${location.protocol === 'file:'
    ? 'Pour voir ce contenu, ouvre le site avec un serveur (par ex. « python3 -m http.server »), pas en double-cliquant sur le fichier.'
    : esc(what) + ' momentanément indisponible. Réessayez dans un instant.'}</p>`;
};
const arr = v => Array.isArray(v) ? v.filter(x => x && typeof x === 'object') : [];
/* Remplace une photo qui ne charge pas par rien (les initiales ou la barre de couleur restent visibles). */
const dropBrokenImages = root => $$('img[data-opt]', root).forEach(i => i.addEventListener('error', () => i.remove()));

/* Articles : les plus récents d'abord, les sans-date à la suite. */
const sortArticles = list => list.map((a, i) => ({ a, i })).sort((x, y) => {
  const dx = x.a.date || '', dy = y.a.date || '';
  if (dx && dy) return dy.localeCompare(dx) || x.i - y.i;
  if (dx) return -1;
  if (dy) return 1;
  return x.i - y.i;
}).map(o => o.a);
const hasPage = a => !!(String(a.body || '').trim() || ytId(a.video) || img(a.image));
const articleHref = a => link(a.link) || (hasPage(a) ? 'article.html?a=' + encodeURIComponent(slug(a.title)) : '');

function postCard(a) {
  const rk = rubKey(a.rubric), src = img(a.image), href = articleHref(a), d = dateFr(a);
  const ext = /^https?:/i.test(href);
  const open = href ? `<a class="post c-${rk}" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''} data-r="${rk}">` : `<div class="post nolink c-${rk}" data-r="${rk}">`;
  return `${open}${src ? `<img class="thumb" src="${esc(src)}" alt="" loading="lazy" data-opt>` : '<span class="top"></span>'}
    <div class="body"><span class="cat">${esc(RUB[rk])}</span><h3>${esc(a.title)}</h3>${a.summary ? `<p>${esc(a.summary)}</p>` : ''}
    <span class="meta">${AVATAR}Rédaction SYNEO${d ? ' · ' + esc(d) : ''}</span></div>${href ? '</a>' : '</div>'}`;
}

/* Liste d'articles (accueil : 3 derniers ; page Actualités : tous) */
(async function () {
  const boxes = [$('#home-posts'), $('#posts')].filter(Boolean);
  if (!boxes.length) return;
  const data = await load('articles');
  boxes.forEach(box => {
    if (!data) return fail(box, 'Les actualités sont');
    const list = sortArticles(arr(data)).slice(0, +box.dataset.limit || 1e9);
    box.innerHTML = list.length ? list.map(postCard).join('') : '<p class="empty">Aucun article pour le moment.</p>';
    dropBrokenImages(box);
  });
})();

/* Page d'un article (article.html?a=titre-de-l-article) */
(async function () {
  const box = $('#article');
  if (!box) return;
  const data = await load('articles');
  if (!data) return fail(box, "L'article est");
  const key = new URLSearchParams(location.search).get('a') || '';
  const a = arr(data).find(x => slug(x.title) === key);
  if (!a) {
    box.innerHTML = '<p class="empty">Cet article est introuvable. <a href="actualites.html">Voir toutes les actualités</a></p>';
    return;
  }
  const rk = rubKey(a.rubric), src = img(a.image), d = dateFr(a);
  const paras = String(a.body || '').trim().split(/\n{2,}/).filter(Boolean).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  document.title = a.title + ' — SYNEO';
  box.innerHTML = `<p class="crumbs-dark"><a href="actualites.html">← Toutes les actualités</a></p>
    <span class="cat c-${rk}">${esc(RUB[rk])}</span>
    <h1>${esc(a.title)}</h1>
    <p class="by">${AVATAR}<span>Rédaction SYNEO${d ? ' · ' + esc(d) : ''}</span></p>
    ${src ? `<img class="cover" src="${esc(src)}" alt="" data-opt>` : ''}
    ${a.summary ? `<p class="lede">${esc(a.summary)}</p>` : ''}
    ${a.video ? videoHtml(a.video) : ''}
    <div class="text">${paras}</div>
    <p class="back"><a class="btn btn-ghost" href="actualites.html">Retour aux actualités</a></p>`;
  dropBrokenImages(box);
})();

/* Galerie photo (accueil : 8 dernières ; page Actualités : toutes). Cachée tant qu'elle est vide. */
(async function () {
  const sec = $('#gallery');
  if (!sec) return;
  const data = await load('galerie');
  const items = sortArticles(arr(data)).filter(g => img(g.image)).slice(0, +sec.dataset.limit || 1e9);
  if (!items.length) return;
  $('#gallery-grid', sec).innerHTML = items.map(g => {
    const src = img(g.image), cap = g.title ? `<figcaption>${g.category ? `<small>${esc(g.category)}</small>` : ''}${esc(g.title)}</figcaption>` : '';
    return `<figure class="tile"><a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(g.title || 'Photo SYNEO')}" loading="lazy" data-opt></a>${cap}</figure>`;
  }).join('');
  /* une photo qui ne charge pas : on retire toute la tuile */
  $$('img[data-opt]', sec).forEach(i => i.addEventListener('error', () => {
    const tile = i.closest('.tile');
    if (tile) tile.remove();
    if (!$('.tile', sec)) sec.hidden = true;
  }));
  sec.hidden = false;
})();

/* Partenaires (accueil : 8 premiers ; page Partenaires : tous) */
(async function () {
  const boxes = [$('#home-partners'), $('#partners')].filter(Boolean);
  if (!boxes.length) return;
  const data = await load('partenaires');
  boxes.forEach(box => {
    if (!data) return fail(box, 'Les partenaires sont');
    const list = arr(data).slice(0, +box.dataset.limit || 1e9);
    box.innerHTML = list.length ? list.map(p => {
      const k = catKey(p.category), logo = img(p.logo), url = link(p.link);
      const name = url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(p.name)}</a>` : esc(p.name);
      return `<div class="partner p-${k}"><span class="cat">${esc(CAT[k])}</span>${logo ? `<img class="plogo" src="${esc(logo)}" alt="" loading="lazy" data-opt>` : ''}<b>${name}</b>${p.description ? `<span>${esc(p.description)}</span>` : ''}</div>`;
    }).join('') : '<p class="empty">Aucun partenaire pour le moment.</p>';
    dropBrokenImages(box);
  });
})();

/* Équipe */
(async function () {
  const box = $('#team');
  if (!box) return;
  const data = await load('equipe');
  if (!data) return fail(box, "L'équipe est");
  const initials = n => String(n || '').trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase();
  box.innerHTML = arr(data).map(m => {
    const photo = img(m.photo);
    return `<div class="member"><div class="av"><span>${esc(initials(m.name))}</span>${photo ? `<img src="${esc(photo)}" alt="${esc(m.name)}" loading="lazy" data-opt>` : ''}</div><b>${esc(m.name)}</b><span>${esc(m.role)}</span></div>`;
  }).join('') || '<p class="empty">Équipe à venir.</p>';
  dropBrokenImages(box);
})();

/* Offres de sponsoring */
(async function () {
  const box = $('#tiers');
  if (!box) return;
  const data = await load('sponsoring');
  if (!data) return fail(box, 'Les offres sont');
  box.innerHTML = arr(data).map(t => {
    const items = (Array.isArray(t.advantages) ? t.advantages : []).map(x => `<li>${esc(x)}</li>`).join('');
    return `<div class="tier${t.highlight ? ' top' : ''}">${t.highlight ? '<span class="ribbon">Le plus complet</span>' : ''}<h3>${esc(t.name)}</h3><div class="amt">${esc(t.amount)}<small>FCFA</small></div><ul>${items}</ul></div>`;
  }).join('');
})();

/* Réglages de l'accueil : photo du bandeau et vidéo de présentation */
(async function () {
  const hero = $('#hero'), film = $('#film');
  if (!hero && !film) return;
  const s = await load('site');
  if (!s || typeof s !== 'object') return;
  const photo = img(s.hero_image);
  if (hero && photo) {
    hero.classList.add('has-photo');
    hero.style.backgroundImage = `linear-gradient(120deg,rgba(11,28,58,.88),rgba(27,59,110,.72)),url("${photo}")`;
  }
  const v = $('video', film || document);
  if (film && v && ytId(s.film_youtube)) {
    v.pause();
    v.replaceWith(Object.assign(document.createElement('div'), { innerHTML: videoEmbed(s.film_youtube) }).firstChild);
  }
})();
