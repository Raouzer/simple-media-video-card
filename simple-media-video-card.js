/* simple-media-video-card v1.2.2 : plays the videos of a Media folder in a loop */

// Translations (key = French text). English is used for other languages.
const TEXTES = {
  'Personnaliser l’icône de…': ['Customise the icon of…', 'Icoon aanpassen van…', 'Symbol anpassen für…'],
  'Ajouter': ['Add', 'Toevoegen', 'Hinzufügen'],
  'Vide = icône par défaut. Videz le champ pour retirer la marque de la liste.': ['Empty = default icon. Clear the field to remove the mark from the list.', 'Leeg = standaardicoon. Maak het veld leeg om de markering uit de lijst te halen.', 'Leer = Standardsymbol. Feld leeren, um die Markierung aus der Liste zu entfernen.'],
  'Icônes de détection': ['Detection icons', 'Detectie-iconen', 'Erkennungssymbole'],
  'Parcourir les dossiers': ['Browse folders', 'Mappen doorzoeken', 'Ordner durchsuchen'],
  'Adresse du dossier (avancé)': ['Folder address (advanced)', 'Mapadres (geavanceerd)', 'Ordneradresse (erweitert)'],
  'Dossier choisi : {d}': ['Chosen folder: {d}', 'Gekozen map: {d}', 'Gewählter Ordner: {d}'],
  'Mots à ignorer (ex. nom de la caméra)': ['Words to ignore (e.g. camera name)', 'Te negeren woorden (bijv. cameranaam)', 'Zu ignorierende Wörter (z. B. Kameraname)'],
  'Détections automatiques désactivées': ['Disabled automatic detections', 'Uitgeschakelde automatische detecties', 'Deaktivierte automatische Erkennungen'],
  'Afficher l’icône de détection': ['Show the detection icon', 'Detectiepictogram tonen', 'Erkennungssymbol anzeigen'],
  'Revenir à la vidéo la plus récente à l’actualisation': ['Jump to the latest video on refresh', 'Bij vernieuwen naar de nieuwste video springen', 'Beim Aktualisieren zur neuesten Video springen'],
  'Actualisation en cours…': ['Refreshing…', 'Vernieuwen…', 'Wird aktualisiert…'],
  'Afficher l’indicateur d’actualisation': ['Show the refresh indicator', 'Vernieuwingsindicator tonen', 'Aktualisierungsanzeige anzeigen'],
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
  'Entités qui actualisent la liste': ['Entities that refresh the list', 'Entiteiten die de lijst vernieuwen', 'Entitäten, die die Liste aktualisieren'],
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
  folder: '',          // chosen by the user
  title: '',
  // Groups: year, month, day, hour, minute, second (time is optional)
  date_regex: '(\\d{4})-?(\\d{2})-?(\\d{2})(?:[ _T-]*(\\d{2})[-:h]?(\\d{2})[-:]?(\\d{2})?)?',
  tag_label: '',
  sort: 'newest',      // newest | oldest
  tag_first: false,    // two-level sort: marked first, then by date
  filter: 'all',       // all | tag | no_tag
  loop: 'list',        // list | one | off
  autoplay: true,
  muted: true,
  depth: 3,            // subfolder levels explored
  max_items: 200,
  refresh: 300,        // secondes, 0 = jamais
  controls_hide: 3,    // seconds before the buttons hide, 0 = always shown
  entity: '',          // entity whose change reloads the list (still supported)
  entities: [],        // entities whose change reloads the list
  tag_mode: '',        // auto | manual | none (empty = deduced from the configuration)
  tag_source: 'both',  // file | folder | both
  date_format: 'auto', // ex. YYYY-MM-DD_HH-mm-ss
  skip_folders: [],    // subfolders skipped if their name contains one of these words
  refresh_latest: false, // on refresh, jump to the most recent video
  ignore_words: [],    // words removed from names before detecting marks (e.g. a camera name)
  marks_off: [],       // automatic marks to disable: prey, person, vehicle, bicycle, animal, cat, dog, package, visitor, face
  show_mark_icon: true, // icon of the detected type, under the counter
  mark_icons: {},      // own icon per mark: automatic id (prey, person…) or manual word -> mdi:icon-name
  show_refresh: true,  // small spinner while the list is being refreshed
  nav_always: false,   // Previous and Next stay visible, semi-transparent
  tags: [],            // words that mark a video
  tag_icon: 'mdi:sort-bool-descending',
  show_title: true, show_date: true, show_time: true, show_filename: false, show_count: true,
  buttons: ['prev', 'pause', 'next', 'sound', 'filter', 'tag', 'loop', 'reload', 'full'],
};
const echappe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RACINE = 'media-source://';
// Whole words only ("_" and digits separate words), plural accepted
const mot = (m) => new RegExp(`(?<![a-zà-ÿ])(?:${m})s?(?![a-zà-ÿ])`, 'i');
const MARQUES = [
  ['🐭 Proie', mot('prey|proie|🐭'), 'prey'], ['Personne', mot('person|personne|people'), 'person'],
  ['Véhicule', mot('vehicle|véhicule|car|truck'), 'vehicle'], ['Vélo', mot('bicycle|bike|vélo'), 'bicycle'],
  ['Animal', mot('animal|pet'), 'animal'], ['Chat', mot('cat|chat'), 'cat'], ['Chien', mot('dog|chien'), 'dog'],
  ['Colis', mot('package|colis'), 'package'], ['Visiteur', mot('visitor|visiteur'), 'visitor'],
  ['Visage', mot('face|visage'), 'face'],
];
const FORMATS = ['YYYY-MM-DD_HH-mm-ss', 'YYYY-MM-DD HH:mm:ss', 'YYYYMMDD_HHmmss', 'YYYYMMDDHHmmss',
  'DD-MM-YYYY_HH-mm-ss', 'DD/MM/YYYY HH:mm:ss', 'MM/DD/YY HH:mm:ss', 'YYYY-MM-DD'];
