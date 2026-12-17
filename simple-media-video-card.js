/* simple-media-video-card v0.18 : lecture en boucle des vidéos d'un dossier Media */

// Traductions (clé = texte français). Anglais pour les autres langues.
const TEXTES = {
  '🐭 Proie': ['🐭 Prey', '🐭 Prooi', '🐭 Beute'],
  'Vélo': ['Bicycle', 'Fiets', 'Fahrrad'],
  'Chat': ['Cat', 'Kat', 'Katze'],
  'Chien': ['Dog', 'Hond', 'Hund'],
  'Visiteur': ['Visitor', 'Bezoeker', 'Besucher'],
  'Visage': ['Face', 'Gezicht', 'Gesicht'],
  'Précédent et Suivant toujours visibles': ['Always show Previous and Next', 'Vorige en Volgende altijd tonen', 'Zurück und Weiter immer anzeigen'],
  'Vidéos': ['Videos', 'Video’s', 'Videos'],
  'Précédent': ['Previous', 'Vorige', 'Zurück'],
  'Lecture ou pause': ['Play or pause', 'Afspelen of pauzeren', 'Wiedergabe oder Pause'],
  'Suivant': ['Next', 'Volgende', 'Weiter'],
  'Son': ['Sound', 'Geluid', 'Ton'],
  'Filtre': ['Filter', 'Filter', 'Filter'],
  'Toutes': ['All', 'Alle', 'Alle'],
  'Marquées': ['Marked', 'Gemarkeerd', 'Markiert'],
  'Sans marque': ['Unmarked', 'Niet gemarkeerd', 'Ohne Markierung'],
  'Marquées d’abord': ['Marked first', 'Gemarkeerd eerst', 'Markierte zuerst'],
  'Boucle': ['Loop', 'Herhalen', 'Wiederholen'],
  'Boucle : liste': ['Loop: list', 'Herhalen: lijst', 'Wiederholen: Liste'],
  'Boucle : vidéo': ['Loop: video', 'Herhalen: video', 'Wiederholen: Video'],
  'Boucle : non': ['Loop: off', 'Herhalen: uit', 'Wiederholen: aus'],
  'Actualiser': ['Refresh', 'Vernieuwen', 'Aktualisieren'],
  'Plein écran': ['Full screen', 'Volledig scherm', 'Vollbild'],
  'Personne': ['Person', 'Persoon', 'Person'],
  'Véhicule': ['Vehicle', 'Voertuig', 'Fahrzeug'],
  'Animal': ['Animal', 'Dier', 'Tier'],
  'Colis': ['Package', 'Pakket', 'Paket'],
  'Lecture impossible (format non pris en charge ou lien expiré)': ['Cannot play (unsupported format or expired link)', 'Afspelen mislukt (formaat niet ondersteund of link verlopen)', 'Wiedergabe nicht möglich (Format nicht unterstützt oder Link abgelaufen)'],
  'Chargement…': ['Loading…', 'Laden…', 'Wird geladen…'],
  'Choisissez un dossier média dans la configuration de la carte.': ['Choose a media folder in the card settings.', 'Kies een mediamap in de kaartinstellingen.', 'Wähle einen Medienordner in den Karteneinstellungen.'],
  'Dossier illisible : {e}': ['Cannot read folder: {e}', 'Map niet leesbaar: {e}', 'Ordner nicht lesbar: {e}'],
  'Vidéo indisponible : {e}': ['Video unavailable: {e}', 'Video niet beschikbaar: {e}', 'Video nicht verfügbar: {e}'],
  'Il n’y a aucune vidéo dans le dossier « {d} » pour le filtre « {f} ».': ['There are no videos in the folder “{d}” for the filter “{f}”.', 'Er zijn geen video’s in de map “{d}” voor het filter “{f}”.', 'Keine Videos im Ordner „{d}“ für den Filter „{f}“.'],
  'Source': ['Source', 'Bron', 'Quelle'],
  'Marquage': ['Marking', 'Markering', 'Markierung'],
  'Date dans le nom': ['Date in the name', 'Datum in de naam', 'Datum im Namen'],
  'Affichage': ['Display', 'Weergave', 'Anzeige'],
  'Boutons': ['Buttons', 'Knoppen', 'Schaltflächen'],
  'Lecture': ['Playback', 'Afspelen', 'Wiedergabe'],
  'Dossier (ouvrez un niveau à la fois)': ['Folder (open one level at a time)', 'Map (open één niveau tegelijk)', 'Ordner (jeweils eine Ebene öffnen)'],
  'Entité qui actualise la liste': ['Entity that refreshes the list', 'Entiteit die de lijst vernieuwt', 'Entität, die die Liste aktualisiert'],
  'Ignorer les sous-dossiers contenant': ['Skip subfolders containing', 'Submappen overslaan met', 'Unterordner überspringen mit'],
  'Niveaux de sous-dossiers (1 = aucun)': ['Subfolder levels (1 = none)', 'Submapniveaus (1 = geen)', 'Unterordnerebenen (1 = keine)'],
  'Nombre maximal de vidéos': ['Maximum number of videos', 'Maximaal aantal video’s', 'Maximale Anzahl Videos'],
  'Mode': ['Mode', 'Modus', 'Modus'],
  'Automatique': ['Automatic', 'Automatisch', 'Automatisch'],
  'Manuel': ['Manual', 'Handmatig', 'Manuell'],
  'Aucun marquage': ['No marking', 'Geen markering', 'Keine Markierung'],
  'Chercher dans': ['Search in', 'Zoeken in', 'Suchen in'],
  'Fichiers et dossiers': ['Files and folders', 'Bestanden en mappen', 'Dateien und Ordner'],
  'Noms des fichiers': ['File names', 'Bestandsnamen', 'Dateinamen'],
  'Noms des dossiers': ['Folder names', 'Mapnamen', 'Ordnernamen'],
  'Mots à marquer (choisir ou saisir puis Entrée)': ['Words to mark (pick, or type then Enter)', 'Te markeren woorden (kies, of typ en druk op Enter)', 'Zu markierende Wörter (wählen oder eingeben und Enter)'],
  'Libellé (vide = automatique)': ['Label (empty = automatic)', 'Label (leeg = automatisch)', 'Bezeichnung (leer = automatisch)'],
  'Icône du double tri': ['Two-level sort icon', 'Pictogram voor dubbele sortering', 'Symbol für Doppelsortierung'],
  'Filtre au démarrage': ['Filter at start', 'Filter bij start', 'Filter beim Start'],
  'Format (YYYY MM DD HH mm ss)': ['Format (YYYY MM DD HH mm ss)', 'Formaat (YYYY MM DD HH mm ss)', 'Format (YYYY MM DD HH mm ss)'],
  'Détection automatique': ['Automatic detection', 'Automatische detectie', 'Automatische Erkennung'],
  'Afficher le titre': ['Show title', 'Titel tonen', 'Titel anzeigen'],
  'Titre': ['Title', 'Titel', 'Titel'],
  'Afficher la date': ['Show date', 'Datum tonen', 'Datum anzeigen'],
  'Afficher l’heure': ['Show time', 'Tijd tonen', 'Uhrzeit anzeigen'],
  'Afficher le nom du fichier': ['Show file name', 'Bestandsnaam tonen', 'Dateinamen anzeigen'],
  'Afficher le compteur': ['Show counter', 'Teller tonen', 'Zähler anzeigen'],
  'Adapter la vidéo': ['Fit video', 'Video aanpassen', 'Video anpassen'],
  'À la largeur de la carte': ['To the card width', 'Aan de kaartbreedte', 'An die Kartenbreite'],
  'À la hauteur de l’écran': ['To the screen height', 'Aan de schermhoogte', 'An die Bildschirmhöhe'],
  'Effacer après X secondes (0 = toujours affichés)': ['Hide after X seconds (0 = always shown)', 'Verbergen na X seconden (0 = altijd tonen)', 'Nach X Sekunden ausblenden (0 = immer sichtbar)'],
  'Boutons visibles': ['Visible buttons', 'Zichtbare knoppen', 'Sichtbare Schaltflächen'],
  'Lecture / pause': ['Play / pause', 'Afspelen / pauze', 'Wiedergabe / Pause'],
  'Double tri': ['Two-level sort', 'Dubbele sortering', 'Doppelsortierung'],
  'Ordre': ['Order', 'Volgorde', 'Reihenfolge'],
  'Plus récentes d’abord': ['Newest first', 'Nieuwste eerst', 'Neueste zuerst'],
  'Plus anciennes d’abord': ['Oldest first', 'Oudste eerst', 'Älteste zuerst'],
  'Liste': ['List', 'Lijst', 'Liste'],
  'Vidéo': ['Video', 'Video', 'Video'],
  'Non': ['Off', 'Uit', 'Aus'],
  'Démarrage automatique': ['Autoplay', 'Automatisch afspelen', 'Automatisch abspielen'],
  'Son coupé au départ': ['Start muted', 'Gedempt starten', 'Stumm starten'],
  'Actualisation en secondes (0 = jamais)': ['Refresh interval in seconds (0 = never)', 'Vernieuwen om de … seconden (0 = nooit)', 'Aktualisierung in Sekunden (0 = nie)'],
  'Racine': ['Root', 'Hoofdmap', 'Stammordner'],
  '⬆ Remonter d’un niveau': ['⬆ Up one level', '⬆ Een niveau omhoog', '⬆ Eine Ebene höher'],
  '⬆ Revenir à la racine': ['⬆ Back to root', '⬆ Terug naar de hoofdmap', '⬆ Zurück zum Stammordner'],
  '{n} vidéos': ['{n} videos', '{n} video’s', '{n} Videos'],
  'Exemple « {t} » : {d}': ['Example “{t}”: {d}', 'Voorbeeld “{t}”: {d}', 'Beispiel „{t}“: {d}'],
  'date non reconnue': ['date not recognised', 'datum niet herkend', 'Datum nicht erkannt']
};
let LANGUE = 'en';
const choisirLangue = (hass) => { LANGUE = String(hass?.language || 'en').split('-')[0]; };
function tr(texte, vars = {}) {
  const i = { en: 0, nl: 1, de: 2 }[LANGUE] ?? 0;
  const out = LANGUE === 'fr' ? texte : TEXTES[texte]?.[i] ?? texte;
  return out.replace(/\{(\w)\}/g, (m, k) => vars[k] ?? m);
}

