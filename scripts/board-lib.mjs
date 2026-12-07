// Board library: parse, validate, render and create cards. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import CFG from '../tablero.config.mjs';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const BOARD_DIR = path.join(ROOT, 'tablero');

export const STATES = [
  { key: 'backlog', dir: '1-backlog', label: 'Backlog' },
  { key: 'en-curso', dir: '2-en-curso', label: 'En curso' },
  { key: 'revision', dir: '3-revision', label: 'En revisión' },
  { key: 'hecho', dir: '4-hecho', label: 'Hecho' },
];
export const stateByKey = (k) => STATES.find((s) => s.key === k);

export const SECTIONS = ['Subtareas', 'Manejo de errores', 'Pruebas', 'Seguridad', 'Documentación', 'Cierre'];
// Referencia, no tope: pasarse solo avisa. Cualquiera de los dos puede tomar cualquier tarjeta.
export const WIP_LIMIT = 5;

export const PHASES = CFG.phases;
export const OWNERS = CFG.owners;

export const CIERRE = [
  'CI en verde (lint, typecheck y pruebas)',
  'Documentación actualizada y enlazada en el PR',
];

// Default checklist items per card kind: see tablero.config.mjs.
export const DEFAULTS = CFG.defaults;

const isNA = (t) => /^No aplica/i.test(t);

// ---------- Parsing ----------
export function parseCard(text, file) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: falta el bloque de metadatos (---)`);
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i < 0) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  meta.depende = (meta.depende || '').split(',').map((s) => s.trim()).filter(Boolean);
  return { meta, body: m[2], file };
}

export function checkboxes(body) {
  // Returns [{section, line, checked, text, index}] in document order.
  const out = [];
  let section = '';
  body.split(/\r?\n/).forEach((line, line_i) => {
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (h) section = h[1];
    const c = line.match(/^- \[( |x|X)\]\s+(.*)$/);
    if (c) out.push({ section, line: line_i, checked: c[1].toLowerCase() === 'x', text: c[2], index: out.length + 1 });
  });
  return out;
}

export function loadCards() {
  const cards = [];
  for (const st of STATES) {
    const dir = path.join(BOARD_DIR, st.dir);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.md')) continue;
      const file = path.join(dir, f);
      const card = parseCard(fs.readFileSync(file, 'utf8'), file);
      card.folderState = st.key;
      card.boxes = checkboxes(card.body);
      cards.push(card);
    }
  }
  return cards.sort((a, b) => a.meta.id.localeCompare(b.meta.id, 'en', { numeric: true }));
}

export const findCard = (cards, id) => cards.find((c) => c.meta.id.toLowerCase() === String(id).toLowerCase());
export const progress = (c) => {
  const total = c.boxes.length;
  const done = c.boxes.filter((b) => b.checked).length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
};

// ---------- Mutations ----------
export function serialize(card) {
  const m = card.meta;
  const lines = [
    '---',
    `id: ${m.id}`,
    `titulo: ${m.titulo}`,
    `fase: ${m.fase}`,
    `dueno: ${m.dueno}`,
    `estado: ${m.estado}`,
    `depende: ${(m.depende || []).join(', ')}`,
    `est: ${m.est || ''}`,
    `pantallas: ${m.pantallas || ''}`,
    '---',
  ];
  return lines.join('\n') + '\n' + card.body.replace(/^\n+/, '\n');
}

export function writeCard(card) {
  fs.writeFileSync(card.file, serialize(card), 'utf8');
}

export function setCheck(card, index, value) {
  const lines = card.body.split(/\r?\n/);
  const box = card.boxes.find((b) => b.index === index);
  if (!box) throw new Error(`No existe la casilla ${index}`);
  lines[box.line] = lines[box.line].replace(/^- \[( |x|X)\]/, `- [${value ? 'x' : ' '}]`);
  card.body = lines.join('\n');
  card.boxes = checkboxes(card.body);
}

export function moveCard(card, newState, note) {
  const target = stateByKey(newState);
  const date = new Date().toISOString().slice(0, 10);
  card.meta.estado = newState;
  const entry = `- ${date} · ${target.label}${note ? ` · ${note}` : ''}`;
  if (!/^## Registro/m.test(card.body)) card.body = card.body.replace(/\s*$/, '\n\n## Registro\n');
  card.body = card.body.replace(/\s*$/, '\n') + entry + '\n';
  const newFile = path.join(BOARD_DIR, target.dir, path.basename(card.file));
  fs.mkdirSync(path.dirname(newFile), { recursive: true });
  fs.writeFileSync(card.file, serialize(card), 'utf8');
  if (newFile !== card.file) fs.renameSync(card.file, newFile);
  card.file = newFile;
  card.folderState = newState;
}

// ---------- Creation ----------
const slug = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);

export function buildBody({ objetivo, kind = 'ui', sub = [], err = [], test = [], seg = [], doc = [], aceptacion = '' }) {
  const d = DEFAULTS[kind] || DEFAULTS.ui;
  const merge = (specific, defaults) => [...specific, ...defaults.filter((x) => !specific.includes(x))];
  const sec = (name, items) =>
    `## ${name}\n` + items.map((t) => `- [${isNA(t) ? 'x' : ' '}] ${t}`).join('\n') + '\n';
  const lines = [
    '',
    '## Objetivo',
    objetivo || '',
    '',
    sec('Subtareas', sub.length ? sub : ['Definir subtareas antes de empezar']),
    sec('Manejo de errores', merge(err, d['Manejo de errores'])),
    sec('Pruebas', merge(test, d.Pruebas)),
    sec('Seguridad', merge(seg, d.Seguridad)),
    sec('Documentación', merge(doc, d.Documentación)),
    sec('Cierre', CIERRE),
  ];
  if (aceptacion) lines.push('## Criterio de terminado', aceptacion, '');
  lines.push('## Registro', '');
  return lines.join('\n');
}