const modeMarque = (c) => c.tag_mode || (c.tags?.length ? 'manual' : 'auto');

// Returns a YYYYMMDDhhmmss date read from the file name or the title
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
// Icon of each automatic mark; any other (manual) mark gets a generic tag
const ICONES = { '🐭 Proie': 'rodent', Personne: 'account', Véhicule: 'car', Vélo: 'bicycle', Animal: 'paw',
  Chat: 'cat', Chien: 'dog', Colis: 'package-variant-closed', Visiteur: 'doorbell', Visage: 'face-recognition' };
// File name from a media id; local ids are not always URL encoded ("100% zoom.mp4"), so keep the raw name if decoding fails
const nomFichier = (id) => {
  const brut = String(id).split('/').pop();
  try { return decodeURIComponent(brut); } catch (e) { return brut; }
};
const IDENT = Object.fromEntries(MARQUES.map(([nom, , ident]) => [nom, ident]));
const mdi = (i) => (String(i).includes(':') ? String(i) : `mdi:${i}`);
const BOUCLES = { list: 'Boucle : liste', one: 'Boucle : vidéo', off: 'Boucle : non' };

class SimpleMediaVideoCard extends HTMLElement {
  static getConfigElement() { return document.createElement('simple-media-video-card-editor'); }
  static getStubConfig() { return { folder: '' }; }

  setConfig(config) {
    this.raw = config;
    this.config = { ...DEFAUTS, ...config };
    const tags = this.config.tags || [];
    this.mode = modeMarque(this.config);
    // In manual mode, an empty list means no marks
    // Words removed from the names before any detection (for example the name of a camera)
    const ignorer = (this.config.ignore_words || []).filter(Boolean);
    this.ignoreRe = ignorer.length ? new RegExp(ignorer.map(echappe).join('|'), 'gi') : null;
    this.marksOff = new Set(this.config.marks_off || []);
    this.tagRe = new RegExp(tags.length ? tags.map(echappe).join('|') : '(?!)', 'i');
    this.loading = false;
    this.again = false;
    this.entityKeys = {};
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
    // The card is rebuilt if the language differs from the one in use
    if (this.config && this.lang !== LANGUE) {
      const loaded = this.loaded;
      this.lang = LANGUE;
      if (loaded || avant !== LANGUE) this.setConfig(this.raw);
    }
    if (!this.config) return;
    // Every watched entity counts; several changes at once trigger a single reload
    const ids = [...new Set([this.config.entity, ...(this.config.entities || [])].filter(Boolean))];
    let changed = false;
    for (const id of ids) {
      const st = hass.states[id];
      const key = st && !['unknown', 'unavailable'].includes(st.state)
        ? `${st.state}|${st.attributes.media_content_id}` : undefined;
      if (key !== undefined && key !== this.entityKeys[id]) {
        this.entityKeys[id] = key;
        changed = true;
      }
    }
    if (!this.loaded || changed) this.load();
  }

  connectedCallback() {
    clearInterval(this.timer);
    if (this.config?.refresh > 0) {
      this.timer = setInterval(() => this.load(), this.config.refresh * 1000);
    }
    // Coming back to the page: the browser paused the video when the card left the page, resume it
    if (this.config?.autoplay && this.video && this.list?.length && this.video.paused) {
      this.video.play().catch(() => { /* blocked by the browser: the Play button stays available */ });
    }
  }