const DEFAUTS = {
  folder: '',          // choisi par l'utilisateur
  title: '',
  // Groupes : année, mois, jour, heure, minute, seconde (heure facultative)
  date_regex: '(\\d{4})-?(\\d{2})-?(\\d{2})(?:[ _T-]*(\\d{2})[-:h]?(\\d{2})[-:]?(\\d{2})?)?',
  tag_regex: '',
  tag_label: '',
  fit: 'width',        // width : pleine largeur | height : vidéo entière à l'écran
  sort: 'newest',      // newest | oldest
  tag_first: false,    // double tri : marquées d'abord, puis par date
  filter: 'all',       // all | tag | no_tag
  loop: 'list',        // list | one | off
  autoplay: true,
  muted: true,
  depth: 3,            // niveaux de sous-dossiers explorés
  max_items: 200,
  refresh: 300,        // secondes, 0 = jamais
  controls_hide: 3,    // secondes avant effacement des boutons, 0 = toujours affichés
  entity: '',          // entité dont le changement recharge la liste
  tag_mode: '',        // auto | manual | none (vide = déduit de la configuration)
  tag_source: 'both',  // file | folder | both
  date_format: 'auto', // ex. YYYY-MM-DD_HH-mm-ss
  skip_folders: [],    // sous-dossiers ignorés si leur nom contient un de ces mots
  nav_always: false,   // précédent et suivant restent visibles, semi-transparents
  tags: [],            // mots marqueurs, remplacent tag_regex s'ils sont remplis
  tag_icon: 'mdi:sort-bool-descending',
  show_title: true, show_date: true, show_time: true, show_filename: false, show_count: true,
  buttons: ['prev', 'pause', 'next', 'sound', 'filter', 'tag', 'loop', 'reload', 'full'],
};
const echappe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RACINE = 'media-source://';
// Mots entiers seulement (« _ » et les chiffres séparent les mots), pluriel accepté
const mot = (m) => new RegExp(`(?<![a-zà-ÿ])(?:${m})s?(?![a-zà-ÿ])`, 'i');
const MARQUES = [
  ['🐭 Proie', mot('prey|proie|🐭')], ['Personne', mot('person|personne|people')],
  ['Véhicule', mot('vehicle|véhicule|car|truck')], ['Vélo', mot('bicycle|bike|vélo')],
  ['Animal', mot('animal|pet')], ['Chat', mot('cat|chat')], ['Chien', mot('dog|chien')],
  ['Colis', mot('package|colis')], ['Visiteur', mot('visitor|visiteur')], ['Visage', mot('face|visage')],
];
const FORMATS = ['YYYY-MM-DD_HH-mm-ss', 'YYYY-MM-DD HH:mm:ss', 'YYYYMMDD_HHmmss', 'YYYYMMDDHHmmss',
  'DD-MM-YYYY_HH-mm-ss', 'DD/MM/YYYY HH:mm:ss', 'MM/DD/YY HH:mm:ss', 'YYYY-MM-DD'];