export function createCard(spec) {
  const meta = {
    id: spec.id,
    titulo: spec.titulo,
    fase: spec.fase,
    dueno: spec.dueno || 'AB',
    estado: 'backlog',
    depende: spec.depende || [],
    est: spec.est || '',
    pantallas: spec.pantallas || '',
  };
  const dir = path.join(BOARD_DIR, stateByKey('backlog').dir);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${spec.id}-${slug(spec.titulo)}.md`);
  if (fs.existsSync(file)) throw new Error(`Ya existe ${file}`);
  const card = { meta, body: buildBody(spec), file };
  fs.writeFileSync(file, serialize(card), 'utf8');
  return card;
}

// ---------- Validation ----------
export function validate(cards) {
  const errors = [];
  const warn = [];
  const ids = new Set();
  const byId = new Map(cards.map((c) => [c.meta.id, c]));
  for (const c of cards) {
    const { id, estado, dueno } = c.meta;
    const name = path.basename(c.file);
    if (ids.has(id)) errors.push(`${id}: id duplicado`);
    ids.add(id);
    if (!name.startsWith(id + '-')) errors.push(`${id}: el nombre del archivo debe empezar con "${id}-" (${name})`);
    if (!stateByKey(estado)) errors.push(`${id}: estado desconocido "${estado}"`);
    if (c.folderState !== estado) errors.push(`${id}: está en la carpeta "${c.folderState}" pero su estado es "${estado}"`);
    if (!PHASES[c.meta.fase]) errors.push(`${id}: fase desconocida "${c.meta.fase}"`);
    if (!c.meta.titulo) errors.push(`${id}: falta el título`);
    if (!c.meta.dueno) errors.push(`${id}: falta el dueño`);
    for (const s of SECTIONS) {
      const has = c.boxes.some((b) => b.section === s);
      if (!has) errors.push(`${id}: la sección "${s}" no tiene casillas`);
    }
    for (const dep of c.meta.depende) if (!byId.has(dep)) errors.push(`${id}: depende de "${dep}", que no existe`);
    const open = c.boxes.filter((b) => !b.checked);
    const openOutsideCierre = open.filter((b) => b.section !== 'Cierre');
    if (estado === 'hecho' && open.length)
      errors.push(`${id}: está en Hecho con ${open.length} casilla(s) sin marcar (#${open.map((b) => b.index).join(', #')})`);
    if (estado === 'revision' && openOutsideCierre.length)
      errors.push(`${id}: está en Revisión con casillas sin marcar fuera de Cierre (#${openOutsideCierre.map((b) => b.index).join(', #')})`);
    if (estado === 'hecho')
      for (const dep of c.meta.depende) {
        const d = byId.get(dep);
        if (d && d.meta.estado !== 'hecho') warn.push(`${id}: está en Hecho pero su dependencia ${dep} no`);
      }
    if (estado === 'backlog' && c.boxes.some((b) => b.checked && !isNA(b.text)))
      warn.push(`${id}: tiene casillas marcadas pero sigue en Backlog; ¿falta moverla con "start"?`);
  }
  const wip = {};
  for (const c of cards) if (['en-curso', 'revision'].includes(c.meta.estado)) wip[c.meta.dueno] = (wip[c.meta.dueno] || 0) + 1;
  for (const [o, n] of Object.entries(wip)) if (n > WIP_LIMIT) warn.push(`Dueño ${o}: ${n} tarjetas en curso o revisión (referencia ${WIP_LIMIT}); ¿se pueden cerrar o repartir?`);
  return { errors, warn };
}