  disconnectedCallback() {
    clearInterval(this.timer);
    this.video?.pause();
  }

  // Config proposed by the "By card" picker; without a folder the card shows a placeholder preview
  static getStubConfig() { return {}; }

  getCardSize() { return 8; }
  // Sections view: default size and limits of the columns / rows selector
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6, min_rows: 3 }; }

  build() {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    const btn = (a, icon, label) =>
      `<button data-a="${a}" title="${label}" aria-label="${label}"><ha-icon icon="mdi:${icon}"></ha-icon></button>`;
    root.innerHTML = `
      <style>
        :host { display: block; height: 100%; }
        ha-card { overflow: hidden; height: 100%; }
        /* Height 100% only counts when the layout gives the card a fixed height (sections view, rows set);
           otherwise the height follows the video ratio */
        .box { position: relative; margin: 0 auto; background: #000; color: #fff; aspect-ratio: 16/9; width: 100%; height: 100%;
          container-type: size; }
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
        .sync { --mdc-icon-size: 20px; display: inline-flex; align-items: center; opacity: .9; }
        .sync ha-icon { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .sync ha-icon { animation: blink 1.2s ease-in-out infinite; }
          @keyframes blink { 50% { opacity: .3; } } }
        .marks { position: absolute; top: 42px; right: 10px; display: flex; flex-direction: column; gap: 6px; }
        .mark { --mdc-icon-size: 22px; width: 32px; height: 32px; border-radius: 50%; background: #0007;
          display: flex; align-items: center; justify-content: center; }
        .empty { position: absolute; inset: 0 0 90px; display: flex; align-items: center; justify-content: center;
          flex-direction: column; gap: 10px; padding: 12px; text-align: center; font-size: clamp(16px, 4.5vw, 22px); font-weight: 600;
          pointer-events: none; }
        .empty ha-icon { --mdc-icon-size: 64px; opacity: .75; }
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
        /* Small card (3 or 6 columns, few rows): smaller buttons, one-line title, nothing overlaps */
        @container (max-width: 480px) or (max-height: 270px) {
          .info { padding: 6px 8px; font-size: 13px; }
          .name { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .controls { padding: 4px 8px 6px; }
          .bar { flex-wrap: nowrap; gap: 0; }
          button, select { height: 32px; min-width: 32px; }
          .bar button { --mdc-icon-size: 20px; flex: none; }
          select { max-width: 96px; min-width: 0; font-size: 13px; }
          .nav button { width: 44px; height: 44px; --mdc-icon-size: 28px; }
          .nav [data-a="prev"] { left: 6px; }
          .nav [data-a="next"] { right: 6px; }
          .marks { top: 34px; right: 8px; gap: 4px; }
          .mark { --mdc-icon-size: 18px; width: 26px; height: 26px; }
          .empty { inset: 0 0 70px; }
          .empty ha-icon { --mdc-icon-size: 44px; }
        }
        /* Very small card */
        @container (max-width: 300px) or (max-height: 190px) {
          .info { font-size: 12px; }
          .bar button { min-width: 28px; height: 28px; --mdc-icon-size: 18px; }
          select { height: 28px; max-width: 70px; font-size: 12px; }
          .nav button { width: 36px; height: 36px; --mdc-icon-size: 24px; }
          .mark { width: 22px; height: 22px; --mdc-icon-size: 15px; }
        }
      </style>
      <ha-card><div class="box">
        <video playsinline preload="metadata"></video>
        <div class="info"><span class="name" aria-live="polite"></span><span class="sync" role="status" hidden><ha-icon icon="mdi:sync"></ha-icon></span><span class="count"></span></div>
        <div class="marks"></div>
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
    this.syncEl = $('.sync');
    this.marksEl = $('.marks');
    this.syncEl.title = tr('Actualisation en cours…');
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
    // Without marking, no filter list and no two-level sort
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

    // The buttons hide after a few seconds of playback, a touch brings them back
    const arm = () => {
      clearTimeout(this.hideTimer);
      if (!(this.config.controls_hide > 0)) return;
      this.hideTimer = setTimeout(() => {
        if (!this.video.paused && root.activeElement !== select) this.box.classList.add('hide');
      }, this.config.controls_hide * 1000);
    };
    const show = () => { this.box.classList.remove('hide'); arm(); };
    this.box.onpointermove = show;
    this.box.onpointerdown = show;
    this.box.onfocusin = show;

    // Only the user brings the buttons back: a new video (end of the previous one, Next, refresh)
    // does not show them again if they were hidden
    this.video.onplay = () => { icon('pause', 'pause'); if (!this.box.classList.contains('hide')) arm(); };
    this.video.onpause = () => { icon('pause', 'play'); if (!this.video.ended) this.box.classList.remove('hide'); };
    this.video.onvolumechange = () => icon('sound', this.video.muted ? 'volume-off' : 'volume-high');
    this.video.onloadedmetadata = () => {
      // The card takes the video's aspect ratio, so there are no black bars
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
      // Moves to the next video, without looping forever if everything fails
      if (++this.errors < Math.min(this.list.length, 5)) setTimeout(() => this.step(1), 2000);
    };
    this.labels();
  }

  setRatio(r) {
    this.box.style.aspectRatio = String(r);
  }

  labels() {
    this.loopBtn.title = tr(BOUCLES[this.loop] || BOUCLES.off);
    this.loopBtn.querySelector('ha-icon').setAttribute('icon',
      `mdi:${{ list: 'repeat', one: 'repeat-once' }[this.loop] || 'repeat-off'}`);
    this.tagBtn.setAttribute('aria-pressed', String(this.tagFirst));
  }

  async browse(id, depth, out, dirs = []) {
    if (++this.calls > 80) return; // avoids overloading Home Assistant
    const node = await this._hass.callWS({ type: 'media_source/browse_media', media_content_id: id });
    if (id === this.config.folder) this.folderName = node.title;
    const path = [...dirs, node.title];
    for (const child of node.children || []) {
      if (child.can_expand) {
        if (depth > 1 && !ignore(child.title, this.config)) {
          await this.browse(child.media_content_id, depth - 1, out, path);
        }
      } else if (child.media_class === 'video' || String(child.media_content_type).startsWith('video')) {
        // The same video can sit in several folders: keep a single entry
        const v = out.get(child.media_content_id) || { item: child, dirs: new Set(), subs: new Set() };
        path.forEach((d) => v.dirs.add(d));
        path.slice(1).forEach((d) => v.subs.add(d));
        out.set(child.media_content_id, v);
      }
    }
  }

  parse({ item, dirs, subs }) {
    const id = item.media_content_id;
    const file = nomFichier(id);
    const d = lireDate([file, item.title], this.config);
    const src = this.config.tag_source;
    let text = [...(src !== 'folder' ? [file, item.title] : []), ...(src !== 'file' ? dirs : [])].join(' ');
    if (this.ignoreRe) text = text.replace(this.ignoreRe, ' ');
    let marks = [];
    if (this.mode === 'auto') marks = [
      ...MARQUES.filter(([, re, ident]) => !this.marksOff.has(ident) && re.test(text)).map(([nom]) => nom),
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
    const shownAt = Date.now();
    if (this.config.show_refresh) this.syncEl.hidden = false;
    if (!this.all.length) this.nameEl.textContent = tr('Chargement…');
    try {
      if (!this.config.folder || this.config.folder === RACINE) {
        this.nameEl.textContent = '';
        const pic = document.createElement('ha-icon');
        pic.setAttribute('icon', 'mdi:play-box-multiple');
        const msg = document.createElement('div');
        msg.textContent = tr('Choisissez un dossier média dans la configuration de la carte.');
        this.emptyEl.replaceChildren(pic, msg);
        this.emptyEl.hidden = false;
        return;
      }
      const out = new Map();
      this.calls = 0;
      await this.browse(this.config.folder, this.config.depth, out);
      if (gen !== this.gen) return; // configuration changed in the meantime
      const hadVideos = this.all.length > 0;
      this.all = [...out.values()].map((v) => this.parse(v));
      this.apply(true, Boolean(this.config.refresh_latest) && hadVideos);
    } catch (e) {
      this.nameEl.textContent = tr('Dossier illisible : {e}', { e: e.message || e.code });
    } finally {
      if (gen === this.gen) {
        // Keep the indicator visible for at least 1 s, so a fast refresh can be noticed
        const reste = Math.max(0, 1000 - (Date.now() - shownAt));
        const sync = this.syncEl;
        clearTimeout(this.syncTimer);
        this.syncTimer = setTimeout(() => { if (!this.loading) sync.hidden = true; }, reste);
        this.loading = false;
        if (this.again) { this.again = false; this.load(); }
      }
    }
  }

  apply(keep = false, latest = false) {
    const currentId = this.list[this.index]?.id;
    const usable = this.mode !== 'none';
    const noms = [...new Set([...(this.config.tags || []), ...this.all.flatMap((v) => v.marks)])];
    this.tagLabel = this.config.tag_label || noms.map((n) => tr(n)).join(' / ') || tr('Marquées');
    const select = this.shadowRoot.querySelector('select');
    // Marking choices exist only if a video is marked
    // (the active filter stays listed, so it can be understood and left)
    const marked = this.all.some((v) => v.tag);
    const presentes = [...new Set(this.all.flatMap((v) => v.marks))];
    if (this.filter.startsWith('m:') && !presentes.includes(this.filter.slice(2))) presentes.push(this.filter.slice(2));
    const options = [['all', tr('Toutes')]];
    if (usable) {
      presentes.forEach((m) => options.push([`m:${m}`,
        presentes.length === 1 && this.config.tag_label ? this.config.tag_label : tr(m)]));
      // Global choice, kept only when it is the filter set at start
      if (this.filter === 'tag') options.push(['tag', this.tagLabel]);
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
    if (latest && this.list.length) {
      // Most recent video by date, whatever the sort order (the first one wins a tie)
      let best = -1;
      this.list.forEach((v, i) => { if (v.date && (best < 0 || v.date > this.list[best].date)) best = i; });
      if (best >= 0 && best !== found) {
        this.index = best;
        this.play(found < 0 ? this.config.autoplay : !this.video.paused);
        return;
      }
    }
    if (found >= 0) {
      this.index = found;      // the current playback is not interrupted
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
      this.marksEl.replaceChildren();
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
    this.marksEl.replaceChildren(...(c.show_mark_icon ? v.marks : []).map((m) => {
      const badge = document.createElement('span');
      badge.className = 'mark';
      badge.title = tr(m);
      const icon = document.createElement('ha-icon');
      const own = (c.mark_icons || {})[IDENT[m] || m];
      icon.setAttribute('icon', own ? mdi(own) : `mdi:${ICONES[m] || 'tag'}`);
      badge.append(icon);
      return badge;
    }));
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
      // Signed URL requested just before playback, because it expires
      const { url } = await this._hass.callWS({
        type: 'media_source/resolve_media',
        media_content_id: this.list[this.index].id,
      });
      if (seq !== this.seq) return; // another click happened in the meantime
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
const section = (key, schema) => ({ key, title: tr(key), schema });

class SimpleMediaVideoCardEditor extends HTMLElement {
  setConfig(config) {
    this.config = { ...config };
    // The single `entity` option is moved into the `entities` list
    if (this.config.entity) {
      this.config.entities = [...new Set([this.config.entity, ...(this.config.entities || [])])];
      delete this.config.entity;
      const migrated = { ...this.config };
      setTimeout(() => this.dispatchEvent(new CustomEvent('config-changed',
        { detail: { config: migrated }, bubbles: true, composed: true })));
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

  // Folder tree: the arrow unfolds a folder (one level loaded at a time), a click on the name chooses it
  async loadNode(id) {
    this.tree = this.tree || {};
    this.tree[id] = { loading: true };
    this.treeVer = (this.treeVer || 0) + 1;
    this.render();
    try {
      const node = await this.browse(id);
      this.tree[id] = { children: (node.children || []).filter((c) => c.can_expand)
        .map((c) => ({ id: c.media_content_id, title: c.title })) };
    } catch (e) {
      this.tree[id] = { children: [] };
    }
    this.treeVer++;
    this.render();
  }

  toggleNode(id) {
    this.expanded = this.expanded || new Set();
    if (this.expanded.has(id)) this.expanded.delete(id);
    else {
      this.expanded.add(id);
      if (!(this.tree && this.tree[id])) this.loadNode(id);
    }
    this.treeVer = (this.treeVer || 0) + 1;
    this.render();
  }

  chooseFolder(id) {
    const config = { ...this.config, folder: id };
    this.config = config;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
    this.render();
  }

  drawTree(chosen) {
    const box = this.treeEl;
    const top = box.scrollTop;
    box.textContent = '';
    const row = (id, title, depth, known) => {
      const open = this.expanded.has(id);
      const node = this.tree[id];
      const div = document.createElement('div');
      const sel = id === chosen;
      div.style.cssText = `display: flex; align-items: center; padding: 2px 6px 2px ${6 + depth * 20}px; min-height: 32px; ` +
        (sel ? 'background: color-mix(in srgb, var(--primary-color) 22%, transparent); font-weight: 500;' : '');
      const arrow = document.createElement('span');
      arrow.style.cssText = 'width: 28px; height: 28px; line-height: 28px; text-align: center; flex: none; cursor: pointer; user-select: none;';
      const vide = known && node && node.children && !node.children.length;
      arrow.style.cssText += 'display: flex; align-items: center; justify-content: center; --mdc-icon-size: 20px; color: var(--secondary-text-color);';
      if (vide) arrow.style.cursor = 'default';
      else if (node && node.loading) arrow.textContent = '…';
      else { const ic = document.createElement('ha-icon'); ic.setAttribute('icon', open ? 'mdi:chevron-down' : 'mdi:chevron-right'); arrow.appendChild(ic); }
      arrow.onclick = () => { if (!vide) this.toggleNode(id); };
      const name = document.createElement('span');
      name.style.cssText = 'flex: 1; display: flex; align-items: center; gap: 8px; cursor: pointer; padding: 4px 6px; border-radius: 6px; word-break: break-word;';
      const ico = document.createElement('ha-icon');
      ico.setAttribute('icon', open ? 'mdi:folder-open' : 'mdi:folder');
      ico.style.cssText = '--mdc-icon-size: 22px; flex: none; color: #f2c04a;';
      const txt = document.createElement('span');
      txt.textContent = title;
      name.append(ico, txt);
      name.title = id;
      name.onclick = () => this.chooseFolder(id);
      div.append(arrow, name);
      box.appendChild(div);
      if (open && node && node.children) node.children.forEach((c) => row(c.id, c.title, depth + 1, true));
    };
    row(RACINE, tr('Racine'), 0, false);
    box.scrollTop = top;
  }

  // Suggests the words found in file names and the subfolder names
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
        const file = nomFichier(c.media_content_id);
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
    if (!this.tree) {
      this.tree = {};
      this.expanded = new Set([RACINE]);
      this.treeVer = 0;
      this.loadNode(RACINE);
    }
    if (dossier !== this.scanned) this.scanTags(dossier);
    if (!this.secs) {
      this.mkLabel = (s) => s.label || s.title;
      this.mkHelper = (s) => {
        if (s.name !== 'date_format' || !this.sample) return undefined;
        const d = lireDate(this.sample, this.lastData)?.date;
        const lu = d ? `${d.slice(6, 8)}/${d.slice(4, 6)}/${d.slice(0, 4)} ${d.slice(8, 10)}:${d.slice(10, 12)}`
          : tr('date non reconnue');
        return tr('Exemple « {t} » : {d}', { t: this.sample[1], d: lu });
      };
      this.secs = {};
      this.sourceForm = document.createElement('ha-form');
      this.sourceForm.computeLabel = this.mkLabel;
      const enregistrer = (e) => {
        e.stopPropagation();
        const config = { ...e.detail.value };
        // Own icons are edited as one field per mark ("mi:<mark>") and stored in mark_icons
        const icons = { ...(this.config.mark_icons || {}) };
        for (const k of this.shownIcons || []) {
          if (config['mi:' + k]) { icons[k] = config['mi:' + k]; this.pending.delete(k); }
          else if (k in icons) { delete icons[k]; this.pending.delete(k); } // cleared: back to the default icon
        }
        Object.keys(config).filter((k) => k.startsWith('mi:')).forEach((k) => delete config[k]);
        config.mark_icons = icons;
        for (const [k, v] of Object.entries(DEFAUTS)) {
          if (k !== 'folder' && JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
        }
        this.config = config;
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
        this.render();
      };
      this.enregistrer = enregistrer;
      this.pending = new Set();
      // Own icons: pick a mark, press Add, then choose its icon
      this.iconPanel = document.createElement('ha-expansion-panel');
      this.iconPanel.setAttribute('outlined', '');
      this.iconPanel.expanded = false;
      this.iconPanel.style.cssText = 'display: block;';
      this.addForm = document.createElement('ha-form');
      this.addForm.computeLabel = (s) => s.label;
      this.addForm.addEventListener('value-changed', (e) => {
        e.stopPropagation();
        this.addChoice = e.detail.value.new_mark || '';
        this.render();
      });
      this.addBtn = document.createElement('button');
      this.addBtn.type = 'button';
      this.addBtn.style.cssText = 'min-height: 36px; padding: 0 16px; border: 0; border-radius: 8px; font: inherit; font-weight: 500; ' +
        'background: var(--primary-color); color: var(--text-primary-color); margin: 0 0 12px;';
      this.addBtn.onclick = () => {
        if (!this.addChoice) return;
        this.pending.add(this.addChoice);
        this.addChoice = '';
        this.render();
      };
      this.iconsForm = document.createElement('ha-form');
      this.iconsForm.computeLabel = (s) => s.label;
      this.iconsForm.computeHelper = () => tr('Vide = icône par défaut. Videz le champ pour retirer la marque de la liste.');
      this.iconsForm.addEventListener('value-changed', enregistrer);
      this.iconBody = document.createElement('div');
      this.iconBody.style.cssText = 'padding: 0 12px 12px;';
      this.iconBody.append(this.addForm, this.addBtn, this.iconsForm);
      this.iconPanel.appendChild(this.iconBody);
      this.sourceForm.addEventListener('value-changed', enregistrer);
      // Source section: folder tree, then the other source fields
      this.sourcePanel = document.createElement('ha-expansion-panel');
      this.sourcePanel.setAttribute('outlined', '');
      this.sourcePanel.expanded = false;
      this.sourcePanel.style.cssText = 'display: block;';
      // Folder picker: a tree with unfoldable folders
      this.pickBox = document.createElement('div');
      this.pickBox.style.cssText = 'margin: 0 0 16px;';
      this.treeTitle = document.createElement('div');
      this.treeTitle.style.cssText = 'font-weight: 500; margin-bottom: 6px;';
      this.treeEl = document.createElement('div');
      this.treeEl.style.cssText = 'max-height: 280px; overflow: auto; border: 1px solid var(--divider-color); border-radius: 8px; ' +
        'padding: 4px 0; color: var(--primary-text-color); font-size: 14px;';
      this.chosenEl = document.createElement('div');
      this.chosenEl.style.cssText = 'margin: 6px 0 0; font-size: 13px; color: var(--secondary-text-color); word-break: break-all;';
      this.pickBox.append(this.treeTitle, this.treeEl, this.chosenEl);
      this.sourceBody = document.createElement('div');
      this.sourceBody.style.cssText = 'padding: 0 12px 12px;';
      this.sourceBody.append(this.pickBox, this.sourceForm);
      this.sourcePanel.appendChild(this.sourceBody);
      // Same gap between all the sections
      this.style.cssText = 'display: flex; flex-direction: column; gap: 12px;';
    }
    this.sourcePanel.header = tr('Source');
    this.treeTitle.textContent = tr('Parcourir les dossiers');
    this.chosenEl.textContent = tr('Dossier choisi : {d}', { d: data.folder || '—' });
    const sig = `${this.treeVer}|${dossier}|${LANGUE}`;
    if (sig !== this.treeSig) { this.treeSig = sig; this.drawTree(dossier); }
    data.tag_mode = modeMarque(data);
    // Marks that can be detected, with their default icon
    const possibles = data.tag_mode === 'none' ? [] : [
      ...(data.tag_mode !== 'manual' ? MARQUES.filter(([, , id]) => !(data.marks_off || []).includes(id))
        .map(([nom, , id]) => [id, tr(nom), ICONES[nom]]) : []),
      ...(data.tags || []).map((t) => [t, t, 'tag']),
    ];
    const infos = (k) => possibles.find(([id]) => id === k) || [k, k, ICONES[Object.keys(IDENT).find((n) => IDENT[n] === k)] || 'tag'];
    const actifs = data.show_mark_icon && data.tag_mode !== 'none'
      ? [...new Set([...Object.keys(data.mark_icons || {}), ...this.pending])] : [];
    this.shownIcons = actifs;
    for (const k of actifs) data['mi:' + k] = (data.mark_icons || {})[k] || '';
    this.iconPanel.style.display = data.show_mark_icon && data.tag_mode !== 'none' ? 'block' : 'none';
    this.iconPanel.header = tr('Icônes de détection');
    const libres = possibles.filter(([k]) => !actifs.includes(k));
    this.addForm.hass = this._hass;
    this.addForm.data = { new_mark: this.addChoice || '' };
    this.addForm.schema = [champ('new_mark', 'Personnaliser l’icône de…', liste(libres.map(([k, nom, def]) => ({ value: k, label: nom }))))];
    this.addBtn.textContent = tr('Ajouter');
    this.addBtn.disabled = !this.addChoice;
    this.addBtn.style.opacity = this.addChoice ? '1' : '.5';
    this.iconsForm.hass = this._hass;
    this.iconsForm.data = data;
    this.iconsForm.schema = actifs.map((k) => { const [, nom, def] = infos(k); return champ('mi:' + k, `${nom} (mdi:${def})`, { icon: {} }); });
    this.iconsForm.style.display = actifs.length ? '' : 'none';
    this.lastData = data;
    this.sourceForm.hass = this._hass;
    this.sourceForm.data = data;
    this.sourceForm.schema = [
      champ('folder', 'Adresse du dossier (avancé)', { text: {} }),
      champ('entities', 'Entités qui actualisent la liste', { entity: { multiple: true } }),
      champ('skip_folders', 'Ignorer les sous-dossiers contenant', liste([], { multiple: true, custom_value: true })),
      champ('depth', 'Niveaux de sous-dossiers (1 = aucun)', nombre(1, 6)),
      champ('max_items', 'Nombre maximal de vidéos', nombre(1, 1000)),
    ];
    const secA = [
      section('Marquage', [
        champ('tag_mode', 'Mode', liste(choix({ auto: 'Automatique', manual: 'Manuel', none: 'Aucun marquage' }))),
        champ('tag_source', 'Chercher dans', liste(choix({ both: 'Fichiers et dossiers',
          file: 'Noms des fichiers', folder: 'Noms des dossiers' }))),
        ...(data.tag_mode !== 'none' ? [
          champ('tags', 'Mots à marquer (choisir ou saisir puis Entrée)', liste(this.found || [], { multiple: true, custom_value: true })),
          champ('tag_label', 'Libellé (vide = automatique)', { text: {} }),
          champ('ignore_words', 'Mots à ignorer (ex. nom de la caméra)', liste([], { multiple: true, custom_value: true })),
          ...(data.tag_mode !== 'manual' ? [champ('marks_off', 'Détections automatiques désactivées', liste(choix({
            prey: '🐭 Proie', person: 'Personne', vehicle: 'Véhicule', bicycle: 'Vélo', animal: 'Animal', cat: 'Chat',
            dog: 'Chien', package: 'Colis', visitor: 'Visiteur', face: 'Visage' }), { multiple: true }))] : []),
        ] : []),
        champ('tag_icon', 'Icône du double tri', { icon: {} }),
        champ('filter', 'Filtre au démarrage', liste(choix({ all: 'Toutes', tag: 'Marquées', no_tag: 'Sans marque' }))),
        bool('tag_first', 'Marquées d’abord'),
      ]),
    ];
    const secB = [
      section('Date dans le nom', [
        champ('date_format', 'Format (YYYY MM DD HH mm ss)', liste(
          [{ value: 'auto', label: tr('Détection automatique') }, ...FORMATS.map((f) => ({ value: f, label: f }))],
          { custom_value: true })),
      ]),
      section('Affichage', [
        bool('show_refresh', 'Afficher l’indicateur d’actualisation'),
        bool('show_mark_icon', 'Afficher l’icône de détection'),
        bool('show_title', 'Afficher le titre'), champ('title', 'Titre', { text: {} }),
        bool('show_date', 'Afficher la date'), bool('show_time', 'Afficher l’heure'),
        bool('show_filename', 'Afficher le nom du fichier'), bool('show_count', 'Afficher le compteur'),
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
        bool('refresh_latest', 'Revenir à la vidéo la plus récente à l’actualisation'),
        bool('autoplay', 'Démarrage automatique'), bool('muted', 'Son coupé au départ'),
        champ('refresh', 'Actualisation en secondes (0 = jamais)', nombre(0, 3600)),
      ]),
    ];
    // One folding panel per section, all built the same way
    const monter = (liste) => liste.map((sec) => {
      let e = this.secs[sec.key];
      if (!e) {
        const panel = document.createElement('ha-expansion-panel');
        panel.setAttribute('outlined', '');
        panel.expanded = false;
        panel.style.display = 'block';
        const body = document.createElement('div');
        body.style.cssText = 'padding: 0 12px 12px;';
        const form = document.createElement('ha-form');
        form.computeLabel = this.mkLabel;
        form.computeHelper = this.mkHelper;
        form.addEventListener('value-changed', this.enregistrer);
        body.appendChild(form);
        panel.appendChild(body);
        e = this.secs[sec.key] = { panel, form };
      }
      e.panel.header = sec.title;
      e.form.hass = this._hass;
      e.form.data = data;
      e.form.schema = sec.schema;
      return e.panel;
    });
    const ordre = [this.sourcePanel, ...monter(secA), this.iconPanel, ...monter(secB)];
    if (this.children.length !== ordre.length || ordre.some((n, i) => this.children[i] !== n)) this.replaceChildren(...ordre);
  }
}
customElements.define('simple-media-video-card-editor', SimpleMediaVideoCardEditor);

customElements.define('simple-media-video-card', SimpleMediaVideoCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'simple-media-video-card',
  name: 'Simple Media Video Card',
  description: 'Plays the videos of a media folder in a loop',
  preview: true,
});

// Former name, so that existing dashboards keep working
customElements.define('media-loop-card', class extends SimpleMediaVideoCard {});