const modeMarque = (c) => c.tag_mode ||
  (c.tags?.length || (c.tag_regex && c.tag_regex !== DEFAUTS.tag_regex) ? 'manual' : 'auto');

// Rend une date AAAAMMJJhhmmss à partir du nom du fichier ou du titre
function lireDate(textes, c) {
  const motifs = [];
  if (c.date_format && c.date_format !== 'auto') {
    motifs.push(c.date_format.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/YYYY|YY|MM|DD|HH|mm|ss/g,
      (t) => `(?<${{ YYYY: 'y', YY: 'y', MM: 'M', DD: 'd', HH: 'h', mm: 'm', ss: 's' }[t]}>\\d{${t.length}})`));
  } else {
    motifs.push(c.date_regex || DEFAUTS.date_regex,
      '(?<M>\\d{2})/(?<d>\\d{2})/(?<y>\\d{4}|\\d{2}),? +(?<h>\\d{2}):(?<m>\\d{2})(?::(?<s>\\d{2}))?',
      '(?<d>\\d{2})[-.](?<M>\\d{2})[-.](?<y>\\d{4})(?:[ _T-]+(?<h>\\d{2})[-:h]?(?<m>\\d{2})[-:]?(?<s>\\d{2})?)?');
  }
  for (const motif of motifs) {
    for (const texte of textes) {
      let r;
      try { r = String(texte).match(new RegExp(motif)); } catch (e) { return null; }
      if (!r) continue;
      const g = r.groups || { y: r[1], M: r[2], d: r[3], h: r[4], m: r[5], s: r[6] };
      if (!g.y || !g.M || !g.d) continue;
      return { date: (g.y.length === 2 ? '20' : '') + g.y + g.M + g.d + (g.h || '00') + (g.m || '00') + (g.s || '00'),
        timed: Boolean(g.h) };
    }
  }
  return null;
}
const ignore = (titre, c) => (c.skip_folders || []).some((m) => titre.toLowerCase().includes(m.toLowerCase()));
const BOUCLES = { list: 'Boucle : liste', one: 'Boucle : vidéo', off: 'Boucle : non' };

class SimpleMediaVideoCard extends HTMLElement {
  static getConfigElement() { return document.createElement('simple-media-video-card-editor'); }
  static getStubConfig() { return { folder: '' }; }

  setConfig(config) {
    this.raw = config;
    this.config = { ...DEFAUTS, ...config };
    this.dateRe = new RegExp(this.config.date_regex);
    const tags = this.config.tags || [];
    this.mode = modeMarque(this.config);
    // En manuel, une liste vide signifie aucune marque
    this.hasRule = tags.length > 0 || this.config.tag_regex !== DEFAUTS.tag_regex;
    this.tagRe = new RegExp(!this.hasRule ? '(?!)' : tags.length ? tags.map(echappe).join('|') : this.config.tag_regex, 'i');
    this.loading = false;
    this.again = false;
    this.entityKey = undefined;
    this.gen = (this.gen || 0) + 1;
    clearTimeout(this.hideTimer);
    if (this.isConnected) this.connectedCallback();
    this.all = [];
    this.list = [];
    this.index = 0;
    this.seq = 0;
    this.errors = 0;
    this.loaded = false;
    this.filter = this.config.filter;
    this.tagFirst = this.config.tag_first;
    this.loop = this.config.loop;
    this.build();
    if (this._hass) this.load();
  }

