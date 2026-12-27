'use strict';

/* ---------- Texts ---------- */

const TEXTE = {
  nouvellePartie: 'Nouvelle partie',
  nombreJoueurs: 'Nombre de joueurs',
  moinsJoueurs: 'Un joueur de moins',
  plusJoueurs: 'Un joueur de plus',
  joueur: 'Joueur {n}',
  joueursConnus: 'Joueurs connus',
  oublier: 'Oublier ce nom',
  nomPris: 'Ce nom est déjà pris',
  commencer: 'Commencer',
  retourPartie: 'Revenir à la partie',
  niveau: 'Niveau',
  equipement: 'Équipement',
  force: 'Force',
  astuce: 'Glissez vers le haut ou le bas pour changer une valeur',
  aide: 'Aide',
  aideTitre: 'Aide de jeu',
  fermer: 'Fermer',
  confirmerTitre: 'Commencer une nouvelle partie ?',
  confirmerTexte: 'Les niveaux et l’équipement seront remis à zéro.',
  memesJoueurs: 'Mêmes joueurs',
  changerJoueurs: 'Changer les joueurs',
  annuler: 'Annuler',
  dix: '{nom} atteint le niveau 10 !',
  rappelDix: 'La victoire compte seulement si ce niveau vient d’un monstre tué.',
  continuer: 'Continuer',
  niveauDe: 'Niveau de {nom}',
  equipementDe: 'Équipement de {nom}',
  apparence: 'Apparence',
  theme: 'Thème',
  themePlat: 'Simple',
  themeRpg: 'Aventure',
  themePixel: 'Pixel',
  mode: 'Luminosité',
  modeAuto: 'Auto',
  modeClair: 'Clair',
  modeSombre: 'Sombre',
};

const AIDE = [
  ['Gagner des niveaux', [
    'Tuer un monstre : +1 niveau, ou +2 si la carte du monstre l’indique.',
    'Jouer une carte qui fait gagner un niveau.',
    'Vendre des objets : 1 000 pièces d’or = 1 niveau.',
    'Le niveau 10 ne s’obtient qu’en tuant un monstre ou grâce à une Intervention divine. Il ne s’achète pas.',
  ]],
  ['Vendre des objets', [
    'Uniquement pendant votre tour, jamais pendant un combat.',
    'Défaussez des objets, posés devant vous ou venant de votre main, pour une valeur totale d’au moins 1 000 pièces d’or.',
    'On ne rend pas la monnaie : 1 300 pièces d’or donnent 1 niveau, 2 000 en donnent 2.',
    'Si vous vendez un objet que vous portiez, baissez votre Équipement dans l’appli.',
  ]],
  ['Perdre des niveaux', [
    'Une malédiction ou un incident fâcheux peut vous faire perdre des niveaux.',
    'Vous ne descendez jamais sous le niveau 1.',
  ]],
  ['Classes et races', [
    'Au départ, tout le monde est Humain et sans classe.',
    'Une seule classe et une seule race à la fois. Super Munchkin autorise deux classes, Sang-mêlé deux races.',
    'Poser une carte Classe ou Race : dès que vous la récupérez, ou à tout moment pendant votre tour.',
    'Défausser sa classe ou sa race : à tout moment, même en plein combat.',
    'Pour en changer, défaussez l’ancienne carte puis posez la nouvelle pendant votre tour.',
    'Certains objets ne fonctionnent que pour une classe ou une race. Si vous en changez, leur bonus ne compte plus : pensez à corriger votre Équipement.',
  ]],
  ['Équipement', [
    'Vous utilisez au maximum : 1 couvre-chef, 1 armure, 1 paire de chaussures, et soit 2 objets à 1 main, soit 1 objet à 2 mains.',
    'Petits objets : autant que vous voulez. Gros objet : un seul, sauf pour les Nains qui n’ont pas de limite.',
    'Un objet en trop ou inutilisable reste devant vous, tourné d’un quart de tour. Son bonus ne compte pas.',
    'Une carte dans votre main ne compte pas tant qu’elle n’est pas posée.',
  ]],
  ['Changer d’équipement', [
    'Hors combat, vous posez des objets et choisissez ceux que vous utilisez pendant votre tour.',
    'Pendant un combat ou une fuite, il est interdit de vendre, d’échanger, de voler ou de changer d’objets. Vous terminez le combat avec ce que vous portiez.',
    'Échanges entre joueurs : seulement des objets posés sur la table, jamais des cartes en main, à tout moment sauf pendant un combat.',
    'Un objet reçu se pose devant vous. Vous ne pourrez le vendre qu’à votre tour.',
  ]],
  ['Combat', [
    'Votre force = Niveau + bonus d’équipement. C’est le chiffre « Force » de l’appli, auquel s’ajoutent les cartes jouées pendant le combat.',
    'Il faut dépasser la force du monstre. En cas d’égalité, le monstre gagne.',
  ]],
  ['Mort et fin de tour', [
    'À votre mort, vous gardez niveau, classe et race, mais vous perdez tous vos objets : remettez votre Équipement à 0.',
    'En fin de tour, 5 cartes en main au maximum, 6 pour un Nain. Le surplus va au joueur de plus bas niveau. Si c’est vous, défaussez-le.',
  ]],
];

