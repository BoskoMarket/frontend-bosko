#!/usr/bin/env node
// Board CLI. Usage: node scripts/board.mjs <command> [args]
import fs from 'node:fs';
import path from 'node:path';
import {
  BOARD_DIR, PHASES, STATES, WIP_LIMIT, createCard, findCard, loadCards, moveCard, phaseStats,
  progress, OWNERS, renderHtml, renderMarkdown, setCheck, stateByKey, validate, writeCard, DEFAULTS,
} from './board-lib.mjs';

const [, , cmd, ...rest] = process.argv;
const flags = {};
const args = [];
for (let i = 0; i < rest.length; i++) {
  if (rest[i].startsWith('--')) {
    const k = rest[i].slice(2);
    const next = rest[i + 1];
    if (next === undefined || next.startsWith('--')) flags[k] = true;
    else { flags[k] = next; i++; }
  } else args.push(rest[i]);
}

const die = (msg) => { console.error(`✖ ${msg}`); process.exit(1); };
const ok = (msg) => console.log(`✔ ${msg}`);
const need = (id) => {
  if (!id) die('Falta el ID de la tarjeta (ej. F0-01).');
  const cards = loadCards();
  const card = findCard(cards, id);
  if (!card) die(`No existe la tarjeta ${id}.`);
  return { cards, card };
};
const rebuild = () => {
  const cards = loadCards();
  fs.writeFileSync(path.join(BOARD_DIR, 'TABLERO.md'), renderMarkdown(cards), 'utf8');
  fs.writeFileSync(path.join(BOARD_DIR, 'index.html'), renderHtml(cards), 'utf8');
};
const depsPending = (card, cards) =>
  card.meta.depende.map((d) => findCard(cards, d)).filter((d) => d && d.meta.estado !== 'hecho').map((d) => d.meta.id);