  set hass(hass) {
    this._hass = hass;
    const avant = LANGUE;
    choisirLangue(hass);
    // La carte est reconstruite si la langue diffère de celle utilisée
    if (this.config && this.lang !== LANGUE) {
      const loaded = this.loaded;
      this.lang = LANGUE;
      if (loaded || avant !== LANGUE) this.setConfig(this.raw);
    }
    if (!this.config) return;
    const st = hass.states[this.config.entity];
    const key = st && !['unknown', 'unavailable'].includes(st.state)
      ? `${st.state}|${st.attributes.media_content_id}` : undefined;
    const changed = key !== undefined && key !== this.entityKey;
    if (changed) this.entityKey = key;
    if (!this.loaded || changed) this.load();
  }

  connectedCallback() {
    clearInterval(this.timer);
    if (this.config?.refresh > 0) {
      this.timer = setInterval(() => this.load(), this.config.refresh * 1000);
    }
  }

  disconnectedCallback() {
    clearInterval(this.timer);
    this.video?.pause();
  }

  getCardSize() { return 8; }
  getGridOptions() { return { columns: 'full' }; }

  build() {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    const btn = (a, icon, label) =>
      `<button data-a="${a}" title="${label}" aria-label="${label}"><ha-icon icon="mdi:${icon}"></ha-icon></button>`;
    root.innerHTML = `
      <style>
        :host { display: block; }
        ha-card { overflow: hidden; }
        .box { position: relative; margin: 0 auto; background: #000; color: #fff; aspect-ratio: 16/9; }
        video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
        .info, .controls { position: absolute; left: 0; right: 0; padding: 8px 10px; }
        .info { top: 0; display: flex; gap: 8px; background: linear-gradient(#000b, transparent);
          pointer-events: none; font-weight: 500; text-shadow: 0 1px 3px #000; }
        .name { flex: 1; }
        .controls { bottom: 0; background: linear-gradient(transparent, #000c); transition: opacity .25s; }
        .hide .controls { opacity: 0; pointer-events: none; }
        .seek { width: 100%; margin: 0; accent-color: var(--primary-color, #03a9f4); }
        .bar { display: flex; flex-wrap: wrap; justify-content: center; gap: 2px; }
        button, select { font: inherit; height: 38px; min-width: 38px; border: 0; border-radius: 8px;
          background: transparent; color: #fff; cursor: pointer; }
        select { background: #0008; max-width: 130px; }
        option { background: #fff; color: #000; }
        button[aria-pressed="true"] { background: var(--primary-color, #03a9f4); }
        .box:fullscreen { width: 100% !important; aspect-ratio: auto !important; height: 100% !important; }
        .empty { position: absolute; inset: 0 0 90px; display: flex; align-items: center; justify-content: center;
          padding: 12px; text-align: center; font-size: clamp(16px, 4.5vw, 22px); font-weight: 600; pointer-events: none; }
        .empty[hidden] { display: none; }
        .nav { position: absolute; inset: 0; pointer-events: none; }
        .nav button { position: absolute; top: 50%; transform: translateY(-50%); width: 60px; height: 60px;
          border-radius: 50%; background: #0007; pointer-events: auto; transition: opacity .25s;
          --mdc-icon-size: 38px; }
        .nav [data-a="prev"] { left: 10px; }
        .nav [data-a="next"] { right: 10px; }
        .nav [data-a="pause"] { left: 50%; transform: translate(-50%, -50%); }
        .hide .nav button { opacity: 0; pointer-events: none; }
        .hide.always [data-a="prev"], .hide.always [data-a="next"] { opacity: .5; pointer-events: auto; }
        .empty:not([hidden]) ~ .nav { display: none; }
        [hidden] { display: none !important; }
      </style>
      <ha-card><div class="box">
        <video playsinline preload="metadata"></video>
        <div class="info"><span class="name" aria-live="polite"></span><span class="count"></span></div>
        <div class="empty" role="status" hidden></div>
        <div class="nav">
          ${btn('prev', 'skip-previous', tr('Précédent'))}
          ${btn('pause', 'play', tr('Lecture ou pause'))}
          ${btn('next', 'skip-next', tr('Suivant'))}
        </div>
        <div class="controls">
          <input class="seek" type="range" min="0" max="1000" value="0" aria-label="Position">
          <div class="bar">
            ${btn('sound', 'volume-off', tr('Son'))}
            <select aria-label="${tr('Filtre')}">
              <option value="all">${tr('Toutes')}</option>
            </select>
            ${btn('tag', 'sort-bool-descending', tr('Marquées d’abord'))}
            ${btn('loop', 'repeat', tr('Boucle'))}
            ${btn('reload', 'refresh', tr('Actualiser'))}
            ${btn('full', 'fullscreen', tr('Plein écran'))}
          </div>
        </div>
      </div></ha-card>`;
    const $ = (s) => root.querySelector(s);
    this.box = $('.box');
    this.video = $('video');
    this.nameEl = $('.name');
    this.countEl = $('.count');
    this.emptyEl = $('.empty');
    this.tagBtn = $('[data-a="tag"]');
    this.loopBtn = $('[data-a="loop"]');
    const seek = $('.seek');
    const icon = (a, name) => $(`[data-a="${a}"] ha-icon`).setAttribute('icon', `mdi:${name}`);
    this.video.muted = this.config.muted;
    this.box.classList.toggle('always', Boolean(this.config.nav_always));
    this.setRatio(16 / 9);

    const select = $('select');
    for (const name of DEFAUTS.buttons) {
      const el = name === 'filter' ? select : $(`[data-a="${name}"]`);
      el.hidden = !this.config.buttons.includes(name);
    }
    icon('tag', this.config.tag_icon.replace('mdi:', ''));
    this.countEl.hidden = !this.config.show_count;
    // Sans marquage, ni liste ni double tri
    if (this.mode === 'none') { select.hidden = true; this.tagBtn.hidden = true; }
    select.value = this.filter;
    select.onchange = () => { this.filter = select.value; this.apply(); };

    const actions = {
      prev: () => this.step(-1),
      next: () => this.step(1),
      pause: () => (this.video.paused ? this.video.play().catch(() => {}) : this.video.pause()),
      sound: () => { this.video.muted = !this.video.muted; },
      full: () => this.fullscreen(),
      loop: () => {
        const modes = Object.keys(BOUCLES);
        this.loop = modes[(modes.indexOf(this.loop) + 1) % modes.length];
        this.labels();
      },
      tag: () => { this.tagFirst = !this.tagFirst; this.apply(); },
      reload: () => this.load(),
    };
    root.querySelectorAll('button').forEach((b) => { b.onclick = actions[b.dataset.a]; });

    // Les boutons s'effacent après 3 s de lecture, un toucher les ramène
    const show = () => {
      this.box.classList.remove('hide');
      clearTimeout(this.hideTimer);
      if (!(this.config.controls_hide > 0)) return;
      this.hideTimer = setTimeout(() => {
        if (!this.video.paused && root.activeElement !== select) this.box.classList.add('hide');
      }, this.config.controls_hide * 1000);
    };
    this.box.onpointermove = show;
    this.box.onpointerdown = show;
    this.box.onfocusin = show;

    this.video.onplay = () => { icon('pause', 'pause'); show(); };
    this.video.onpause = () => { icon('pause', 'play'); this.box.classList.remove('hide'); };
    this.video.onvolumechange = () => icon('sound', this.video.muted ? 'volume-off' : 'volume-high');
    this.video.onloadedmetadata = () => {
      // La carte prend le format de la vidéo, donc sans bandes noires
      if (this.video.videoWidth) this.setRatio(this.video.videoWidth / this.video.videoHeight);
      seek.value = 0;
    };
    this.video.ontimeupdate = () => {
      if (this.video.duration) seek.value = (this.video.currentTime / this.video.duration) * 1000;
    };
    seek.oninput = () => {
      if (this.video.duration) this.video.currentTime = (seek.value / 1000) * this.video.duration;
    };

    this.video.onended = () => {
      if (this.loop === 'one') this.video.play().catch(() => {});
      else if (this.loop === 'list' || this.index < this.list.length - 1) this.step(1);
    };
    this.video.onplaying = () => { this.errors = 0; };
    this.video.onerror = () => {
      this.nameEl.textContent = tr('Lecture impossible (format non pris en charge ou lien expiré)');
      // Passe à la suivante, sans tourner sans fin si tout échoue
      if (++this.errors < Math.min(this.list.length, 5)) setTimeout(() => this.step(1), 2000);
    };
    this.labels();
  }