/* ---------- Settings ---------- */

// Rouge, orange, ocre, vert, vert foncé, turquoise, bleu, indigo, violet, rose, brun, ardoise.
const COULEURS = [
  '#C0392B', '#B84A00', '#8A6500', '#2E7D32', '#1B5E3F', '#00757A',
  '#1F6FBF', '#4B4FC4', '#8E3BB5', '#C2286F', '#7A4A2E', '#546570',
];
const JOUEURS_MIN = 2, JOUEURS_MAX = 8, NOMS_MAX = 30;
const THEMES = ['plat', 'rpg', 'pixel'], MODES = ['auto', 'clair', 'sombre'];
const PAS = 64;          // px of travel for one step of a die
const SEUIL_TAP = 8;     // px below which a touch is a tap
const APPUI_LONG = 500;  // ms
const RESSORT = 9;       // speed of a turning die: one step takes about half a second
const CLE = 'munchcount.v1';

const $ = (id) => document.getElementById(id);
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const same = (a, b) => a.localeCompare(b, 'fr', { sensitivity: 'accent' }) === 0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const darkPhone = matchMedia('(prefers-color-scheme: dark)');

// French typography: no line break before ! ? : ; » nor after «, nor inside 1 000.
const typo = (s) => s.replace(/ ([!?:;»=])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
  .replace(/(\d) (\d{3})/g, '$1\u202f$2');
const t = (key, vars = {}) => typo(TEXTE[key].replace(/\{(\w+)\}/g, (_, k) => vars[k]));

function el(tag, className, text) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  if (text !== undefined) n.textContent = text;
  return n;
}

/* ---------- Saved state ---------- */

const state = load();

function load() {
  const s = { version: 1, knownNames: [], lastPlayerCount: 4, hintSeen: false, theme: 'plat', mode: 'auto', game: null };
  try {
    const raw = JSON.parse(localStorage.getItem(CLE));
    if (!raw || raw.version !== 1) return s;
    const name = (p) => p && typeof p.name === 'string' && p.name.trim();
    const color = (p) => (COULEURS.includes(p.color) ? p.color : COULEURS[0]);
    if (Array.isArray(raw.knownNames)) {
      s.knownNames = raw.knownNames.filter(name).slice(0, NOMS_MAX)
        .map((k) => ({ name: k.name, color: color(k), lastUsed: String(k.lastUsed || '') }));
    }
    s.lastPlayerCount = clamp(Math.round(raw.lastPlayerCount) || 4, JOUEURS_MIN, JOUEURS_MAX);
    s.hintSeen = raw.hintSeen === true;
    if (THEMES.includes(raw.theme)) s.theme = raw.theme;
    if (MODES.includes(raw.mode)) s.mode = raw.mode;
    const players = raw.game && raw.game.players;
    if (Array.isArray(players) && players.length >= JOUEURS_MIN
        && players.length <= JOUEURS_MAX && players.every(name)) {
      s.game = {
        players: players.map((p) => ({
          name: p.name,
          color: color(p),
          level: clamp(Math.round(p.level) || 1, 1, 10),
          gear: clamp(Math.round(p.gear) || 0, 0, 99),
        })),
      };
    }
  } catch { /* storage blocked or unreadable: start empty */ }
  return s;
}