const setOwner = (card, dueno) => {
  if (!OWNERS.includes(dueno)) die(`El dueño debe ser uno de: ${OWNERS.join(', ')}.`);
  if (card.meta.dueno === dueno) return;
  const date = new Date().toISOString().slice(0, 10);
  const entry = `- ${date} · dueño ${card.meta.dueno} → ${dueno}`;
  if (!/^## Registro/m.test(card.body)) card.body = card.body.replace(/\s*$/, '\n\n## Registro\n');
  card.body = card.body.replace(/\s*$/, '\n') + entry + '\n';
  card.meta.dueno = dueno;
  writeCard(card);
};
const wipCount = (cards, dueno) =>
  cards.filter((c) => c.meta.dueno === dueno && ['en-curso', 'revision'].includes(c.meta.estado)).length;

const HELP = `Tablero de tareas — comandos

  list [--estado e] [--dueno X] [--fase F]   Lista tarjetas
  next [--dueno X]                            Tarjetas listas para empezar (dependencias en Hecho)
  show ID                                     Muestra una tarjeta con casillas numeradas
  start ID [--dueno ${OWNERS.join('|')}]                      Backlog → En curso (avisa si hay dependencias sin terminar o más de ${WIP_LIMIT} en curso; no bloquea)
  take ID --dueno ${OWNERS.join('|')}                      Cambia el dueño de una tarjeta (cualquiera puede tomar cualquier tarjeta)
  check ID N [N ...]                          Marca casillas (usa los números de "show"); "uncheck" las desmarca
  review ID                                   En curso → En revisión (exige todo marcado salvo la sección Cierre)
  done ID [--nota "..."]                      En revisión → Hecho (exige TODAS las casillas; avisa si hay dependencias sin terminar)
  back ID                                     Devuelve la tarjeta un estado atrás (anota el motivo con --nota)
  new --id F3-01 --fase R1 --titulo "..." [--dueno ${OWNERS.join('|')}] [--kind ui|db|edge|infra|doc] [--depende X,Y]
  validate                                    Revisa reglas del tablero (para CI); sale con error si algo falla
  build                                       Regenera tablero/TABLERO.md y tablero/index.html
  stats                                       Avance por fase

Regla: una tarjeta solo llega a Hecho si TODAS sus casillas están marcadas y pasó por Revisión.
Estados: ${STATES.map((s) => s.key).join(' → ')}`;

switch (cmd) {
  case undefined:
  case 'help':
  case '--help':
    console.log(HELP);
    break;

  case 'list': {
    let cards = loadCards();
    if (flags.estado) cards = cards.filter((c) => c.meta.estado === flags.estado);
    if (flags.dueno) cards = cards.filter((c) => c.meta.dueno === flags.dueno);
    if (flags.fase) cards = cards.filter((c) => c.meta.fase === flags.fase);
    for (const c of cards) {
      const p = progress(c);
      console.log(`${c.meta.id.padEnd(7)} ${c.meta.estado.padEnd(9)} ${c.meta.dueno.padEnd(3)} ${String(p.done).padStart(2)}/${String(p.total).padEnd(2)} ${c.meta.titulo}`);
    }
    console.log(`\n${cards.length} tarjeta(s)`);
    break;
  }

  case 'next': {
    const cards = loadCards();
    const ready = cards.filter(
      (c) => c.meta.estado === 'backlog' && !depsPending(c, cards).length && (!flags.dueno || c.meta.dueno === flags.dueno || c.meta.dueno === 'AB'),
    );
    if (!ready.length) console.log('No hay tarjetas listas (revisa dependencias pendientes).');
    for (const c of ready.slice(0, 15)) console.log(`${c.meta.id.padEnd(7)} ${c.meta.dueno.padEnd(3)} ${c.meta.titulo}`);
    break;
  }

  case 'show': {
    const { card } = need(args[0]);
    const p = progress(card);
    console.log(`${card.meta.id} · ${card.meta.titulo}\nEstado: ${card.meta.estado} · Dueño: ${card.meta.dueno} · Fase: ${card.meta.fase} · Avance ${p.done}/${p.total}\nDepende de: ${card.meta.depende.join(', ') || '—'}\n`);
    let n = 0;
    for (const line of card.body.split(/\r?\n/)) {
      if (/^- \[( |x|X)\]/.test(line)) { n++; console.log(`${String(n).padStart(3)}. ${line.slice(2)}`); }
      else console.log(line);
    }
    break;
  }

  case 'start': {
    const { cards, card } = need(args[0]);
    if (card.meta.estado !== 'backlog') die(`${card.meta.id} está en "${card.meta.estado}"; solo se inicia desde Backlog.`);
    if (flags.dueno && flags.dueno !== true) setOwner(card, flags.dueno);
    const pend = depsPending(card, cards);
    if (pend.length) console.warn(`⚠ Dependencias sin terminar: ${pend.join(', ')}. Se puede avanzar; ojo con los contratos que aún no existen.`);
    if (wipCount(cards, card.meta.dueno) >= WIP_LIMIT)
      console.warn(`⚠ ${card.meta.dueno} ya tiene ${WIP_LIMIT} o más tarjetas en curso o revisión.`);
    moveCard(card, 'en-curso');
    rebuild();
    ok(`${card.meta.id} → En curso`);
    break;
  }

  case 'take': {
    const { card } = need(args[0]);
    if (!flags.dueno || flags.dueno === true) die(`Indica el dueño con --dueno ${OWNERS.join('|')}.`);
    if (card.meta.estado === 'hecho') die('La tarjeta ya está en Hecho.');
    setOwner(card, flags.dueno);
    rebuild();
    ok(`${card.meta.id} → dueño ${card.meta.dueno}`);
    break;
  }

  case 'check':
  case 'uncheck': {
    const { card } = need(args[0]);
    const nums = args.slice(1).map(Number).filter((n) => Number.isInteger(n));
    if (!nums.length) die('Indica uno o más números de casilla (ver "show").');
    if (card.meta.estado === 'hecho') die('La tarjeta ya está en Hecho; devuélvela con "back" si hay que reabrirla.');
    for (const n of nums) setCheck(card, n, cmd === 'check');
    writeCard(card);
    rebuild();
    const p = progress(card);
    ok(`${card.meta.id}: ${p.done}/${p.total} casillas marcadas`);
    break;
  }

  case 'review': {
    const { card } = need(args[0]);
    if (card.meta.estado !== 'en-curso') die(`${card.meta.id} está en "${card.meta.estado}"; solo pasa a Revisión desde En curso.`);
    const open = card.boxes.filter((b) => !b.checked && b.section !== 'Cierre');
    if (open.length) die(`Faltan casillas por marcar: ${open.map((b) => `#${b.index} (${b.section}) ${b.text}`).join('\n  ')}`);
    moveCard(card, 'revision');
    rebuild();
    ok(`${card.meta.id} → En revisión. Abre el PR y espera el CI en verde.`);
    break;
  }

  case 'done': {
    const { cards, card } = need(args[0]);
    if (card.meta.estado !== 'revision') die(`${card.meta.id} está en "${card.meta.estado}"; solo pasa a Hecho desde Revisión.`);
    const open = card.boxes.filter((b) => !b.checked);
    if (open.length) die(`No se puede cerrar: faltan casillas.\n  ${open.map((b) => `#${b.index} (${b.section}) ${b.text}`).join('\n  ')}`);
    const pend = depsPending(card, cards);
    if (pend.length) console.warn(`⚠ Cerrada con dependencias sin terminar: ${pend.join(', ')}.`);
    moveCard(card, 'hecho', pend.length ? `dependencias sin terminar al cerrar: ${pend.join(', ')}${flags.nota && flags.nota !== true ? `. ${flags.nota}` : ''}` : undefined);
    rebuild();
    ok(`${card.meta.id} → Hecho 🎉`);
    break;
  }

  case 'back': {
    const { card } = need(args[0]);
    const order = STATES.map((s) => s.key);
    const i = order.indexOf(card.meta.estado);
    if (i <= 0) die('La tarjeta ya está en Backlog.');
    if (!flags.nota) die('Indica el motivo con --nota "...".');
    moveCard(card, order[i - 1], `devuelta: ${flags.nota}`);
    rebuild();
    ok(`${card.meta.id} → ${stateByKey(order[i - 1]).label}`);
    break;
  }

  case 'new': {
    for (const k of ['id', 'fase', 'titulo']) if (!flags[k] || flags[k] === true) die(`Falta --${k}.`);
    if (!PHASES[flags.fase]) die(`Fase desconocida. Usa: ${Object.keys(PHASES).join(', ')}`);
    const kind = flags.kind || 'ui';
    if (!DEFAULTS[kind]) die(`Tipo desconocido. Usa: ${Object.keys(DEFAULTS).join(', ')}`);
    const card = createCard({
      id: flags.id, fase: flags.fase, titulo: flags.titulo, dueno: flags.dueno || 'AB', kind,
      depende: flags.depende ? String(flags.depende).split(',').map((s) => s.trim()) : [],
    });
    rebuild();
    ok(`Creada ${path.relative(process.cwd(), card.file)}. Completa Objetivo y Subtareas antes de empezar.`);
    break;
  }

  case 'validate': {
    const cards = loadCards();
    const { errors, warn } = validate(cards);
    for (const w of warn) console.warn(`⚠ ${w}`);
    for (const e of errors) console.error(`✖ ${e}`);
    if (errors.length) { console.error(`\n${errors.length} error(es) en el tablero.`); process.exit(1); }
    ok(`Tablero válido (${cards.length} tarjetas).`);
    break;
  }

  case 'build':
    rebuild();
    ok('Generados tablero/TABLERO.md y tablero/index.html');
    break;

  case 'stats':
    for (const p of phaseStats(loadCards())) console.log(`${p.label.padEnd(34)} ${String(p.done).padStart(2)}/${String(p.total).padEnd(2)} ${p.pct}%`);
    break;

  default:
    die(`Comando desconocido "${cmd}". Usa "help".`);
}