  setRatio(r) {
    this.box.style.aspectRatio = String(r);
    this.box.style.width = this.config.fit === 'height' ? `min(100%, calc((100vh - 90px) * ${r}))` : '';
  }

  labels() {
    this.loopBtn.title = tr(BOUCLES[this.loop] || BOUCLES.off);
    this.loopBtn.querySelector('ha-icon').setAttribute('icon',
      `mdi:${{ list: 'repeat', one: 'repeat-once' }[this.loop] || 'repeat-off'}`);
    this.tagBtn.setAttribute('aria-pressed', String(this.tagFirst));
  }

  async browse(id, depth, out, dirs = []) {
    if (++this.calls > 80) return; // évite de surcharger Home Assistant
    const node = await this._hass.callWS({ type: 'media_source/browse_media', media_content_id: id });
    if (id === this.config.folder) this.folderName = node.title;
    const path = [...dirs, node.title];
    for (const child of node.children || []) {
      if (child.can_expand) {
        if (depth > 1 && !ignore(child.title, this.config)) {
          await this.browse(child.media_content_id, depth - 1, out, path);
        }
      } else if (child.media_class === 'video' || String(child.media_content_type).startsWith('video')) {
        // Une même vidéo peut être rangée dans plusieurs dossiers : une seule entrée
        const v = out.get(child.media_content_id) || { item: child, dirs: new Set(), subs: new Set() };
        path.forEach((d) => v.dirs.add(d));
        path.slice(1).forEach((d) => v.subs.add(d));
        out.set(child.media_content_id, v);
      }
    }
  }