function save() {
  try { localStorage.setItem(CLE, JSON.stringify(state)); } catch { /* keep playing unsaved */ }
}

/* ---------- Theme ---------- */

function applyLook() {
  const root = document.documentElement;
  const dark = state.mode === 'sombre' || (state.mode === 'auto' && darkPhone.matches);
  root.dataset.theme = state.theme;
  root.dataset.mode = dark ? 'sombre' : 'clair';
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).backgroundColor;
}

/* ---------- Players ---------- */

const known = (name) => state.knownNames.find((k) => same(k.name, name));

function createPlayers(names) {
  const colors = new Map();
  const taken = new Set();
  // Most recently played first, so they win when two saved colours clash.
  const saved = names.filter(known)
    .sort((a, b) => known(b).lastUsed.localeCompare(known(a).lastUsed));
  for (const n of saved) {
    const c = known(n).color;
    if (!taken.has(c)) { taken.add(c); colors.set(n, c); }
  }
  for (const n of names) {
    if (colors.has(n)) continue;
    const free = COULEURS.filter((c) => !taken.has(c));
    const c = free[Math.floor(Math.random() * free.length)];
    taken.add(c);
    colors.set(n, c);
  }
  return names.map((name) => ({ name, color: colors.get(name), level: 1, gear: 0 }));
}

function startGame(names) {
  const players = createPlayers(names);
  const lastUsed = new Date().toISOString();
  state.knownNames = [
    ...players.map(({ name, color }) => ({ name, color, lastUsed })),
    ...state.knownNames.filter((k) => !names.some((n) => same(n, k.name))),
  ].slice(0, NOMS_MAX);
  state.lastPlayerCount = players.length;
  state.game = { players };
  save();
  showBoard();
}

/* ---------- Setup view ---------- */

let draft = [];
let count = 4;

function showSetup() {
  const current = state.game ? state.game.players.map((p) => p.name) : [];
  count = current.length || state.lastPlayerCount;
  draft = Array.from({ length: JOUEURS_MAX }, (_, i) => current[i] || '');
  $('board').hidden = true;
  $('setup').hidden = false;
  $('back').hidden = !state.game;
  scrollTo(0, 0);
  releaseWakeLock();
  renderFields();
}

function renderFields() {
  $('count').textContent = count;
  $('less').disabled = count <= JOUEURS_MIN;
  $('more').disabled = count >= JOUEURS_MAX;
  $('fields').replaceChildren(...draft.slice(0, count).map((value, i) => {
    const box = el('div', 'field');
    const input = el('input');
    Object.assign(input, {
      value, maxLength: 12, placeholder: t('joueur', { n: i + 1 }),
      autocapitalize: 'words', spellcheck: false, enterKeyHint: i < count - 1 ? 'next' : 'done',
    });
    input.setAttribute('aria-label', t('joueur', { n: i + 1 }));
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('aria-describedby', 'err' + i);
    input.addEventListener('input', () => { draft[i] = input.value; validate(); });
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const next = $('fields').querySelectorAll('input')[i + 1];
      if (next) next.focus(); else input.blur();
    });
    const error = el('p', '', t('nomPris'));
    error.id = 'err' + i;
    box.append(input, error);
    return box;
  }));
  validate();
}

const draftNames = () => draft.slice(0, count).map((n) => n.trim());

function validate() {
  const names = draftNames();
  let ok = true;
  $('fields').querySelectorAll('.field').forEach((box, i) => {
    const duplicate = names[i] !== '' && names.slice(0, i).some((n) => n && same(n, names[i]));
    box.querySelector('input').setAttribute('aria-invalid', duplicate);
    box.querySelector('p').hidden = !duplicate;
    if (duplicate || names[i] === '') ok = false;
  });
  $('start').disabled = !ok;
  renderChips(names);
}