// ---------- Rendering ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const bar = (pct, n = 10) => '█'.repeat(Math.round((pct / 100) * n)) + '░'.repeat(n - Math.round((pct / 100) * n));

export function phaseStats(cards) {
  const out = [];
  for (const [key, label] of Object.entries(PHASES)) {
    const cs = cards.filter((c) => c.meta.fase === key);
    if (!cs.length) continue;
    const done = cs.filter((c) => c.meta.estado === 'hecho').length;
    out.push({ key, label, total: cs.length, done, pct: Math.round((done / cs.length) * 100) });
  }
  return out;
}

export function renderMarkdown(cards) {
  const total = cards.length;
  const done = cards.filter((c) => c.meta.estado === 'hecho').length;
  const L = [];
  L.push(`# Tablero — ${CFG.title}`, '');
  L.push('> Generado automáticamente por `node scripts/board.mjs build`. **No editar a mano**: la fuente son las tarjetas de `tablero/`.');
  L.push(`> Reglas y comandos: ${CFG.ref}.`, '');
  L.push(`**Avance total: ${done}/${total} tarjetas (${total ? Math.round((done / total) * 100) : 0}%)** \`${bar(total ? (done / total) * 100 : 0, 20)}\``, '');
  L.push('| Fase | Hecho | Avance |', '|---|---|---|');
  for (const p of phaseStats(cards)) L.push(`| ${p.label} | ${p.done}/${p.total} | \`${bar(p.pct)}\` ${p.pct}% |`);
  L.push('');
  for (const st of STATES) {
    const cs = cards.filter((c) => c.meta.estado === st.key);
    L.push(`## ${st.label} (${cs.length})`, '');
    if (!cs.length) {
      L.push('_Vacío._', '');
      continue;
    }
    L.push('| ID | Tarjeta | Dueño | Casillas | Depende de |', '|---|---|---|---|---|');
    for (const c of cs) {
      const p = progress(c);
      const rel = path.relative(ROOT, c.file).replace(/\\/g, '/');
      L.push(`| [${c.meta.id}](../${rel}) | ${c.meta.titulo} | ${c.meta.dueno} | ${p.done}/${p.total} | ${c.meta.depende.join(', ') || '—'} |`);
    }
    L.push('');
  }
  return L.join('\n');
}

const LOGO_PATH = CFG.logo ? path.join(ROOT, CFG.logo) : null;