  parse({ item, dirs, subs }) {
    const id = item.media_content_id;
    const file = decodeURIComponent(id.split('/').pop());
    const d = lireDate([file, item.title], this.config);
    const src = this.config.tag_source;
    const text = [...(src !== 'folder' ? [file, item.title] : []), ...(src !== 'file' ? dirs : [])].join(' ');
    let marks = [];
    if (this.mode === 'auto') marks = [
      ...MARQUES.filter(([, re]) => re.test(text)).map(([nom]) => nom),
      ...(this.config.tags || []).filter((t) => text.toLowerCase().includes(t.toLowerCase())),
    ];
    if (this.mode === 'manual') {
      marks = (this.config.tags || []).filter((t) => text.toLowerCase().includes(t.toLowerCase()));
    }
    const tag = this.mode === 'manual' ? this.tagRe.test(text) : marks.length > 0;
    const folders = this.mode !== 'none' && src !== 'file' ? [...subs] : [];
    return { folders, id, title: item.title, date: d?.date || '', timed: Boolean(d?.timed), tag, marks };
  }

  async load() {
    if (!this._hass) return;
    if (this.loading) { this.again = true; return; }
    this.loading = true;
    const gen = this.gen;
    this.loaded = true;
    if (!this.all.length) this.nameEl.textContent = tr('Chargement…');
    try {
      if (!this.config.folder || this.config.folder === RACINE) {
        this.nameEl.textContent = '';
        this.emptyEl.textContent = tr('Choisissez un dossier média dans la configuration de la carte.');
        this.emptyEl.hidden = false;
        return;
      }
      const out = new Map();
      this.calls = 0;
      await this.browse(this.config.folder, this.config.depth, out);
      if (gen !== this.gen) return; // configuration modifiée entre-temps
      this.all = [...out.values()].map((v) => this.parse(v));
      this.apply(true);
    } catch (e) {
      this.nameEl.textContent = tr('Dossier illisible : {e}', { e: e.message || e.code });
    } finally {
      if (gen === this.gen) {
        this.loading = false;
        if (this.again) { this.again = false; this.load(); }
      }
    }
  }

  apply(keep = false) {
    const currentId = this.list[this.index]?.id;
    const usable = this.mode !== 'none';
    const noms = [...new Set([...(this.config.tags || []), ...this.all.flatMap((v) => v.marks)])];
    this.tagLabel = this.config.tag_label || noms.map((n) => tr(n)).join(' / ') || tr('Marquées');
    const select = this.shadowRoot.querySelector('select');
    // Les choix de marquage n'existent que si une vidéo est marquée
    // (le filtre déjà actif reste proposé, pour pouvoir le comprendre et le quitter)
    const marked = this.all.some((v) => v.tag);
    const presentes = [...new Set(this.all.flatMap((v) => v.marks))];
    if (this.filter.startsWith('m:') && !presentes.includes(this.filter.slice(2))) presentes.push(this.filter.slice(2));
    const options = [['all', tr('Toutes')]];
    if (usable) {
      presentes.forEach((m) => options.push([`m:${m}`,
        presentes.length === 1 && this.config.tag_label ? this.config.tag_label : tr(m)]));
      // Choix global : filtre au démarrage, ou ancienne règle sans mots séparés
      if (this.filter === 'tag' || (marked && !presentes.length)) options.push(['tag', this.tagLabel]);
      if (marked || this.filter === 'no_tag') options.push(['no_tag', tr('Sans marque')]);
    }
    const dossiers = new Set(this.all.flatMap((v) => v.folders));
    if (this.filter.startsWith('d:')) dossiers.add(this.filter.slice(2));
    [...dossiers].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .forEach((d) => options.push([`d:${d}`, `📁 ${d.split(' > ').pop()}`]));
    select.replaceChildren(...options.map(([value, label]) => new Option(label, value)));
    select.value = usable ? this.filter : 'all';
    select.hidden = !usable || !this.config.buttons.includes('filter');
    this.tagBtn.hidden = !usable || !marked || !this.config.buttons.includes('tag');
    if (!usable) { this.filter = 'all'; select.value = 'all'; this.tagFirst = false; }
    const dir = this.config.sort === 'oldest' ? 1 : -1;
    this.list = this.all
      .filter((v) => this.filter === 'all' || (this.filter.startsWith('m:')
        ? v.marks.includes(this.filter.slice(2)) : this.filter.startsWith('d:')
        ? v.folders.includes(this.filter.slice(2)) : (this.filter === 'tag') === v.tag))
      .sort((a, b) =>
        (this.tagFirst ? b.tag - a.tag : 0) ||
        dir * (a.date.localeCompare(b.date) || a.title.localeCompare(b.title, undefined, { numeric: true })))
      .slice(0, this.config.max_items);
    this.labels();
    const found = keep ? this.list.findIndex((v) => v.id === currentId) : -1;
    if (found >= 0) {
      this.index = found;      // la lecture en cours n'est pas interrompue
      this.header();
      return;
    }
    this.index = 0;
    if (this.list.length) {
      this.play(this.config.autoplay);
    } else {
      this.seq++;
      this.video.removeAttribute('src');
      this.video.load();
      this.nameEl.textContent = '';
      this.countEl.textContent = '';
      const filtre = { all: tr('Toutes'), tag: this.tagLabel, no_tag: tr('Sans marque') }[this.filter] || (this.filter.startsWith('m:') ? tr(this.filter.slice(2)) : this.filter.slice(2).split(' > ').pop());
      this.emptyEl.textContent =
        tr('Il n’y a aucune vidéo dans le dossier « {d} » pour le filtre « {f} ».', { d: this.folderName, f: filtre });
      this.emptyEl.hidden = false;
      this.box.classList.remove('hide');
      this.setRatio(16 / 9);
    }
  }