function renderChips(names) {
  const list = state.knownNames.filter((k) => !names.some((n) => n && same(n, k.name)));
  const full = names.every(Boolean);
  $('known').hidden = list.length === 0;
  $('chips').replaceChildren(...list.map((k) => {
    const b = el('button', '', k.name);
    b.type = 'button';
    b.style.setProperty('--c', k.color);
    let timer = 0, long = false;
    const ask = () => { clearTimeout(timer); long = true; askForget(k); };
    b.addEventListener('pointerdown', () => {
      long = false;
      timer = setTimeout(ask, APPUI_LONG);
    });
    for (const type of ['pointerup', 'pointerleave', 'pointercancel']) {
      b.addEventListener(type, () => clearTimeout(timer));
    }
    b.addEventListener('contextmenu', (e) => { e.preventDefault(); if (!long) ask(); });
    b.addEventListener('click', () => {
      if (long) return;
      const i = draftNames().indexOf('');
      if (i < 0) return;
      draft[i] = k.name;
      $('fields').querySelectorAll('input')[i].value = k.name;
      validate();
    });
    // Stays pressable when every field is filled, so a long press can still forget it.
    b.setAttribute('aria-disabled', full);
    b.style.opacity = full ? .45 : '';
    return b;
  }));
}

let toForget = null;
function askForget(k) {
  toForget = k;
  $('forget-title').textContent = k.name;
  if (!$('forget').open) $('forget').showModal();
}

/* ---------- Dice ---------- */