export function renderHtml(cards) {
  const logo = LOGO_PATH && fs.existsSync(LOGO_PATH)
    ? `<img class="logo" alt="${esc(CFG.title)}" src="data:image/png;base64,${fs.readFileSync(LOGO_PATH).toString('base64')}">`
    : '';
  const stats = phaseStats(cards);
  const total = cards.length;
  const done = cards.filter((c) => c.meta.estado === 'hecho').length;
  const col = (st) => {
    const cs = cards.filter((c) => c.meta.estado === st.key);
    return `<section class="col"><h2>${st.label}<span>${cs.length}</span></h2>${cs
      .map((c) => {
        const p = progress(c);
        return `<article class="card" data-fase="${esc(c.meta.fase)}" data-dueno="${esc(c.meta.dueno)}"><div class="top"><b>${esc(c.meta.id)}</b><i class="o o-${esc(c.meta.dueno)}">${esc(c.meta.dueno)}</i></div><p>${esc(c.meta.titulo)}</p><div class="bar"><u style="width:${p.pct}%"></u></div><small>${p.done}/${p.total} casillas${c.meta.depende.length ? ' · depende de ' + esc(c.meta.depende.join(', ')) : ''}</small></article>`;
      })
      .join('')}</section>`;
  };
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tablero — ${esc(CFG.title)}</title>
<style>
:root{--bg:#0a0c0f;--s1:#12171c;--s2:#1a2128;--line:#26303a;--ink:#eef4f9;--mut:#8da0b1;--a1:#7ab0d4;--a2:#a8cce4;--ok:#5fd3a0}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 15% -10%,#17324a55,transparent),var(--bg);color:var(--ink);font:14px/1.4 Inter,system-ui,sans-serif;padding:24px}
.brand{display:flex;align-items:center;gap:14px;margin-bottom:6px}.logo{width:56px;height:56px;filter:drop-shadow(0 8px 18px #3a709955)}
h1{margin:0;font-size:26px;letter-spacing:-.01em}.sub{color:var(--mut);margin-bottom:18px}
.top3{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px}.chip{background:var(--s1);border:1px solid var(--line);border-radius:999px;padding:6px 12px;color:var(--mut);cursor:pointer}
.chip.on{background:linear-gradient(180deg,var(--a1),#3a7099);color:#04121c;border-color:transparent;font-weight:600}
.phases{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-bottom:22px}
.ph{background:var(--s1);border:1px solid var(--line);border-radius:16px;padding:12px}.ph b{display:block}.ph small{color:var(--mut)}
.bar{height:6px;background:#0d1217;border-radius:9px;overflow:hidden;margin:8px 0 6px}.bar u{display:block;height:100%;background:linear-gradient(90deg,#3a7099,var(--a2));border-radius:9px;text-decoration:none}
.board{display:grid;grid-template-columns:repeat(4,minmax(240px,1fr));gap:14px;align-items:start;overflow-x:auto}
.col{background:#0e1318;border:1px solid var(--line);border-radius:20px;padding:12px;min-height:200px}
.col h2{margin:2px 4px 12px;font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:var(--a2);display:flex;justify-content:space-between}
.col h2 span{color:var(--mut)}
.card{background:linear-gradient(180deg,#1a222a,#141a20);border:1px solid var(--line);border-radius:16px;padding:12px;margin-bottom:10px;box-shadow:0 10px 24px #0007}
.card p{margin:6px 0}.card small{color:var(--mut)}.top{display:flex;justify-content:space-between}
.o{font-style:normal;font-size:11px;border-radius:999px;padding:2px 8px;background:#223040;color:var(--a2)}
.card[hidden]{display:none}
</style></head><body>
<div class="brand">${logo}<h1>Tablero — ${esc(CFG.title)}</h1></div>
<div class="sub">Avance total ${done}/${total} (${total ? Math.round((done / total) * 100) : 0}%). Generado por <code>node scripts/board.mjs build</code>. La fuente son las tarjetas de <code>tablero/</code>.</div>
<div class="top3" id="f"><span class="chip on" data-k="">Todas</span>${stats.map((p) => `<span class="chip" data-k="${p.key}">${esc(p.label)}</span>`).join('')}</div>
<div class="phases">${stats.map((p) => `<div class="ph"><b>${esc(p.label)}</b><div class="bar"><u style="width:${p.pct}%"></u></div><small>${p.done}/${p.total} · ${p.pct}%</small></div>`).join('')}</div>
<div class="board">${STATES.map(col).join('')}</div>
<script>
const chips=[...document.querySelectorAll('.chip')];
chips.forEach(c=>c.onclick=()=>{chips.forEach(x=>x.classList.toggle('on',x===c));const k=c.dataset.k;document.querySelectorAll('.card').forEach(a=>a.hidden=!!k&&a.dataset.fase!==k)});
</script></body></html>`;
}