  header() {
    this.emptyEl.hidden = true;
    const v = this.list[this.index];
    const c = this.config;
    const parts = [];
    if (c.show_title) parts.push(c.title || tr('Vidéos'));
    if (v.date && (c.show_date || c.show_time)) {
      const n = [[0, 4], [4, 6], [6, 8], [8, 10], [10, 12]].map(([a, b]) => Number(v.date.slice(a, b)));
      const d = new Date(n[0], n[1] - 1, n[2], n[3], n[4]);
      const lang = this._hass.language;
      if (c.show_date) parts.push(d.toLocaleDateString(lang, { weekday: 'short', day: 'numeric', month: 'short' }));
      if (c.show_time && v.timed) parts.push(d.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' }));
    }
    if (c.show_filename) parts.push(v.title);
    this.nameEl.textContent = parts.join(' · ');
    this.countEl.textContent = `${this.index + 1} / ${this.list.length}`;
  }

  step(delta) {
    const n = this.list.length;
    if (!n) return;
    this.index = (this.index + delta + n) % n;
    this.play(true);
  }

  async play(start) {
    const seq = ++this.seq;
    this.header();
    try {
      // URL signée demandée juste avant la lecture, car elle expire
      const { url } = await this._hass.callWS({
        type: 'media_source/resolve_media',
        media_content_id: this.list[this.index].id,
      });
      if (seq !== this.seq) return; // un autre clic est passé entre-temps
      this.video.src = url;
      if (start) await this.video.play().catch(() => {});
    } catch (e) {
      if (seq === this.seq) this.nameEl.textContent = tr('Vidéo indisponible : {e}', { e: e.message || e.code });
    }
  }

  fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (this.box.requestFullscreen) this.box.requestFullscreen();
    else this.video.webkitEnterFullscreen?.(); // iPhone
  }
}

const liste = (options, extra = {}) => ({ select: { mode: 'dropdown', options, ...extra } });
const choix = (o) => Object.entries(o).map(([value, label]) => ({ value, label: tr(label) }));
const nombre = (min, max) => ({ number: { min, max, mode: 'box' } });
const champ = (name, label, selector) => ({ name, label: tr(label), selector });
const bool = (name, label) => champ(name, label, { boolean: {} });
const section = (title, schema) => ({ type: 'expandable', name: '', flatten: true, title: tr(title), schema });

class SimpleMediaVideoCardEditor extends HTMLElement {
  setConfig(config) {
    this.config = { ...config };
    // Ancienne option tag_regex : convertie en marques que l'on peut retirer
    const old = this.config.tag_regex;
    if (old !== undefined) {
      delete this.config.tag_regex;
      if (old && !this.config.tags?.length) this.config.tags = old.split('|');
      const cleaned = { ...this.config };
      setTimeout(() => this.dispatchEvent(new CustomEvent('config-changed',
        { detail: { config: cleaned }, bubbles: true, composed: true })));
    }
    this.render();
  }

  set hass(hass) {
    this._hass = hass;
    choisirLangue(hass);
    this.render();
  }

  async browse(id) {
    return this._hass.callWS({ type: 'media_source/browse_media', media_content_id: id });
  }

  // Parcours niveau par niveau, quelle que soit la profondeur
  async openFolder(id) {
    this.opened = id;
    this.parents = this.parents || {};
    try {
      const node = await this.browse(id);
      if (id !== this.opened) return;
      const subs = (node.children || []).filter((c) => c.can_expand);
      subs.forEach((c) => { this.parents[c.media_content_id] = id; });
      const up = id === RACINE ? [] : [{ value: this.parents[id] || RACINE,
        label: this.parents[id] ? tr('⬆ Remonter d’un niveau') : tr('⬆ Revenir à la racine') }];
      this.folders = [
        { value: id, label: `✔ ${id === RACINE ? tr('Racine') : node.title}` }, ...up,
        ...subs.map((c) => ({ value: c.media_content_id, label: `📁 ${c.title}` })),
      ];
    } catch (e) {
      this.folders = [{ value: RACINE, label: tr('⬆ Revenir à la racine') }];
    }
    this.render();
  }

  // Propose les mots des noms de fichiers et les noms de sous-dossiers
  async scanTags(folder) {
    this.scanned = folder;
    this.sample = null;
    const counts = new Map();
    const dirs = new Set();
    const c0 = { ...DEFAUTS, ...this.config };
    let calls = 0;
    const walk = async (id, depth) => {
      if (++calls > 30) return;
      for (const c of (await this.browse(id)).children || []) {
        if (c.can_expand) {
          dirs.add(c.title);
          if (depth > 1) await walk(c.media_content_id, depth - 1);
          continue;
        }
        const file = decodeURIComponent(c.media_content_id.split('/').pop());
        this.sample = this.sample || [file, c.title];
        const words = file.replace(/\.\w{2,4}$/, '').replace(new RegExp(c0.date_regex), '').split(/[_\-. ]+/)
          .filter((w) => w.length > 1 && !/^\d+$/.test(w));
        const emojis = String(c.title).match(/\p{Extended_Pictographic}/gu) || [];
        new Set([...words, ...emojis]).forEach((w) => counts.set(w, (counts.get(w) || 0) + 1));
      }
    };
    try { if (folder !== RACINE) await walk(folder, c0.depth); } catch (e) { /* saisie manuelle */ }
    if (folder !== this.scanned) return;
    this.found = [
      ...[...counts].sort((a, b) => b[1] - a[1]).slice(0, 15)
        .map(([value, n]) => ({ value, label: `${value} (${tr('{n} vidéos', { n })})` })),
      ...[...dirs].slice(0, 20).map((value) => ({ value, label: `📁 ${value}` })),
    ];
    this.render();
  }