class Die {
  constructor({ className, label, min, max, value, onShow, onCommit }) {
    Object.assign(this, { min, max, value, onShow, onCommit });
    this.pos = value;      // shown position, fractional while turning
    this.speed = 0;        // steps per second
    this.pointer = null;
    this.frame = 0;

    this.el = el('div', 'die ' + className);
    this.cube = el('div', 'cube');
    this.faces = ['prev', 'next', 'front'].map((c) => el('div', 'face ' + c));
    this.cube.append(...this.faces);
    this.el.append(this.cube);
    this.cube.setAttribute('aria-hidden', 'true');
    this.el.tabIndex = 0;
    for (const [k, v] of Object.entries({
      role: 'spinbutton', 'aria-label': label, 'aria-valuemin': min, 'aria-valuemax': max,
    })) this.el.setAttribute(k, v);

    this.el.addEventListener('pointerdown', (e) => this.down(e));
    this.el.addEventListener('pointermove', (e) => this.move(e));
    this.el.addEventListener('pointerup', (e) => this.up(e));
    this.el.addEventListener('pointercancel', (e) => this.cancel(e));
    this.el.addEventListener('contextmenu', (e) => e.preventDefault());
    // Without this, the browser can take a fast flick for a scroll and swallow the next tap.
    this.el.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    // Screen readers send a bare click, without pointer events.
    this.el.addEventListener('click', (e) => { if (e.detail === 0) this.step(1); });
    this.el.addEventListener('keydown', (e) => {
      const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); this.step(d); }
    });
    new ResizeObserver(() => {
      this.el.style.setProperty('--side', Math.min(this.el.clientHeight, this.el.clientWidth) + 'px');
      this.render();
    }).observe(this.el);

    this.el.setAttribute('aria-valuenow', value);
    this.render();
  }

  get shown() {
    return this.dragging ? clamp(Math.round(this.pos), this.min, this.max) : this.value;
  }

  down(e) {
    if (this.pointer !== null || e.button > 0) return;
    this.pointer = e.pointerId;
    this.startY = e.clientY;
    this.dragging = false;
    try { this.el.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
  }

  move(e) {
    if (e.pointerId !== this.pointer) return;
    const dy = this.startY - e.clientY;
    if (!this.dragging && Math.abs(dy) < SEUIL_TAP) return;
    this.dragging = true;
    this.speed = 0;
    cancelAnimationFrame(this.frame);
    const pos = this.value + dy / PAS;
    const inside = clamp(pos, this.min, this.max);
    this.pos = inside + Math.tanh(pos - inside) * .25;  // resists past a limit
    this.render();
    this.onShow();
  }

  up(e) {
    if (e.pointerId !== this.pointer) return;
    this.pointer = null;
    if (!this.dragging) { this.step(1); return; }
    const value = this.shown;
    this.dragging = false;
    this.commit(value, true);
  }

  cancel(e) {
    if (e.pointerId !== this.pointer) return;
    this.pointer = null;
    this.dragging = false;
    this.onShow();
    this.settle();
  }

  step(d) {
    const value = clamp(this.value + d, this.min, this.max);
    if (value === this.value) { this.pos = value + d * .2; this.speed = 0; }  // nudge at a limit
    this.commit(value, false);
  }

  commit(value, swiped) {
    const before = this.value;
    this.value = value;
    this.el.setAttribute('aria-valuenow', value);
    this.onShow();
    this.settle();
    this.onCommit(value, before, swiped);
  }

  settle() {
    cancelAnimationFrame(this.frame);
    if (reduced.matches) { this.pos = this.value; this.speed = 0; this.render(); return; }
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(.05, Math.max(0, now - last) / 1000);
      last = now;
      // Critically damped spring: starts gently, never bounces, keeps its speed on quick taps.
      const gap = this.pos - this.value;
      const pull = this.speed + RESSORT * gap;
      const fade = Math.exp(-RESSORT * dt);
      this.pos = this.value + (gap + pull * dt) * fade;
      this.speed = (this.speed - RESSORT * pull * dt) * fade;
      if (Math.abs(this.value - this.pos) < .004 && Math.abs(this.speed) < .05) {
        this.pos = this.value;
        this.speed = 0;
      }
      this.render();
      if (this.pos !== this.value) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  // Only three faces are ever needed: at each half turn the numbers shift by one face.
  render() {
    const front = clamp(Math.round(this.pos), this.min, this.max);
    const turn = this.pos - front;
    const [prev, next, face] = this.faces;
    if (front !== this.front) {
      if (reduced.matches && this.front !== undefined) {
        this.cube.animate([{ opacity: .3 }, { opacity: 1 }], 150);
      }
      this.front = front;
      face.textContent = front;
      next.textContent = front < this.max ? front + 1 : '';
      prev.textContent = front > this.min ? front - 1 : '';
    }
    // A cube turning around its horizontal axis. It steps back while turning, so its
    // corners stay near its box.
    const h = this.el.clientHeight;
    const angle = reduced.matches ? 0 : turn * 90;
    const rad = Math.abs(angle) * Math.PI / 180;
    const size = (Math.cos(rad) + Math.sin(rad)) ** -.7;
    const place = (f, a) => {
      f.style.visibility = Math.abs(a) < 90 ? '' : 'hidden';
      f.style.transform = a === 0 ? '' : `perspective(${h * 4}px) scale(${size}) translateZ(${-h / 2}px) rotateX(${a}deg) translateZ(${h / 2}px)`;
      f.style.setProperty('--shade', .4 * Math.sin(Math.abs(a) * Math.PI / 180));
    };
    place(face, angle);
    place(next, angle - 90);
    place(prev, angle + 90);
    this.el.classList.toggle('rolling', angle !== 0);
  }
}

/* ---------- Board view ---------- */

function showBoard() {
  $('setup').hidden = true;
  $('board').hidden = false;
  $('hint').hidden = state.hintSeen;
  scrollTo(0, 0);
  $('rows').replaceChildren(...state.game.players.map(buildRow));
  requestWakeLock();
}

function buildRow(p) {
  const row = el('div', 'row');
  row.style.setProperty('--c', p.color);

  const avatar = el('div', 'avatar', p.name);
  avatar.style.setProperty('--n', p.name.length);

  const force = el('div', 'force');
  const update = () => {
    force.textContent = level.shown + gear.shown;
    force.setAttribute('aria-label', `${t('force')} ${force.textContent}`);
    row.classList.toggle('ten', level.shown === 10);
  };
  const committed = (key) => (value, before, swiped) => {
    p[key] = value;
    if (swiped && !state.hintSeen) { state.hintSeen = true; $('hint').hidden = true; }
    save();
    if (key === 'level' && value === 10 && before < 10) announceTen(p.name);
  };
  const level = new Die({
    className: 'level', label: t('niveauDe', { nom: p.name }),
    min: 1, max: 10, value: p.level, onShow: update, onCommit: committed('level'),
  });
  const gear = new Die({
    className: 'gear', label: t('equipementDe', { nom: p.name }),
    min: 0, max: 99, value: p.gear, onShow: update, onCommit: committed('gear'),
  });
  force.setAttribute('role', 'img');
  update();
  row.append(avatar, level.el, gear.el, force);
  return row;
}

function announceTen(name) {
  $('ten-title').textContent = t('dix', { nom: name });
  if (!$('ten').open) $('ten').showModal();
}

/* ---------- Help ---------- */

function buildHelp() {
  AIDE.forEach(([title, lines]) => {
    const h = el('h2', '', typo(title));
    const ul = el('ul');
    ul.append(...lines.map((l) => el('li', '', typo(l))));
    $('help-body').append(h, ul);
    const chip = el('button', '', typo(title));
    chip.type = 'button';
    chip.addEventListener('click', () => {
      h.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'auto' : 'smooth' });
    });
    $('topics').append(chip);
  });
}

/* ---------- Keep the screen on ---------- */

let lock = null, lockPending = false;

async function requestWakeLock() {
  if (lock || lockPending || !('wakeLock' in navigator)) return;
  if ($('board').hidden || document.visibilityState !== 'visible') return;
  lockPending = true;
  try {
    const l = await navigator.wakeLock.request('screen');
    l.addEventListener('release', () => { if (lock === l) lock = null; });
    lock = l;
  } catch { /* refused, for example on low battery */ }
  lockPending = false;
  if ($('board').hidden) releaseWakeLock();
}

function releaseWakeLock() {
  if (lock) lock.release().catch(() => {});
  lock = null;
}

/* ---------- Start ---------- */

document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = t(n.dataset.t); });
document.querySelectorAll('[data-l]').forEach((n) => { n.setAttribute('aria-label', t(n.dataset.l)); });
buildHelp();
applyLook();
darkPhone.addEventListener('change', applyLook);

document.querySelectorAll('[data-look]').forEach((b) => {
  b.addEventListener('click', () => $('look').showModal());
});
document.querySelectorAll('#look input').forEach((r) => {
  r.checked = state[r.name] === r.value;
  r.addEventListener('change', () => { state[r.name] = r.value; save(); applyLook(); });
});

$('less').addEventListener('click', () => { count--; renderFields(); });
$('more').addEventListener('click', () => { count++; renderFields(); });
$('names').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!$('start').disabled) startGame(draftNames());
});
$('back').addEventListener('click', showBoard);

$('help-open').addEventListener('click', () => {
  $('help').showModal();
  $('help-body').scrollTop = 0;
  $('topics').scrollLeft = 0;
});
$('help-close').addEventListener('click', () => $('help').close());

$('new-game').addEventListener('click', () => $('confirm').showModal());
$('ten-new').addEventListener('click', () => { $('ten').close(); $('confirm').showModal(); });
$('same').addEventListener('click', () => {
  $('confirm').close();
  startGame(state.game.players.map((p) => p.name));
});
$('change').addEventListener('click', () => { $('confirm').close(); showSetup(); });
$('forget-yes').addEventListener('click', () => {
  state.knownNames = state.knownNames.filter((k) => k !== toForget);
  save();
  $('forget').close();
  validate();
});
document.querySelectorAll('[data-close]').forEach((b) => {
  b.addEventListener('click', () => b.closest('dialog').close());
});

document.addEventListener('visibilitychange', requestWakeLock);
document.addEventListener('pointerup', requestWakeLock);

if (state.game) showBoard(); else showSetup();

if ('serviceWorker' in navigator) {
  // A new version took over while the old page was showing: load it now, not at the next visit.
  // Never when it would lose something: typed names, a swipe, an open dialog, an unsaved game.
  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      const busy = !$('setup').hidden || document.querySelector('dialog[open], .rolling');
      if (!busy && localStorage.getItem(CLE) === JSON.stringify(state)) location.reload();
    }, { once: true });
  }
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