  render() {
    if (!this._hass || !this.config) return;
    const data = { ...DEFAUTS, ...this.config };
    const dossier = data.folder || RACINE;
    if (dossier !== this.opened) this.openFolder(dossier);
    if (dossier !== this.scanned) this.scanTags(dossier);
    if (!this.form) {
      this.form = document.createElement('ha-form');
      this.form.computeLabel = (s) => s.label || s.title;
      this.form.computeHelper = (s) => {
        if (s.name !== 'date_format' || !this.sample) return undefined;
        const d = lireDate(this.sample, this.form.data)?.date;
        const lu = d ? `${d.slice(6, 8)}/${d.slice(4, 6)}/${d.slice(0, 4)} ${d.slice(8, 10)}:${d.slice(10, 12)}`
          : tr('date non reconnue');
        return tr('Exemple « {t} » : {d}', { t: this.sample[1], d: lu });
      };
      this.form.addEventListener('value-changed', (e) => {
        const config = { ...e.detail.value };
        for (const [k, v] of Object.entries(DEFAUTS)) {
          if (k !== 'folder' && JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
        }
        this.config = config;
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
        this.render();
      });
      this.appendChild(this.form);
    }
    this.form.hass = this._hass;
    data.tag_mode = modeMarque(data);
    this.form.data = data;
    this.form.schema = [
      section('Source', [
        champ('folder', 'Dossier (ouvrez un niveau à la fois)', liste(this.folders || [], { custom_value: true })),
        champ('entity', 'Entité qui actualise la liste', { entity: {} }),
        champ('skip_folders', 'Ignorer les sous-dossiers contenant', liste([], { multiple: true, custom_value: true })),
        champ('depth', 'Niveaux de sous-dossiers (1 = aucun)', nombre(1, 6)),
        champ('max_items', 'Nombre maximal de vidéos', nombre(1, 1000)),
      ]),
      section('Marquage', [
        champ('tag_mode', 'Mode', liste(choix({ auto: 'Automatique', manual: 'Manuel', none: 'Aucun marquage' }))),
        champ('tag_source', 'Chercher dans', liste(choix({ both: 'Fichiers et dossiers',
          file: 'Noms des fichiers', folder: 'Noms des dossiers' }))),
        ...(data.tag_mode !== 'none' ? [
          champ('tags', 'Mots à marquer (choisir ou saisir puis Entrée)', liste(this.found || [], { multiple: true, custom_value: true })),
          champ('tag_label', 'Libellé (vide = automatique)', { text: {} }),
        ] : []),
        champ('tag_icon', 'Icône du double tri', { icon: {} }),
        champ('filter', 'Filtre au démarrage', liste(choix({ all: 'Toutes', tag: 'Marquées', no_tag: 'Sans marque' }))),
        bool('tag_first', 'Marquées d’abord'),
      ]),
      section('Date dans le nom', [
        champ('date_format', 'Format (YYYY MM DD HH mm ss)', liste(
          [{ value: 'auto', label: tr('Détection automatique') }, ...FORMATS.map((f) => ({ value: f, label: f }))],
          { custom_value: true })),
      ]),
      section('Affichage', [
        bool('show_title', 'Afficher le titre'), champ('title', 'Titre', { text: {} }),
        bool('show_date', 'Afficher la date'), bool('show_time', 'Afficher l’heure'),
        bool('show_filename', 'Afficher le nom du fichier'), bool('show_count', 'Afficher le compteur'),
        champ('fit', 'Adapter la vidéo', liste(choix({ width: 'À la largeur de la carte',
          height: 'À la hauteur de l’écran' }))),
      ]),
      section('Boutons', [
        champ('controls_hide', 'Effacer après X secondes (0 = toujours affichés)', nombre(0, 60)),
        bool('nav_always', 'Précédent et Suivant toujours visibles'),
        champ('buttons', 'Boutons visibles', { select: { multiple: true, mode: 'list', options: choix({
          prev: 'Précédent', pause: 'Lecture / pause', next: 'Suivant', sound: 'Son', filter: 'Filtre',
          tag: 'Double tri', loop: 'Boucle', reload: 'Actualiser', full: 'Plein écran' }) } }),
      ]),
      section('Lecture', [
        champ('sort', 'Ordre', liste(choix({ newest: 'Plus récentes d’abord', oldest: 'Plus anciennes d’abord' }))),
        champ('loop', 'Boucle', liste(choix({ list: 'Liste', one: 'Vidéo', off: 'Non' }))),
        bool('autoplay', 'Démarrage automatique'), bool('muted', 'Son coupé au départ'),
        champ('refresh', 'Actualisation en secondes (0 = jamais)', nombre(0, 3600)),
      ]),
    ];
  }
}
customElements.define('simple-media-video-card-editor', SimpleMediaVideoCardEditor);

customElements.define('simple-media-video-card', SimpleMediaVideoCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'simple-media-video-card',
  name: 'Simple Media Video Card',
  description: 'Plays the videos of a media folder in a loop',
});

// Ancien nom, pour que les tableaux de bord existants continuent de fonctionner
customElements.define('media-loop-card', class extends SimpleMediaVideoCard {});
