'use strict';
/* =========================== pixel icons (8x8) =========================== */
const ICONS = {
  pen:   ['......##','.....#.#','....#.#.','...#.#..','..#.#...','.##.#...','.#.##...','####....'],
  gear:  ['..####..','.#....#.','##.##.##','#.#..#.#','#.#..#.#','##.##.##','.#....#.','..####..'],
  x:     ['##....##','.##..##.','..####..','...##...','..####..','.##..##.','##....##','........'],
  up:    ['...##...','..####..','.######.','########','...##...','...##...','...##...','...##...'],
  down:  ['...##...','...##...','...##...','...##...','########','.######.','..####..','...##...'],
  plus:  ['...##...','...##...','...##...','########','########','...##...','...##...','...##...'],
  minus: ['........','........','........','########','########','........','........','........'],
  check: ['.......#','......##','.....##.','#...##..','##.##...','.###....','..#.....','........'],
  play:  ['#.......','###.....','#####...','#######.','#######.','#####...','###.....','#.......'],
  log:   ['##.#####','........','##.#####','........','##.#####','........','##.#####','........']
};
const icon = (k, color = 'currentColor') => `<svg class="icon" viewBox="0 0 8 8" shape-rendering="crispEdges">${ICONS[k].map((r, y) => { let o = ''; for (let x = 0; x < 8; x++) if (r[x] === '#') o += `<rect x="${x}" y="${y}" width="1" height="1" fill="${color}"/>`; return o; }).join('')}</svg>`;

/* =========================== i18n =========================== */
const I18N = {
  en: { select: 'STAGE SELECT', clear: 'CLEAR', edit: 'EDIT', editTitle: 'EDIT EXERCISE', addTitle: 'NEW EXERCISE', settings: 'OPTIONS', sets: 'sets', reps: 'reps', set: 'SET',
    done: 'DONE', rest: 'REST', resting: 'RESTING', ready: 'READY?', go: 'GO!!', hit: 'HIT!', last: 'LAST ONE!', stageClear: 'STAGE CLEAR', allClear: 'ALL CLEAR!', cantGo: "✕ CAN'T GO ON", otherRoutine: 'OTHER ROUTINE', failAsk: 'SET {n} · HOW MANY REPS DID YOU DO?', failStamp: 'STOP!', failLbl: 'STOPPED', failTag: '✕ SET {s} · {r} REPS', lastFail: 'LAST TIME: STOPPED AT SET {s} ({r} REPS)', failSaved: 'STOPPED · SAVED TO THE REGISTER', volume: 'VOLUME',
    skip: 'SKIP', newWorkout: 'NEW WORKOUT', addExercise: 'ADD EXERCISE', save: 'SAVE', delete: 'DELETE', code: 'CODE', name: 'NAME', kg: 'WEIGHT (KG)',
    restOverride: 'REST FOR THIS EXERCISE', useDefault: 'default', notes: 'NOTES', sprite: 'SPRITE', restDefault: 'REST TIME',
    restDefaultSub: 'Countdown after every DONE', sound: 'SOUND', soundSub: 'Only HIT, the bell, 3-2-1 and GO. Short clips, so your music ducks instead of stopping.', vibration: 'RUMBLE',
    notify: 'STATUS BAR TIMER', notifySub: 'Countdown in the notification shade while you rest, and an alarm notification at zero. Rings even if the app is in the background.',
    cancel: 'CANCEL', log: 'LOG', workouts: 'WORKOUTS', changes: 'CHANGES', total: 'TOTAL', thisWeek: 'THIS WEEK', thisMonth: 'THIS MONTH', perWeek: 'PER WEEK', exercisesN: 'EXERCISES', noWorkouts: 'NO WORKOUTS YET.<br>CLEAR AN EXERCISE AND IT LANDS HERE.', addPastDay: 'ADD PAST DAY', sync: 'SYNC WITH SEGRETARIO', syncSub: 'Automatic. Register and data go to the Segretario after every change; routines edited by Claude chats come back here.', syncOff: 'Not configured in this build.', fromClaude: 'FROM CLAUDE', pulled: 'ROUTINES UPDATED FROM CLAUDE', syncNow: 'SYNC NOW', syncSaved: 'TOKEN SAVED', syncOk: 'SYNCED', syncFail: 'SYNC FAILED', lastSync: 'Last sync', never: 'never', syncNoToken: 'No token yet.', syncMissing: 'CLAUDE SYNC NOT SET · TAP TO FIX', tokenOk: 'TOKEN OK', tokenBad: 'TOKEN REJECTED', lastErr: 'Last error', pickReps: 'REPS', pickKg: 'KG', howWasIt: 'HOW WAS IT?', easy: 'EASY', normal: 'NORMAL', hard: 'HARD', lastTime: 'LAST TIME', easyStreak: 'EASY {n}× IN A ROW', tryUp: 'TRY', hardStreak: 'HARD {n}× IN A ROW · MAYBE LOWER THE WEIGHT', kgUpped: 'KG {a} → {b}', exactOk: 'Exact alarm allowed.', exactBlocked: 'Exact alarm BLOCKED: the bell can be minutes late. Tap ALARM and allow it.', alarmBtn: 'ALARM', lastCrash: 'LAST CRASH', crashClear: 'CLEAR', inexactWarn: 'ALARM NOT EXACT · allow it in Options', finishWorkout: 'FINISH WORKOUT', finishConfirm: "Close today's workout? What you did so far is saved to the register and the list resets.", savedToday: 'WORKOUT SAVED TODAY', partialLbl: 'PARTIAL', nativeErr: 'ALARM ERROR', notifs: 'NOTIFICATIONS', notifOk: 'Allowed. The countdown, DONE / SKIP buttons and GO alert show here.', notifBlocked: 'BLOCKED. Tap SETTINGS and allow notifications for Gym Bro.', notifXiaomi: 'Xiaomi phone: also set Battery saver to No restrictions and enable Autostart, or the alarm is killed in the background.', test: 'TEST', settingsBtn: 'SETTINGS', battery: 'BATTERY', resetToday: 'RESET TODAY', resetTodayConfirm: "Reset this exercise for today? It is also removed from today's workout record.", routines: 'ROUTINES', addRoutine: 'ADD ROUTINE', routineName: 'Routine name', deleteRoutine: 'Delete this routine and its exercises?', justUpped: 'JUST UPPED', lowered: 'LOWERED', exLog: 'HISTORY', newWorkoutPick: 'NEW WORKOUT · PICK A ROUTINE', current: 'CURRENT', noExLog: 'NOTHING YET FOR THIS EXERCISE.', update: 'UPDATE', installNow: 'INSTALL', downloading: 'DOWNLOADING', upToDate: 'UP TO DATE', updFail: 'UPDATE CHECK FAILED', version: 'VERSION', check: 'CHECK', allowInstall: 'Allow installs from Gym Bro, then tap INSTALL again.', again: 'DO AGAIN?', continueLbl: 'CONTINUE', newWorkoutConfirm: "Reset today's ticks? The workout history keeps today's exercises.", noDetails: 'NO DETAILS', date: 'DATE', pickExercises: 'EXERCISES DONE (OPTIONAL)', deleteDay: 'Delete this gym day?', gymDay: 'GYM DAY', logEmpty: 'NO CHANGES YET.<br>EDITS SHOW UP HERE.', logClear: 'CLEAR LOG', logClearConfirm: 'Delete the whole log?', added: 'ADDED', deleted: 'DELETED', today: 'TODAY', yesterday: 'YESTERDAY', keepAwake: 'SCREEN ON', keepAwakeSub: 'While an exercise is open',
    crt: 'CRT SCANLINES', crtSub: 'Retro monitor look', language: 'LANGUAGE', resetData: 'RESTORE DEFAULT EXERCISES', install: 'INSTALL APP', installSub: 'Add to home screen, full screen and offline',
    empty: 'NO STAGES YET.<br>ADD ONE FROM EDIT.', deleteConfirm: 'Delete this exercise?', resetConfirm: 'Replace all exercises with the defaults?', exercise: 'EXERCISE',
    hint: '▲▼ SELECT STAGE · TAP TO START', tapDone: 'TAP DONE AFTER EACH SET', notifTitle: 'Rest over', notifBody: 'GO! Next set', exit: 'EXIT', of: 'OF', on: 'ON', off: 'OFF',
    round: 'SET', clearedToday: 'CLEAR TODAY' },
  it: { select: 'SCEGLI ESERCIZIO', clear: 'FATTO', edit: 'MODIFICA', editTitle: 'MODIFICA ESERCIZIO', addTitle: 'NUOVO ESERCIZIO', settings: 'OPZIONI', sets: 'serie', reps: 'rip', set: 'SERIE',
    done: 'FATTO', rest: 'RIPOSO', resting: 'RIPOSO', ready: 'PRONTO?', go: 'VIA!!', hit: 'BOOM!', last: "L'ULTIMA!", stageClear: 'ESERCIZIO OK', allClear: 'TUTTO FATTO!', cantGo: '✕ NON CE LA FACCIO', otherRoutine: 'ALTRA SCHEDA', failAsk: 'SERIE {n} · QUANTE RIPETIZIONI HAI FATTO?', failStamp: 'STOP!', failLbl: 'CEDUTO', failTag: '✕ SERIE {s} · {r} RIP', lastFail: 'ULTIMA VOLTA: CEDUTO ALLA SERIE {s} ({r} RIP)', failSaved: 'CEDUTO · SALVATO NEL REGISTRO', volume: 'VOLUME',
    skip: 'SALTA', newWorkout: 'NUOVO ALLENAMENTO', addExercise: 'AGGIUNGI ESERCIZIO', save: 'SALVA', delete: 'ELIMINA', code: 'CODICE', name: 'NOME', kg: 'PESO (KG)',
    restOverride: 'RIPOSO PER QUESTO ESERCIZIO', useDefault: 'predefinito', notes: 'NOTE', sprite: 'SPRITE', restDefault: 'TEMPO DI RIPOSO',
    restDefaultSub: 'Conto alla rovescia dopo ogni FATTO', sound: 'SUONO', soundSub: 'Solo FATTO, campana, 3-2-1 e VIA. Clip brevi: la musica si abbassa invece di fermarsi.', vibration: 'VIBRAZIONE',
    notify: 'TIMER NELLA BARRA', notifySub: 'Conto alla rovescia nelle notifiche durante il riposo e notifica di allarme a zero. Suona anche con l\'app in background.',
    cancel: 'ANNULLA', log: 'REGISTRO', workouts: 'ALLENAMENTI', changes: 'MODIFICHE', total: 'TOTALE', thisWeek: 'QUESTA SETT.', thisMonth: 'QUESTO MESE', perWeek: 'A SETTIMANA', exercisesN: 'ESERCIZI', noWorkouts: 'NESSUN ALLENAMENTO.<br>COMPLETA UN ESERCIZIO E APPARE QUI.', addPastDay: 'AGGIUNGI GIORNO', sync: 'SYNC CON IL SEGRETARIO', syncSub: 'Automatica. Registro e dati vanno al Segretario a ogni modifica; le schede modificate dalle chat Claude tornano qui.', syncOff: 'Non configurata in questa build.', fromClaude: 'DA CLAUDE', pulled: 'SCHEDE AGGIORNATE DA CLAUDE', syncNow: 'SINCRONIZZA ORA', syncSaved: 'TOKEN SALVATO', syncOk: 'SINCRONIZZATO', syncFail: 'SYNC FALLITA', lastSync: 'Ultima sync', never: 'mai', syncNoToken: 'Nessun token.', syncMissing: 'SYNC CLAUDE NON ATTIVA · TOCCA', tokenOk: 'TOKEN OK', tokenBad: 'TOKEN RIFIUTATO', lastErr: 'Ultimo errore', pickReps: 'RIPETIZIONI', pickKg: 'KG', howWasIt: "COM'È ANDATA?", easy: 'FACILE', normal: 'NORMALE', hard: 'DURO', lastTime: 'ULTIMA VOLTA', easyStreak: 'FACILE {n}× DI FILA', tryUp: 'PROVA', hardStreak: 'DURO {n}× DI FILA · FORSE ABBASSA IL PESO', kgUpped: 'KG {a} → {b}', exactOk: 'Allarme esatto consentito.', exactBlocked: 'Allarme esatto BLOCCATO: la campana può arrivare in ritardo di minuti. Tocca ALLARME e consentilo.', alarmBtn: 'ALLARME', lastCrash: 'ULTIMO CRASH', crashClear: 'CANCELLA', inexactWarn: 'ALLARME NON ESATTO · consentilo nelle Opzioni', finishWorkout: 'CHIUDI ALLENAMENTO', finishConfirm: 'Chiudere l\'allenamento di oggi? Quello che hai fatto finora viene salvato nel registro e la lista si azzera.', savedToday: 'ALLENAMENTO SALVATO OGGI', partialLbl: 'PARZIALE', nativeErr: 'ERRORE ALLARME', notifs: 'NOTIFICHE', notifOk: 'Consentite. Qui compaiono il conto alla rovescia, i tasti FATTO / SALTA e l\'avviso VIA.', notifBlocked: 'BLOCCATE. Tocca IMPOSTAZIONI e consenti le notifiche a Gym Bro.', notifXiaomi: 'Telefono Xiaomi: imposta anche Risparmio batteria su Nessuna restrizione e attiva l\'Avvio automatico, altrimenti l\'allarme viene ucciso in background.', test: 'PROVA', settingsBtn: 'IMPOSTAZIONI', battery: 'BATTERIA', resetToday: 'AZZERA OGGI', resetTodayConfirm: 'Azzerare questo esercizio per oggi? Viene tolto anche dal registro di oggi.', routines: 'SCHEDE', addRoutine: 'AGGIUNGI SCHEDA', routineName: 'Nome della scheda', deleteRoutine: 'Eliminare questa scheda e i suoi esercizi?', justUpped: 'APPENA AUMENTATO', lowered: 'DIMINUITO', exLog: 'STORICO', newWorkoutPick: 'NUOVO ALLENAMENTO · SCEGLI LA SCHEDA', current: 'ATTUALE', noExLog: 'ANCORA NIENTE PER QUESTO ESERCIZIO.', update: 'AGGIORNAMENTO', installNow: 'INSTALLA', downloading: 'SCARICO', upToDate: 'GIÀ AGGIORNATA', updFail: 'CONTROLLO FALLITO', version: 'VERSIONE', check: 'CONTROLLA', allowInstall: 'Consenti le installazioni da Gym Bro, poi tocca di nuovo INSTALLA.', again: 'RIFARE?', continueLbl: 'CONTINUA', newWorkoutConfirm: 'Azzerare le spunte di oggi? Lo storico degli allenamenti resta.', noDetails: 'SENZA DETTAGLI', date: 'DATA', pickExercises: 'ESERCIZI FATTI (FACOLTATIVO)', deleteDay: 'Eliminare questo giorno di palestra?', gymDay: 'PALESTRA', logEmpty: 'ANCORA NIENTE.<br>LE MODIFICHE FINISCONO QUI.', logClear: 'SVUOTA REGISTRO', logClearConfirm: 'Cancellare tutto il registro?', added: 'AGGIUNTO', deleted: 'ELIMINATO', today: 'OGGI', yesterday: 'IERI', keepAwake: 'SCHERMO ACCESO', keepAwakeSub: 'Mentre un esercizio è aperto',
    crt: 'SCANLINE CRT', crtSub: 'Effetto monitor retro', language: 'LINGUA', resetData: 'RIPRISTINA ESERCIZI', install: 'INSTALLA APP', installSub: 'Aggiungi alla Home, a tutto schermo e offline',
    empty: 'NESSUN ESERCIZIO.<br>AGGIUNGILO DA MODIFICA.', deleteConfirm: 'Eliminare questo esercizio?', resetConfirm: 'Sostituire tutti gli esercizi con quelli predefiniti?', exercise: 'ESERCIZIO',
    hint: '▲▼ SCEGLI · TOCCA PER INIZIARE', tapDone: 'PREMI FATTO DOPO OGNI SERIE', notifTitle: 'Riposo finito', notifBody: 'VIA! Prossima serie', exit: 'ESCI', of: 'DI', on: 'ON', off: 'OFF',
    round: 'SERIE', clearedToday: 'FATTI OGGI' }
};
const t = k => (I18N[state.settings.lang] || I18N.en)[k] ?? k;

/* =========================== state =========================== */
const DEFAULT_EXERCISES = [
  { code: 'A01', name: 'Vertical Chest Press', sets: 4, reps: 10, kg: 40, diagram: 'chestpress', notes: 'Riesco' },
  { code: 'E04', name: 'Leg Extension Machine', sets: 4, reps: 10, kg: 35, diagram: 'legext', notes: 'Sopra il piede zona tibia, cuscinetto indietro, sedile fino al ginocchio, piede a martello' },
  { code: 'B02', name: 'Lat Machine', sets: 4, reps: 10, kg: 45, diagram: 'latpull', notes: 'A malapena' },
  { code: 'B01', name: 'Vogatore a tiraggio centrale', sets: 4, reps: 10, kg: 35, diagram: 'row', notes: '40 kg mi fa male, tengo 35' },
  { code: 'F10', name: 'Abdominal Machine', sets: 4, reps: 12, kg: 45, diagram: 'abs', notes: 'A malapena' },
  { code: 'E05', name: 'Leg Curl Machine', sets: 4, reps: 10, kg: 40, diagram: 'legcurl', notes: '' },
  { code: 'E01', name: 'Leg Press', sets: 4, reps: 10, kg: 85, diagram: 'legpress', notes: 'Appena alzato' }
];
/* the routines a new user of the shareable APK starts with (gym80 machines, A/B rotation) */
const DEFAULT_ROUTINES = [
  { name: 'SCHEDA A', exercises: [
    { code: 'E01', name: 'Leg Press', reps: 10, sets: 4, kg: 85, rest: 90, diagram: 'legpress' },
    { code: 'A01', name: 'Vertical Chest Press', reps: 10, sets: 4, kg: 45, rest: 90, diagram: 'chestpress' },
    { code: 'B02', name: 'Lat Machine', reps: 10, sets: 4, kg: 45, rest: 90, diagram: 'latpull' },
    { code: 'E04', name: 'Leg Extension Machine', reps: 10, sets: 4, kg: 45, rest: 60, diagram: 'legext' },
    { code: '', name: 'Alzate laterali machine', reps: 10, sets: 4, kg: 10, rest: 60, diagram: 'latraise' },
    { code: '', name: 'Butterfly reverse', reps: 10, sets: 4, kg: 30, rest: 60, diagram: 'revfly' },
    { code: '', name: 'Face pull', reps: 12, sets: 3, kg: 15, rest: 60, diagram: 'facepull' },
    { code: '', name: 'Tricep machine', reps: 12, sets: 4, kg: 25, rest: 60, diagram: 'tricep' },
    { code: 'F10', name: 'Abdominal Machine', reps: 10, sets: 4, kg: 60, rest: 60, diagram: 'abs' }] },
  { name: 'SCHEDA B', exercises: [
    { code: 'E05', name: 'Leg Curl Machine', reps: 10, sets: 4, kg: 35, rest: 90, diagram: 'legcurl' },
    { code: 'B01', name: 'Vogatore a tiraggio centrale', reps: 10, sets: 4, kg: 45, rest: 90, diagram: 'row' },
    { code: 'B02', name: 'Lat Machine', reps: 10, sets: 4, kg: 45, rest: 90, diagram: 'latpull' },
    { code: '', name: 'Butterfly reverse', reps: 10, sets: 4, kg: 30, rest: 60, diagram: 'revfly' },
    { code: 'E02', name: 'Abduction Machine', reps: 10, sets: 4, kg: 50, rest: 60, diagram: 'adduct' },
    { code: '', name: 'Abduction machine outwards', reps: 10, sets: 4, kg: 40, rest: 60, diagram: 'abduct' },
    { code: '', name: 'Bicep machine', reps: 10, sets: 4, kg: 20, rest: 60, diagram: 'biccurl' },
    { code: 'F10', name: 'Abdominal Machine', reps: 10, sets: 4, kg: 60, rest: 60, diagram: 'abs' }] },
  { name: 'TUTTI GLI ESERCIZI', exercises: [
    { code: 'A01', name: 'Vertical Chest Press', reps: 10, sets: 4, kg: 45, rest: 90, diagram: 'chestpress' },
    { code: 'E04', name: 'Leg Extension Machine', reps: 10, sets: 4, kg: 45, rest: 60, diagram: 'legext' },
    { code: 'B02', name: 'Lat Machine', reps: 10, sets: 4, kg: 45, rest: 90, diagram: 'latpull' },
    { code: 'B01', name: 'Vogatore a tiraggio centrale', reps: 10, sets: 4, kg: 45, rest: 90, diagram: 'row' },
    { code: 'F10', name: 'Abdominal Machine', reps: 10, sets: 4, kg: 60, rest: 60, diagram: 'abs' },
    { code: 'E05', name: 'Leg Curl Machine', reps: 10, sets: 4, kg: 35, rest: 90, diagram: 'legcurl' },
    { code: 'E01', name: 'Leg Press', reps: 10, sets: 4, kg: 85, rest: 90, diagram: 'legpress' },
    { code: '', name: 'Bicep machine', reps: 10, sets: 4, kg: 20, rest: 60, diagram: 'biccurl' },
    { code: 'E02', name: 'Abduction Machine', reps: 10, sets: 4, kg: 50, rest: 60, diagram: 'adduct' },
    { code: '', name: 'Abduction machine outwards', reps: 10, sets: 4, kg: 40, rest: 60, diagram: 'abduct' },
    { code: '', name: 'Butterfly reverse', reps: 10, sets: 4, kg: 30, rest: 60, diagram: 'revfly' },
    { code: '', name: 'Face pull', reps: 12, sets: 3, kg: 15, rest: 60, diagram: 'facepull' },
    { code: '', name: 'Tricep machine', reps: 12, sets: 4, kg: 25, rest: 60, diagram: 'tricep' },
    { code: '', name: 'Alzate laterali machine', reps: 10, sets: 4, kg: 10, rest: 60, diagram: 'latraise' }] }
];
const KEY = 'gymbro.v1';
const uid = () => Math.random().toString(36).slice(2, 9);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const SHARE = !!window.GYMBRO_SHARE;
const freshExercises = () => DEFAULT_EXERCISES.map(e => ({ id: uid(), rest: null, doneSets: 0, ...e, ...(SHARE ? { notes: '' } : {}) }));
let state = load();
/* routines: several named exercise lists; state.exercises always points at the active one */
function migrateRoutines(st) {
  if (!st.routines) { st.routines = [{ id: uid(), name: 'ROUTINE A', exercises: st.exercises || [] }]; st.routine = st.routines[0].id; delete st.exercises; }
  if (!st.routines.find(r => r.id === st.routine)) st.routine = st.routines[0].id;
  Object.defineProperty(st, 'exercises', { enumerable: false, configurable: true,
    get() { return (st.routines.find(r => r.id === st.routine) || st.routines[0]).exercises; },
    set(v) { (st.routines.find(r => r.id === st.routine) || st.routines[0]).exercises = v; } });
  return st;
}
const activeRoutine = () => state.routines.find(r => r.id === state.routine) || state.routines[0];
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && (s.routines || s.exercises)) { s.settings = { crt: true, ...s.settings }; s.log = s.log || [];
    if (!s.history) { s.history = {}; for (const l of [...s.log].reverse()) if (l.kind === 'clear' && l.to) historyAdd(s, l.t, { code: l.code, name: l.name, ...l.to }); }
    if (!s.settings.notifyV2) { s.settings.notify = true; s.settings.notifyV2 = true; }
    seedKnownDays(s); return redrawMachines(renameAllList(migrateRoutines(s))); } } catch (e) { try { const raw = localStorage.getItem(KEY); if (raw) localStorage.setItem(KEY + '.broken.' + Date.now(), raw); } catch (x) {} }
  if (SHARE) { const routines = DEFAULT_ROUTINES.map(r => ({ id: uid(), name: r.name, exercises: r.exercises.map(e => ({ id: uid(), doneSets: 0, notes: '', ...e })) }));
    return migrateRoutines({ routines, routine: routines[0].id, log: [], history: {}, settings: { rest: 90, sound: true, vibrate: true, notify: true, notifyV2: true, wake: true, crt: true, lang: (navigator.language || 'en').startsWith('it') ? 'it' : 'en' }, day: today(), routinesV3: true, diagramsV2: true }); }
  return migrateRoutines(seedKnownDays({ log: [], history: {}, settings: { rest: 90, sound: true, vibrate: true, notify: true, notifyV2: true, wake: true, crt: true, lang: (navigator.language || 'en').startsWith('it') ? 'it' : 'en' }, exercises: freshExercises(), day: today() }));
}
/* the all-exercises list is not part of the A/B rotation */
const isAllList = r => /^(TUTT|ALL\b)/.test(r.name);
/* "ROUTINE A" next to "SCHEDA A" was confusing: it is the list of every exercise */
function renameAllList(st) {
  if (st.routinesV3) return st;
  const ra = st.routines.find(r => r.name === 'ROUTINE A');
  if (ra && st.routines.some(r => /^SCHEDA/.test(r.name))) { ra.prevName = ra.name; ra.name = 'TUTTI GLI ESERCIZI'; }
  st.routinesV3 = true; return st;
}
/* the routine for today: the next one in the rotation after the last workout */
function suggestRoutine() {
  const cycle = state.routines.filter(r => !isAllList(r));
  if (cycle.length < 2) return null;
  const td = today(), days = Object.keys(state.history).filter(d => d < td && state.history[d].length).sort().reverse();
  if (!days.length) return null;
  const list = state.history[days[0]], score = r => list.filter(x => x.routine ? x.routine === r.name : r.exercises.some(e => sameEx(e, x))).length;
  let last = null, best = 0; for (const r of cycle) { const sc = score(r); if (sc > best) { best = sc; last = r; } }
  return last ? cycle[(cycle.indexOf(last) + 1) % cycle.length] : null;
}
/* gym80 drawings (v28): give every exercise the drawing that matches its machine name, once */
function redrawMachines(st) {
  if (st.diagramsV2 || !window.GymSprites || !GymSprites.guess) return st;
  for (const r of st.routines) for (const e of r.exercises) { const g = GymSprites.guess(e.name); if (g) e.diagram = g; }
  st.diagramsV2 = true; st.diagramsPush = true; return st;
}
function guessGeneric() { if (!window.GymSprites || !GymSprites.guess) return; for (const r of state.routines) for (const e of r.exercises) if (!e.diagram || e.diagram === 'body') { const g = GymSprites.guess(e.name); if (g) e.diagram = g; } }
const diagramFor = (name, d) => (!d || d === 'body' || !GymSprites.keys.includes(d)) ? (GymSprites.guess(name) || d || 'body') : d;
/* the owner's first three gym days, entered by hand before the history existed */
function seedKnownDays(st) {
  if (st.seeded0919 || SHARE) return st;
  for (const d of ['2026-09-15', '2026-09-17', '2026-09-19']) if (!st.history[d]) st.history[d] = [];
  st.seeded0919 = true; return st;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
function dayCheck() {
  if (state.day === today()) return;
  state.routines.forEach(r => r.exercises.forEach(e => { e.doneSets = 0; delete e.failed; })); state.day = today();
  if (!(state.history[today()] || []).length) { const s = suggestRoutine(); if (s) state.routine = s.id; }
  save();
}
const restOf = e => (e.rest && e.rest > 0) ? e.rest : state.settings.rest;
const isDone = e => e.doneSets >= e.sets;
function dayOf(ts) { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function historyAdd(st, ts, ex) {
  const day = dayOf(ts), list = (st.history[day] = st.history[day] || []);
  const i = list.findIndex(x => x.code === ex.code && x.name === ex.name);
  const entry = { t: ts, code: ex.code, name: ex.name, reps: ex.reps, sets: ex.sets, kg: ex.kg };
  const rt = st.routines && (st.routines.find(r => r.id === st.routine) || st.routines[0]); if (rt) entry.routine = rt.name;
  if (ex.plan && ex.plan !== ex.sets) entry.plan = ex.plan;
  if (ex.feel) entry.feel = ex.feel;
  if (ex.fail) entry.fail = ex.fail;
  if (i >= 0 && !list[i].plan && !list[i].fail && (entry.plan || entry.fail)) return;
  if (i >= 0) list[i] = entry; else list.push(entry);
}
const failedToday = e => !!(e.failed && e.failed.day === dayOf(Date.now()));
const volOf = x => x.kg * x.reps * x.sets + (x.fail ? x.kg * x.fail.reps : 0);
const sameEx = (e, l) => e.code ? l.code === e.code : l.name === e.name;
/* changes to reps/sets/kg since this exercise was last cleared (or in the last 14 days) */
function deltaFor(e) {
  const lastClear = state.log.find(l => (l.kind === 'clear' || l.kind === 'partial' || l.kind === 'fail') && sameEx(e, l));
  const since = lastClear ? lastClear.t : Date.now() - 14 * 864e5, out = {};
  for (const l of state.log) {
    if (l.t <= since) break;
    if (!sameEx(e, l) || !['kg', 'reps', 'sets'].includes(l.kind)) continue;
    if (!out[l.kind]) out[l.kind] = { from: l.from, to: l.to }; else out[l.kind].from = l.from;
  }
  for (const k in out) if (out[k].from === out[k].to) delete out[k];
  return out;
}
/* ratings: most recent entries for this exercise, newest first */
function feelHistory(e) {
  const out = [];
  for (const list of Object.values(state.history)) for (const x of list) if (sameEx(e, x)) out.push(x);
  return out.sort((a, b) => b.t - a.t);
}
function lastFeel(e) { const h = feelHistory(e).find(x => x.feel); return h ? h.feel : null; }
/* consecutive identical ratings at the current weight, newest first */
function feelStreak(e, feel) {
  let n = 0;
  for (const x of feelHistory(e)) { if (x.plan && !x.fail) continue; if (x.feel !== feel || x.kg !== e.kg) break; n++; }
  return n;
}
const upStep = e => e.kg >= 60 ? 5 : 2.5;
function setFeel(e, feel) {
  const d = dayOf(Date.now()), list = state.history[d] || [];
  const h = list.find(x => sameEx(e, x)); if (h) h.feel = feel;
  const l = state.log.find(x => x.kind === 'clear' && sameEx(e, x) && dayOf(x.t) === d); if (l && l.to) l.to.feel = feel;
  save(); syncSoon();
}
const kindLabel = k => k === 'kg' ? 'KG' : k === 'rest' ? t('rest') : t(k).toUpperCase();
function logAdd(e, kind, from, to) {
  state.log.unshift({ t: Date.now(), code: e.code, name: e.name, kind, from, to });
  if (state.log.length > 600) state.log.length = 600;
}

/* =========================== native bridge (Android APK) =========================== */
const NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const RT = NATIVE ? window.Capacitor.registerPlugin('RestTimer') : null;
const setTitle = e => { const next = Math.min(e.sets, e.doneSets + 1); return `${t('set')} ${next}/${e.sets} · ${e.reps} ${t('reps').toUpperCase()}`; };
const setBody = e => `${e.name} · ${e.kg} KG`;
function nativeArm() {
  if (!RT || !S.ex || S.phase !== 'rest') return;
  const e = S.ex;
  RT.start({ endAt: S.endAt, title: `${t('rest')} → ${setTitle(e)}`, body: setBody(e),
    goTitle: `${t('go')} ${setTitle(e)}`, goBody: setBody(e),
    skipLabel: t('skip'), plusLabel: '+15S', nextTitle: setTitle(e), nextBody: setBody(e), doneLabel: t('done') }).then(r => { if (r && r.mode === 'inexact') toast(t('inexactWarn')); }).catch(err => toast(`${t('nativeErr')}: ${(err && err.message) || err}`));
}
/* persistent notification while working a set: reps + DONE button */
function nativeShowSet() {
  if (!RT || !S.open || !S.ex) return;
  if (S.phase !== 'set') { if (S.phase === 'cleared') RT.dismiss().catch(() => {}); return; }
  RT.showSet({ title: setTitle(S.ex), body: setBody(S.ex), doneLabel: t('done') }).catch(err => toast(`${t('nativeErr')}: ${(err && err.message) || err}`));
}
function nativePip() {
  if (!RT) return;
  const on = S.open && (S.phase === 'set' || S.phase === 'rest' || S.phase === 'go');
  RT.setPip({ enabled: on, mode: S.phase === 'rest' ? 'rest' : 'set', doneLabel: t('done'), skipLabel: t('skip'), plusLabel: '+15S' }).catch(() => {});
}
let inPip = false;
function setPipUI(on) {
  inPip = on; document.body.classList.toggle('pip', on);
  $('#pipView').classList.toggle('hidden', !on);
  renderPip();
}
function renderPip() {
  if (!inPip) return;
  const e = S.ex;
  if (!e || !S.open) { $('#pipNum').textContent = '—'; $('#pipLbl').textContent = ''; return; }
  const next = Math.min(e.sets, e.doneSets + 1);
  if (S.phase === 'rest') { const secs = Math.max(0, Math.ceil((S.endAt - Date.now()) / 1000)); $('#pipNum').textContent = fmtSecs(secs); $('#pipNum').classList.toggle('low', secs <= 3); $('#pipLbl').textContent = `${t('rest')} → ${t('set')} ${next}/${e.sets} · ${e.reps} ${t('reps').toUpperCase()}`; }
  else if (S.phase === 'go') { $('#pipNum').textContent = t('go'); $('#pipLbl').textContent = `${t('set')} ${next}/${e.sets} · ${e.reps} ${t('reps').toUpperCase()}`; }
  else { $('#pipNum').textContent = `${t('set')} ${next}/${e.sets}`; $('#pipNum').classList.remove('low'); $('#pipLbl').textContent = `${e.reps} ${t('reps').toUpperCase()} · ${e.kg} KG · ${e.name}`; }
}
function handleNativeAction(name) {
  if (!S.open) return;
  if (name === 'done' && S.phase === 'set') pressDone();
  else if (name === 'skip' && S.phase === 'rest') endRest(false);
  else if (name === 'plus' && S.phase === 'rest') { S.endAt += 15000; S.dur += 15; tick(); nativeArm(); }
}
if (RT) {
  RT.addListener('action', e => handleNativeAction(e && e.name));
  RT.addListener('pip', e => setPipUI(!!(e && e.on)));
  const consume = () => RT.consumeAction().then(r => { if (r && r.name) handleNativeAction(r.name); }).catch(() => {});
  setTimeout(() => { restoreLive(); setTimeout(consume, 900); }, 300);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) consume(); });
}
function nativeDisarm() { if (RT) RT.cancel().catch(() => {}); }
function saveLive() { state.live = S.open && S.ex ? { id: S.ex.id, phase: S.phase, endAt: S.endAt || 0, day: today() } : null; save(); }
function restoreLive() {
  const l = state.live; if (!l) return false;
  if (l.day && l.day !== today()) { state.live = null; save(); return false; }
  const e = state.exercises.find(x => x.id === l.id); if (!e || isDone(e)) { state.live = null; save(); return false; }
  const resume = l.phase === 'rest' && l.endAt > Date.now() ? { endAt: l.endAt } : null;
  openSession(e.id, resume);
  return true;
}

/* in-app updater (APK): check GitHub releases, download, hand to the system installer */
const UP = NATIVE ? window.Capacitor.registerPlugin('Updater') : null;
const RELEASES = `https://api.github.com/repos/EmanueleZamboni/gym-bro/releases/${SHARE ? 'tags/share' : 'latest'}`;
let upd = null, updChecked = 0, updBusy = false;
async function checkUpdate(manual) {
  if (!UP) return;
  if (!manual && Date.now() - updChecked < 30 * 60e3) return;
  updChecked = Date.now();
  try {
    const v = await UP.getVersion();
    const r = await fetch(RELEASES, { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' });
    const j = await r.json();
    const n = parseInt((String(SHARE ? j.name : j.tag_name).match(/\d+/) || [])[0], 10);
    const asset = (j.assets || []).find(a => a.name === (SHARE ? 'gym-bro-share.apk' : 'gym-bro.apk'));
    if (n > (v.versionCode || 0) && asset) { upd = { n, url: asset.browser_download_url }; renderUpdate(); }
    else if (manual) toast(t('upToDate'));
  } catch (e) { if (manual) toast(t('updFail')); }
}
function renderUpdate() {
  const el = $('#update');
  if (!upd) { el.classList.add('hidden'); return; }
  el.innerHTML = `<span>▲ ${t('update')} <b>v${upd.n}</b></span><button class="btn" id="updGo">${t('installNow')}</button>`;
  el.classList.remove('hidden');
  $('#updGo').addEventListener('click', installUpdate);
}
async function installUpdate() {
  if (!UP || !upd || updBusy) return;
  try {
    const c = await UP.canInstall();
    if (!c.ok) { toast(t('allowInstall')); await UP.openInstallSettings(); return; }
    updBusy = true;
    const btn = $('#updGo'); btn.disabled = true; btn.textContent = `${t('downloading')} 0%`;
    const sub = await UP.addListener('progress', e => { if (btn) btn.textContent = `${t('downloading')} ${e.pct}%`; });
    await UP.install({ url: upd.url });
    sub.remove(); btn.textContent = t('installNow'); btn.disabled = false;
  } catch (e) { toast(t('updFail')); const btn = $('#updGo'); if (btn) { btn.textContent = t('installNow'); btn.disabled = false; } }
  updBusy = false;
}

/* =========================== sync: publish the register to GitHub (branch data) =========================== */
const SYNC = (typeof window !== 'undefined' && window.GYMBRO_SYNC && window.GYMBRO_SYNC.url && window.GYMBRO_SYNC.token) ? window.GYMBRO_SYNC : null;
function buildRegister() {
  const L = [], d2 = n => String(n).padStart(2, '0'), ts = new Date();
  L.push(`# Gym Bro · registro allenamenti di Ema`, ``, `Aggiornato: ${ts.getFullYear()}-${d2(ts.getMonth() + 1)}-${d2(ts.getDate())} ${d2(ts.getHours())}:${d2(ts.getMinutes())} (dal telefono, app Gym Bro).`, ``);
  const days = Object.keys(state.history).sort().reverse();
  const now = new Date(), ym = dayOf(now.getTime()).slice(0, 7);
  L.push(`## Riepilogo`, ``, `- Giorni di palestra totali: ${days.length}`, `- Questo mese: ${days.filter(d => d.startsWith(ym)).length}`, `- Ultimo allenamento: ${days[0] || '-'}`, ``);
  L.push(`## Schede attuali`, ``, `Per cambiare reps, serie, kg, riposo o note di un esercizio da una chat: modifica il documento "schede" (JSON) del progetto Gym Bro con documento_salva. L'app lo applica alla prossima apertura.`, ``);
  for (const r of state.routines) {
    L.push(`### ${r.name}${r.id === state.routine ? ' (attiva)' : ''}`, ``, `| Codice | Esercizio | Reps | Serie | Kg | Riposo | Ultima volta | Note |`, `|---|---|---|---|---|---|---|---|`);
    for (const e of r.exercises) { const lf = lastFeel(e); L.push(`| ${e.code || ''} | ${e.name} | ${e.reps} | ${e.sets} | ${e.kg} | ${e.rest || state.settings.rest}s | ${lf ? t(lf) : ''} | ${(e.notes || '').replace(/\|/g, '/')} |`); }
    L.push(``);
  }
  L.push(`## Allenamenti (dal più recente)`, ``, `"CEDUTO" = Ema ha premuto NON CE LA FACCIO: si è fermato a metà esercizio perché non riusciva più a continuare (dato utile per decidere carichi e serie).`, ``);
  for (const d of days) {
    const list = state.history[d], vol = list.reduce((a, x) => a + volOf(x), 0);
    L.push(`### ${d}${list.length ? ` · ${list.length} esercizi · volume ${vol} kg` : ' · giorno di palestra, senza dettagli'}`);
    for (const x of list) L.push(x.fail
      ? `- ${x.code || ''} ${x.name}: ${x.kg} kg · CEDUTO: ${x.sets} serie complete da ${x.reps} su ${x.plan}, alla serie ${x.fail.set} ha fatto ${x.fail.reps} ripetizioni su ${x.reps} e non ce l'ha fatta a continuare`
      : `- ${x.code || ''} ${x.name}: ${x.reps}×${x.sets}${x.plan ? `/${x.plan} (parziale)` : ''} · ${x.kg} kg${x.feel ? ` · ${t(x.feel)}` : ''}`);
    L.push(``);
  }
  L.push(`## Modifiche recenti (reps / serie / kg)`, ``);
  for (const l of state.log.slice(0, 120)) {
    if (l.kind === 'clear' || l.kind === 'partial' || l.kind === 'fail') continue;
    const when = `${dayOf(l.t)} ${new Date(l.t).toTimeString().slice(0, 5)}`, who = l.by === 'claude' ? ' (da Claude)' : '';
    if (l.kind === 'add') L.push(`- ${when} · aggiunto ${l.code || ''} ${l.name}${who}`);
    else if (l.kind === 'del') L.push(`- ${when} · eliminato ${l.code || ''} ${l.name}${who}`);
    else L.push(`- ${when} · ${l.code || ''} ${l.name}: ${kindLabel(l.kind)} ${l.from} → ${l.to}${who}`);
  }
  return L.join('\n');
}
/* the routines as chats see and edit them (document "schede" of project Gym Bro) */
function buildSchede() {
  return { routines: state.routines.map(r => ({ id: r.id, name: r.name, exercises: r.exercises.map(e => ({ code: e.code || '', name: e.name, reps: e.reps, sets: e.sets, kg: e.kg, rest: e.rest || null, notes: e.notes || '', diagram: e.diagram || 'body' })) })), active: activeRoutine().name };
}
const num = (v, d) => { const n = parseFloat(v); return Number.isFinite(n) ? n : d; };
/* apply a "schede" document edited by a chat; every change is logged as from Claude */
function applySchede(doc) {
  if (!doc || !Array.isArray(doc.routines)) return 0;
  let changes = 0;
  const upper = v => String(v || '').trim().toUpperCase();
  for (const rd of doc.routines) {
    if (!rd || !rd.name) continue;
    let r = (rd.id && state.routines.find(x => x.id === rd.id)) || state.routines.find(x => x.name === upper(rd.name)) || state.routines.find(x => x.prevName === upper(rd.name));
    if (r && rd.id === r.id && r.name !== upper(rd.name) && r.prevName !== upper(rd.name) && !((r.mt || 0) > (state.settings.lastSync || 0))) { r.prevName = r.name; r.name = upper(rd.name); changes++; }
    if (!r) { r = { id: uid(), name: upper(rd.name), exercises: [] }; state.routines.push(r); changes++; }
    const seen = new Set();
    for (const ed of (rd.exercises || [])) {
      if (!ed || !ed.name) continue;
      const code = upper(ed.code);
      let e = r.exercises.find(x => (code && upper(x.code) === code) || x.name.trim().toLowerCase() === String(ed.name).trim().toLowerCase());
      const want = { code, name: String(ed.name).trim(), reps: Math.max(1, Math.round(num(ed.reps, e ? e.reps : 10))), sets: Math.max(1, Math.round(num(ed.sets, e ? e.sets : 4))), kg: Math.max(0, num(ed.kg, e ? e.kg : 0)), rest: 'rest' in ed ? (num(ed.rest, 0) > 0 ? Math.round(num(ed.rest, 0)) : null) : (e ? e.rest : null), notes: 'notes' in ed ? String(ed.notes || '').trim() : (e ? e.notes || '' : ''), diagram: e && state.diagramsPush ? e.diagram : GymSprites.keys.includes(ed.diagram) && ed.diagram !== 'body' ? ed.diagram : diagramFor(ed.name, e ? e.diagram : 'body') };
      if (!e && (state.tomb || []).some(tb => tb.r === r.id && tb.t > (state.settings.lastSync || 0) && (code ? tb.code.toUpperCase() === code : tb.name.toLowerCase() === want.name.toLowerCase()))) continue;
      if (!e) { e = { id: uid(), doneSets: 0, ...want }; r.exercises.push(e); logAdd(e, 'add'); state.log[0].by = 'claude'; changes++; }
      else if ((e.mt || 0) > (state.settings.lastSync || 0)) { /* changed on the phone, not pushed yet: the phone wins */ }
      else {
        for (const k of ['kg', 'reps', 'sets', 'rest']) if ((e[k] || 0) !== (want[k] || 0)) { logAdd({ ...e, ...want }, k, e[k] || 0, want[k] || 0); state.log[0].by = 'claude'; changes++; }
        if (e.name !== want.name || (e.notes || '') !== want.notes || e.code !== want.code || e.diagram !== want.diagram) changes++;
        Object.assign(e, want); if (e.doneSets > e.sets) e.doneSets = e.sets;
      }
      seen.add(e.id);
    }
    for (const e of r.exercises.slice()) if (!seen.has(e.id) && !((e.mt || 0) > (state.settings.lastSync || 0))) { logAdd(e, 'del'); state.log[0].by = 'claude'; r.exercises = r.exercises.filter(x => x !== e); changes++; }
  }
  if (doc.active) { const r = state.routines.find(x => x.name === upper(doc.active) || x.prevName === upper(doc.active)); if (r && r.id !== state.routine) { state.routine = r.id; changes++; } }
  return changes;
}
async function segreq(path, method, body) {
  const url = SYNC.url.replace(/\/$/, '') + path;
  const headers = { Authorization: `Bearer ${SYNC.token}`, Accept: 'application/json', 'Content-Type': 'application/json' };
  const P = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.CapacitorHttp;
  if (NATIVE && P) {
    const r = await P.request({ url, method, headers, data: body || undefined, connectTimeout: 15000, readTimeout: 20000 });
    if (r.status >= 400) throw new Error(`HTTP ${r.status}`);
    return typeof r.data === 'string' ? JSON.parse(r.data || '{}') : (r.data || {});
  }
  const r = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}
let syncBusy = false, syncT = 0;
async function syncNow(manual) {
  if (!SYNC) { if (manual) toast(t('syncOff')); return; }
  if (syncBusy) return; syncBusy = true;
  try {
    const now = Date.now();
    const { syncErr, lastSync, schedeVersion, ...settings } = state.settings;
    const data = { exportedAt: now, routines: state.routines, routine: state.routine, history: state.history, log: state.log, settings };
    // 1. pull: routines edited by chats since the version we applied last
    const pulled = await segreq('/gymbro/pull', 'GET');
    if (pulled && pulled.version && pulled.version !== state.settings.schedeVersion && pulled.schede) {
      const n = applySchede(pulled.schede);
      state.settings.schedeVersion = pulled.version; save();
      if (n) { toast('☁ ' + t('pulled')); if (mode === 'edit') renderEdit(); else renderList(); if (S.open && S.ex) refreshStats(); }
    }
    // 2. push: register, full data, and our current routines
    const res = await segreq('/gymbro/push', 'POST', { updatedAt: now, registro: buildRegister(), data, schede: buildSchede() });
    if (res && res.version) state.settings.schedeVersion = res.version;
    delete state.diagramsPush; state.tomb = [];
    state.settings.lastSync = now; state.settings.syncErr = null; save(); if (manual) toast('✓ ' + t('syncOk'));
    renderSyncStatus();
  } catch (e) { state.settings.syncErr = `${new Date().toLocaleString()} · ${e.message}`; save(); renderSyncStatus(); if (manual) toast(`${t('syncFail')} · ${e.message}`); }
  syncBusy = false;
}
function renderSyncStatus() {
  const s = state.settings, el = $('#sSyncLast'); if (!el) return;
  el.innerHTML = !SYNC ? t('syncOff') : `${t('lastSync')}: ${s.lastSync ? new Date(s.lastSync).toLocaleString() : t('never')}${s.syncErr ? `<br><span class="dn">${t('lastErr')}: ${esc(s.syncErr)}</span>` : ''}`;
}
function syncSoon() { if (!SYNC) return; clearTimeout(syncT); syncT = setTimeout(() => syncNow(false), 8000); }

/* =========================== helpers =========================== */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sfx = n => { if (state.settings.sound) Sfx.play(n); };
const buzz = p => { if (state.settings.vibrate && navigator.vibrate) { try { navigator.vibrate(p); } catch (e) {} } };
let toastT;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2200); }
function flash(yellow) { const f = $('#flash'); f.classList.remove('on'); f.classList.toggle('yellow', !!yellow); void f.offsetWidth; f.classList.add('on'); }
function shake() { const f = $('#fight'); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); }

/* history-backed layers so the Android back button closes things */
const layers = [];
function pushLayer(name, close) { layers.push({ name, close }); history.pushState({ layer: name }, ''); }
function popLayer() { if (layers.length) history.back(); }
window.addEventListener('popstate', () => { const l = layers.pop(); if (l) l.close(); });

/* tile wipe transition (Mega Drive style) */
const wipeEl = $('#wipe');
function wipe(mid) {
  const T = 44, cols = Math.ceil(innerWidth / T), rows = Math.ceil(innerHeight / T);
  wipeEl.style.gridTemplateColumns = `repeat(${cols},${T}px)`; wipeEl.style.gridTemplateRows = `repeat(${rows},${T}px)`;
  let h = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) h += `<i style="transition-delay:${(c + r) * 12}ms"></i>`;
  wipeEl.innerHTML = h;
  const total = (cols + rows) * 12 + 130;
  wipeEl.classList.add('in');
  setTimeout(() => { mid(); setTimeout(() => { wipeEl.classList.remove('in'); setTimeout(() => { wipeEl.innerHTML = ''; }, total); }, 60); }, total);
}

/* =========================== list (stage select) =========================== */
let mode = 'list';
const sprite = (k, f = 0, opts) => GymSprites.svg(k, f, '', opts);
function renderList() {
  dayCheck();
  const el = $('#list'), ex = state.exercises, doneCount = ex.filter(isDone).length;
  const multi = state.routines.length > 1, anyProgress = ex.some(e => e.doneSets > 0);
  const savedToday = !anyProgress && (state.history[dayOf(Date.now())] || []).length > 0;
  $('#subtitle').innerHTML = `${multi ? `<span class="rname">${esc(activeRoutine().name)}</span> <span class="chg">${t('otherRoutine')} ›</span><br>` : ''}${savedToday ? `<span class="saved">✓ ${t('savedToday')}</span>` : `<b>${doneCount}/${ex.length}</b> ${t('clearedToday')}`}`;
  $('#subtitle').classList.toggle('tap', multi);
  if (!ex.length) { el.innerHTML = `<div class="empty">${t('empty')}</div>${multi ? `<div class="center"><button class="btn cyan" id="btnNewWorkout">${t('newWorkout')}</button></div>` : ''}`; const b = $('#btnNewWorkout'); if (b) b.addEventListener('click', newWorkout); return; }
  el.innerHTML = `<div class="stages">${ex.map((e, i) => { const dl = deltaFor(e), lf = lastFeel(e), ez = feelStreak(e, 'easy'); return `
    <button class="stage ${isDone(e) ? 'done' : ''} ${failedToday(e) ? 'failed' : ''}" data-id="${e.id}" style="--i:${i}">
      <div class="sbox">${sprite(e.diagram, 0)}</div>
      <div>
        <span class="scode">${esc(e.code || '—')}</span>${lf ? `<span class="tag ${lf}">${t(lf)}</span>` : ''}${ez >= 3 ? `<span class="tag nudge-up">▲ KG</span>` : ''}
        <div class="sname">${esc(e.name)}</div>
        <div class="sspec"><b>${e.sets}</b>${t('sets')}</div>
        ${e.doneSets > 0 && !isDone(e) ? `<div class="cont">▶ ${t('continueLbl')} ${e.doneSets + 1}/${e.sets}</div>` : ''}
      </div>
      <div class="skg">${dl.reps ? `<i class="${dl.reps.to > dl.reps.from ? 'up' : 'dn'}">${dl.reps.to > dl.reps.from ? '▲' : '▼'}</i>` : ''}${e.reps}<small>${t('reps')}</small></div>
      <div class="skg kg">${dl.kg ? `<i class="${dl.kg.to > dl.kg.from ? 'up' : 'dn'}">${dl.kg.to > dl.kg.from ? '▲' : '▼'}</i>` : ''}${e.kg}<small>KG</small></div>
      ${isDone(e) ? (failedToday(e) ? `<div class="stamp-clear fail">${t('failStamp')}</div>` : `<div class="stamp-clear">${t('clear')}!</div>`) : ''}
    </button>`; }).join('')}</div>
    ${anyProgress || doneCount || multi ? `<div class="center" style="gap:10px;flex-wrap:wrap">${anyProgress ? `<button class="btn" id="btnFinish">${t('finishWorkout')}</button>` : ''}${doneCount || multi ? `<button class="btn ${anyProgress ? 'grey' : 'cyan'}" id="btnNewWorkout">${t('newWorkout')}</button>` : ''}</div>` : ''}`;
  const fin = $('#btnFinish'); if (fin) fin.addEventListener('click', finishWorkout);
  el.querySelectorAll('.stage').forEach(c => {
    c.addEventListener('click', () => { if (suppressClick) return; openSession(c.dataset.id); });
    longPress(c, () => openExerciseMenu(c.dataset.id));
  });
  const nw = $('#btnNewWorkout');
  if (nw) nw.addEventListener('click', newWorkout);
}

/* long press: hold ~500 ms without moving */
let suppressClick = false;
function longPress(el, fn) {
  let timer = 0, x0 = 0, y0 = 0;
  const clear = () => { clearTimeout(timer); timer = 0; el.classList.remove('hold'); };
  el.addEventListener('pointerdown', ev => {
    if (ev.button && ev.button !== 0) return;
    x0 = ev.clientX; y0 = ev.clientY; el.classList.add('hold');
    timer = setTimeout(() => { timer = 0; el.classList.remove('hold'); suppressClick = true; setTimeout(() => { suppressClick = false; }, 700); buzz(20); fn(); }, 500);
  });
  el.addEventListener('pointermove', ev => { if (timer && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 10) clear(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => el.addEventListener(n, clear));
  el.addEventListener('contextmenu', ev => ev.preventDefault());
}
function resetExerciseToday(e) {
  e.doneSets = 0; delete e.failed;
  const d = dayOf(Date.now());
  if (state.history[d]) { state.history[d] = state.history[d].filter(x => !sameEx(e, x)); if (!state.history[d].length) delete state.history[d]; }
  state.log = state.log.filter(l => !((l.kind === 'clear' || l.kind === 'fail' || l.kind === 'partial') && sameEx(e, l) && dayOf(l.t) === d));
  save(); renderList();
}
function openExerciseMenu(id) {
  const e = state.exercises.find(x => x.id === id); if (!e) return;
  openDlg(`${e.code ? e.code + ' · ' : ''}${e.name}`.toUpperCase(), `<div class="menu">
      <button class="btn red" id="mReset">${t('resetToday')}</button>
      <button class="btn grey" id="mEdit">${t('edit')}</button>
      <button class="btn grey" id="mHist">${t('exLog')}</button>
      <button class="btn grey" id="mCancel">${t('cancel')}</button></div>`);
  $('#mReset').addEventListener('click', () => { if (confirm(t('resetTodayConfirm'))) { resetExerciseToday(e); closeDlg(); } });
  $('#mEdit').addEventListener('click', () => { setMode('edit'); openForm(e.id); });
  $('#mHist').addEventListener('click', () => openExerciseLog(e));
  $('#mCancel').addEventListener('click', closeDlg);
}

/* =========================== edit =========================== */
function renderEdit() {
  const el = $('#edit'), ex = state.exercises;
  $('#subtitle').innerHTML = state.routines.length > 1 ? `${t('edit')}<br><span class="rname">${esc(activeRoutine().name)}</span>` : t('edit');
  el.innerHTML = `<div class="stages">${ex.map((e, i) => `
    <div class="row" data-id="${e.id}" style="--i:${i}">
      <div class="sbox">${sprite(e.diagram, 0)}</div>
      <div><div class="sname">${esc(e.name)}</div><div class="sspec">${esc(e.code)} · ${e.reps}×${e.sets} · <b>${e.kg} kg</b>${e.rest ? ` · ${e.rest}s` : ''}</div></div>
      <div class="acts">
        <button class="btn grey sq" data-act="up" ${i === 0 ? 'disabled' : ''}>${icon('up')}</button>
        <button class="btn grey sq" data-act="down" ${i === ex.length - 1 ? 'disabled' : ''}>${icon('down')}</button>
        <button class="btn sq" data-act="edit">${icon('pen')}</button>
      </div>
    </div>`).join('')}</div>
    <div class="center"><button class="btn cyan" id="btnAdd">${icon('plus')} ${t('addExercise')}</button></div>`;
  el.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', ev => {
    const id = ev.currentTarget.closest('.row').dataset.id, i = ex.findIndex(x => x.id === id), act = ev.currentTarget.dataset.act;
    if (act === 'edit') { return openForm(id); }
    const j = act === 'up' ? i - 1 : i + 1; if (j < 0 || j >= ex.length) return;
    [ex[i], ex[j]] = [ex[j], ex[i]]; save();
    renderEdit(); el.querySelectorAll('.row').forEach(r => r.style.animation = 'none'); el.querySelector(`[data-id="${id}"]`).classList.add('bump');
  }));
  $('#btnAdd').addEventListener('click', () => { openForm(null); });
}
function setMode(m) {
  mode = m;
  $('#list').classList.toggle('hidden', m !== 'list');
  $('#edit').classList.toggle('hidden', m !== 'edit');
  $('#btnEdit').innerHTML = m === 'edit' ? icon('check') : icon('pen');
  $('#btnEdit').classList.toggle('grey', m !== 'edit');
  if (m === 'edit') renderEdit(); else renderList();
}
$('#btnEdit').addEventListener('click', () => { setMode(mode === 'edit' ? 'list' : 'edit'); });
$('#btnSettings').innerHTML = icon('gear');

$('#btnClose').innerHTML = icon('x');
$('#dlgClose').innerHTML = icon('x');

/* =========================== dialog =========================== */
let dlgOpen = false;
function openDlg(title, body, foot = '') {
  $('#dlgTitle').textContent = title; $('#dlgBody').innerHTML = body; $('#dlgFoot').innerHTML = foot;
  $('#dlg').classList.add('open'); $('#backdrop').classList.add('open'); $('#dlg').scrollTop = 0;
  if (!dlgOpen) { dlgOpen = true; pushLayer('dlg', closeDlgNow); }
}
function closeDlgNow() { dlgOpen = false; $('#dlg').classList.remove('open'); $('#backdrop').classList.remove('open'); }
function closeDlg() { if (dlgOpen) popLayer(); }
$('#backdrop').addEventListener('click', () => { if (!suppressClick) closeDlg(); });
$('#dlgClose').addEventListener('click', () => { closeDlg(); });

const stepper = (id, val, min, max, step) => `<div class="stepper"><button type="button" class="btn grey sq" data-d="-1">${icon('minus')}</button><input type="number" id="${id}" value="${val}" min="${min}" max="${max}" step="${step}" inputmode="decimal"><button type="button" class="btn grey sq" data-d="1">${icon('plus')}</button></div>`;
function wireSteppers(root) {
  root.querySelectorAll('.stepper').forEach(s => {
    const inp = s.querySelector('input'), step = parseFloat(inp.step) || 1;
    s.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      let v = (parseFloat(inp.value) || 0) + step * parseInt(b.dataset.d);
      v = Math.max(parseFloat(inp.min), Math.min(parseFloat(inp.max), v));
      inp.value = Math.round(v * 100) / 100; inp.dispatchEvent(new Event('input'));
    }));
  });
}
function openForm(id) {
  const e = id ? state.exercises.find(x => x.id === id) : { code: '', name: '', sets: 4, reps: 10, kg: 20, rest: null, notes: '', diagram: 'body' };
  let diagram = e.diagram;
  openDlg(id ? t('editTitle') : t('addTitle'), `
    <div class="grid2" style="grid-template-columns:1fr 2fr">
      <div class="field"><label>${t('code')}</label><input type="text" id="fCodeI" value="${esc(e.code)}" maxlength="6" autocapitalize="characters"></div>
      <div class="field"><label>${t('name')}</label><input type="text" id="fNameI" value="${esc(e.name)}" maxlength="40"></div>
    </div>
    <div class="grid2">
      <div class="field"><label>${t('reps')}</label>${stepper('fReps', e.reps, 1, 100, 1)}</div>
      <div class="field"><label>${t('sets')}</label>${stepper('fSets', e.sets, 1, 20, 1)}</div>
    </div>
    <div class="field"><label>${t('kg')}</label>${stepper('fKg', e.kg, 0, 999, 2.5)}</div>
    <div class="field"><label>${t('restOverride')} <span id="fRestLbl"></span></label>${stepper('fRest', e.rest || 0, 0, 600, 15)}</div>
    <div class="field"><label>${t('sprite')}</label><div class="pick" id="fPick">${GymSprites.keys.map(k => `<button type="button" data-k="${k}" class="${k === diagram ? 'sel' : ''}">${sprite(k, 0)}</button>`).join('')}</div></div>
    <div class="field"><label>${t('notes')}</label><textarea id="fNotesI">${esc(e.notes)}</textarea></div>`,
    `${id ? `<button class="btn red" id="fDelete">${t('delete')}</button>` : ''}<button class="btn" id="fSave">${t('save')}</button>`);
  const body = $('#dlgBody'); wireSteppers(body);
  body.querySelectorAll('#fPick button').forEach(b => b.addEventListener('click', () => {
    diagram = b.dataset.k; body.querySelectorAll('#fPick button').forEach(x => x.classList.toggle('sel', x === b)); 
  }));
  const restLbl = () => { const v = parseInt($('#fRest').value) || 0; $('#fRestLbl').textContent = v ? `· ${v}s` : `· ${t('useDefault')} ${state.settings.rest}s`; };
  $('#fRest').addEventListener('input', restLbl); restLbl();
  $('#fSave').addEventListener('click', () => {
    const data = { code: $('#fCodeI').value.trim().toUpperCase(), name: $('#fNameI').value.trim() || t('exercise'),
      reps: Math.max(1, parseInt($('#fReps').value) || 1), sets: Math.max(1, parseInt($('#fSets').value) || 1),
      kg: Math.max(0, parseFloat($('#fKg').value) || 0), rest: (parseInt($('#fRest').value) || 0) || null, notes: $('#fNotesI').value.trim(), diagram: diagramFor($('#fNameI').value, diagram) };
    if (id) {
      for (const k of ['kg', 'reps', 'sets', 'rest']) if ((e[k] || 0) !== (data[k] || 0)) logAdd({ ...e, ...data }, k, e[k] || 0, data[k] || 0);
      Object.assign(e, data); e.mt = Date.now(); if (e.doneSets > e.sets) e.doneSets = e.sets;
    } else { const ne = { id: uid(), doneSets: 0, ...data, mt: Date.now() }; state.exercises.push(ne); logAdd(ne, 'add'); }
    save(); closeDlg(); renderEdit(); syncSoon();
  });
  const del = $('#fDelete');
  if (del) del.addEventListener('click', () => { if (confirm(t('deleteConfirm'))) { logAdd(e, 'del'); (state.tomb = state.tomb || []).push({ r: state.routine, code: e.code || '', name: e.name, t: Date.now() }); state.exercises = state.exercises.filter(x => x.id !== id); save(); closeDlg(); renderEdit(); syncSoon(); } });
}

let deferredInstall = null;
window.addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); deferredInstall = ev; });
function openSettings() {
  const s = state.settings;
  const tog = (k, on, a = t('on'), b = t('off')) => `<button class="toggle ${on ? '' : 'off'}" data-k="${k}"><span>◄</span> ${on ? a : b} <span>►</span></button>`;
  openDlg(t('settings'), `
    <div class="opt"><div><div class="lab">${t('restDefault')}</div><div class="sub">${t('restDefaultSub')}</div></div><div style="width:160px">${stepper('sRest', s.rest, 5, 600, 5)}</div></div>
    <div class="opt"><div><div class="lab">${t('sound')}</div><div class="sub">${t('soundSub')}</div></div>${tog('sound', s.sound)}</div>
    <div class="opt"><div><div class="lab">${t('vibration')}</div></div>${tog('vibrate', s.vibrate)}</div>
    ${NATIVE ? '' : `<div class="opt"><div><div class="lab">${t('notify')}</div><div class="sub">${t('notifySub')}</div></div>${tog('notify', s.notify)}</div>`}
    <div class="opt"><div><div class="lab">${t('keepAwake')}</div><div class="sub">${t('keepAwakeSub')}</div></div>${tog('wake', s.wake)}</div>
    <div class="opt"><div><div class="lab">${t('crt')}</div><div class="sub">${t('crtSub')}</div></div>${tog('crt', s.crt)}</div>
    <div class="opt"><div><div class="lab">${t('language')}</div></div>${tog('lang', s.lang === 'en', 'EN', 'IT').replace('class="toggle off"', 'class="toggle"')}</div>
    <div class="opt"><div><div class="lab">${t('routines')}</div><div class="sub">${esc(activeRoutine().name)} · ${state.routines.length}</div></div><button class="toggle" id="sRoutines">${t('edit')}</button></div>
    <div class="opt" style="flex-wrap:wrap"><div style="flex:1 1 100%"><div class="lab">${t('sync')}</div><div class="sub">${t('syncSub')}</div><div class="sub" id="sSyncLast"></div></div><button class="toggle" id="sSyncNow">${t('syncNow')}</button></div>
    ${NATIVE ? `<div class="opt" style="flex-wrap:wrap"><div style="flex:1 1 100%"><div class="lab">${t('notifs')}</div><div class="sub" id="sNotif">…</div></div><div class="seg" style="gap:6px;background:none;border:0;padding:0"><button class="toggle" id="sNotifTest">${t('test')}</button><button class="toggle" id="sNotifSet">${t('settingsBtn')}</button><button class="toggle" id="sNotifBat">${t('battery')}</button><button class="toggle" id="sNotifAlarm">${t('alarmBtn')}</button></div></div><div class="opt hidden" id="sCrashRow" style="flex-wrap:wrap"><div style="flex:1 1 100%"><div class="lab">${t('lastCrash')}</div><pre class="sub crash" id="sCrash"></pre></div><button class="toggle" id="sCrashClear">${t('crashClear')}</button></div>` : ''}
    ${NATIVE ? `<div class="opt"><div><div class="lab">${t('version')}</div><div class="sub" id="sVer">…</div></div><button class="toggle" id="sCheck">${t('check')}</button></div>` : ''}
    ${deferredInstall ? `<div class="opt"><div><div class="lab">${t('install')}</div><div class="sub">${t('installSub')}</div></div><button class="btn cyan" id="sInstall">${t('install')}</button></div>` : ''}
    <div class="center"><button class="btn red" id="sReset" style="font-size:9px">${t('resetData')}</button></div>`);
  const body = $('#dlgBody'); wireSteppers(body);
  $('#sRest').addEventListener('input', ev => { const v = parseInt(ev.target.value); if (v >= 5) { s.rest = v; save(); } });
  body.querySelectorAll('.toggle[data-k]').forEach(b => b.addEventListener('click', async () => {
    const k = b.dataset.k;
    if (k === 'lang') { s.lang = s.lang === 'en' ? 'it' : 'en'; document.documentElement.lang = s.lang; save(); openSettings(); if (mode === 'edit') renderEdit(); else renderList(); return; }
    s[k] = !s[k];
    if (k === 'notify' && s.notify) {
      if (!('Notification' in window)) s.notify = false;
      else if (Notification.permission !== 'granted') { const p = await Notification.requestPermission(); if (p !== 'granted') s.notify = false; }
    }
    if (k === 'crt') document.body.classList.toggle('crt', s.crt);
    save(); openSettings();
  }));
  $('#sRoutines').addEventListener('click', () => openRoutinePicker(false));
  renderSyncStatus();
  $('#sSyncNow').addEventListener('click', () => syncNow(true));
  if (RT) {
    const refresh = () => Promise.all([RT.notifStatus(), RT.exactAlarmStatus().catch(() => ({ ok: true }))]).then(([st, ex]) => { const el = $('#sNotif'); if (!el) return;
      const xiaomi = /xiaomi|redmi|poco/i.test(st.manufacturer || '');
      el.innerHTML = `<span class="${st.ok ? 'up' : 'dn'}">${st.ok ? t('notifOk') : t('notifBlocked')}</span><br><span class="${ex.ok ? 'up' : 'dn'}">${ex.ok ? t('exactOk') : t('exactBlocked')}</span>${xiaomi ? '<br>' + t('notifXiaomi') : ''}`; }).catch(() => {});
    RT.lastCrash().then(c => { if (c && c.text) { $('#sCrashRow').classList.remove('hidden'); $('#sCrash').textContent = new Date(c.at).toLocaleString() + '\n' + c.text; } }).catch(() => {});
    $('#sCrashClear').addEventListener('click', () => { RT.clearCrash().catch(() => {}); $('#sCrashRow').classList.add('hidden'); });
    $('#sNotifAlarm').addEventListener('click', () => RT.openExactAlarmSettings().catch(() => {}));
    refresh();
    $('#sNotifTest').addEventListener('click', () => { RT.test({ title: 'GYM BRO · ' + t('test'), body: t('notifOk') }).catch(() => {}); setTimeout(refresh, 1500); });
    $('#sNotifSet').addEventListener('click', () => RT.openNotificationSettings().catch(() => {}));
    $('#sNotifBat').addEventListener('click', () => RT.openBatterySettings().catch(() => {}));
    settingsRefresh = refresh;
  }
  if (UP) { UP.getVersion().then(v => { const el = $('#sVer'); if (el) el.textContent = `v${v.versionCode} · ${v.versionName}`; }).catch(() => {}); $('#sCheck').addEventListener('click', () => checkUpdate(true)); }
  const inst = $('#sInstall');
  if (inst) inst.addEventListener('click', async () => { if (!deferredInstall) return; deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; closeDlg(); });
  $('#sReset').addEventListener('click', () => { if (confirm(t('resetConfirm'))) { state.exercises = freshExercises(); save(); closeDlg(); setMode('list'); } });
}
$('#btnSettings').addEventListener('click', () => { openSettings(); });

let logTab = 'workouts';
function dayLabel(d) {
  const td = dayOf(Date.now()), y = dayOf(Date.now() - 864e5);
  if (d === td) return t('today'); if (d === y) return t('yesterday');
  const [Y, M, D] = d.split('-'); const wd = new Date(+Y, +M - 1, +D).toLocaleDateString(state.settings.lang === 'it' ? 'it-IT' : 'en-GB', { weekday: 'short' }).toUpperCase().replace('.', '');
  return `${wd} ${D}/${M}${+Y !== new Date().getFullYear() ? '/' + Y : ''}`;
}
function renderWorkouts() {
  const days = Object.keys(state.history).sort().reverse();
  const addBtn = `<div class="center" style="margin:8px 0 4px"><button class="btn grey" id="addDay" style="font-size:8px;min-height:40px">${t('addPastDay')}</button></div>`;
  if (!days.length) return addBtn + `<div class="empty">${t('noWorkouts')}</div>`;
  const now = new Date(), ym = dayOf(now.getTime()).slice(0, 7);
  const thisMonth = days.filter(d => d.startsWith(ym)).length;
  const weeks = 16, msDay = 864e5;
  // calendar: 16 columns of weeks, 7 rows Mon..Sun, ending this week
  const todayD = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dow = (todayD.getDay() + 6) % 7; // Mon = 0
  const start = new Date(todayD.getTime() - (dow + (weeks - 1) * 7) * msDay);
  const set = new Set(days);
  let cal = '';
  for (let r = 0; r < 7; r++) for (let c = 0; c < weeks; c++) {
    const d = new Date(start.getTime() + (c * 7 + r) * msDay), k = dayOf(d.getTime());
    const cls = d > todayD ? 'fut' : set.has(k) ? 'on' : ''; cal += `<i class="${cls} ${k === dayOf(now.getTime()) ? 'td' : ''}" style="grid-area:${r + 1}/${c + 1}"></i>`;
  }
  // average over the weeks since the first gym day (this week counts as one), capped at the 16-week window
  const monday = new Date(todayD.getTime() - dow * msDay);
  const first = days[days.length - 1], firstDate = new Date(...first.split('-').map((v, i) => i === 1 ? +v - 1 : +v));
  const weeksActive = Math.min(weeks, Math.max(1, Math.ceil((monday.getTime() + 7 * msDay - firstDate.getTime()) / (7 * msDay))));
  const inWindow = days.filter(d => d >= dayOf(Math.max(start.getTime(), monday.getTime() - (weeksActive - 1) * 7 * msDay))).length;
  const perWeek = (inWindow / weeksActive).toFixed(1);
  const thisWeek = days.filter(d => d >= dayOf(monday.getTime())).length;
  const rows = days.map(d => {
    const list = state.history[d], vol = list.reduce((a, x) => a + volOf(x), 0);
    return `<div class="wday" data-day="${d}"><div class="wh"><b>${dayLabel(d)}</b><span>${list.length ? `${list.length} ${t('exercisesN')} · <em>${vol}</em> KG` : `${t('gymDay')} · ${t('noDetails')}`}<button class="wdel" data-del="${d}" aria-label="delete">${icon('x')}</button></span></div>
      ${list.map(x => `<div class="wrow"><span class="lc ${x.fail ? 'fail' : x.plan ? 'part' : ''}">${esc(x.code || '—')}</span><span class="wn">${esc(x.name)}</span><span class="n">${x.reps}×${x.sets}${x.plan ? `<i>/${x.plan}</i>` : ''}</span><span class="n kg">${x.kg}<small>KG</small></span>${x.fail ? `<span class="tag hard sm">${t('failTag').replace('{s}', x.fail.set).replace('{r}', x.fail.reps)}</span>` : x.feel ? `<span class="tag ${x.feel} sm">${t(x.feel)}</span>` : ''}</div>`).join('')}</div>`;
  }).join('');
  return `<div class="tiles"><div class="tile"><b>${days.length}</b><small>${t('total')}</small></div><div class="tile"><b>${thisWeek}</b><small>${t('thisWeek')}</small></div><div class="tile"><b>${thisMonth}</b><small>${t('thisMonth')}</small></div><div class="tile"><b>${perWeek}</b><small>${t('perWeek')}</small></div></div>
    <div class="cal" style="grid-template-columns:repeat(${weeks},1fr)">${cal}</div>${rows}${addBtn}`;
}
function renderAddDay() {
  return `<div class="field"><label>${t('date')}</label><input type="date" id="adDate" value="${dayOf(Date.now())}" max="${dayOf(Date.now())}"></div>
    <div class="field"><label>${t('pickExercises')}</label><div class="picklist">${state.exercises.map(e => `<button type="button" class="pk" data-id="${e.id}"><span class="lc">${esc(e.code || '—')}</span><span class="wn">${esc(e.name)}</span><span class="n">${e.reps}×${e.sets} · ${e.kg}KG</span></button>`).join('')}</div></div>
    <div class="dlg-btns"><button class="btn grey" id="adCancel">${t('cancel')}</button><button class="btn" id="adSave">${t('save')}</button></div>`;
}
function doneBody(l) {
  const x = l.to, lbl = l.kind === 'clear' ? t('clear') : l.kind === 'fail' ? t('failLbl') : t('partialLbl');
  return `<span class="lk">${lbl}</span><span class="n">${x.reps}×${x.sets}${x.plan ? '/' + x.plan : ''}</span> · <span class="n">${x.kg}</span> KG${x.fail ? ` <span class="tag hard sm">${t('failTag').replace('{s}', x.fail.set).replace('{r}', x.fail.reps)}</span>` : ''}`;
}
function renderChanges() {
  const days = {};
  for (const l of state.log) { const d = dayOf(l.t); (days[d] = days[d] || []).push(l); }
  const row = l => {
    const hh = new Date(l.t).toTimeString().slice(0, 5);
    let body;
    if (l.kind === 'clear' || l.kind === 'partial' || l.kind === 'fail') body = doneBody(l);
    else if (l.kind === 'add') body = `<span class="lk">${t('added')}</span>${esc(l.name)}`;
    else if (l.kind === 'del') body = `<span class="lk">${t('deleted')}</span>${esc(l.name)}`;
    else { const up = l.to > l.from; body = `<span class="lk">${l.kind === 'kg' ? 'KG' : l.kind === 'rest' ? t('rest') : t(l.kind).toUpperCase()}</span><span class="n">${l.from}</span> → <b class="n ${up ? 'up' : 'dn'}">${l.to}</b>`; }
    return `<div class="logrow"><span class="lc ${l.kind === 'clear' ? 'clear' : l.kind === 'partial' ? 'part' : l.kind === 'fail' ? 'fail' : l.kind === 'del' ? 'del' : ''}">${esc(l.code || '—')}</span><div>${body}<span class="ln">${hh} · ${esc(l.name)}</span></div></div>`;
  };
  return state.log.length ? Object.keys(days).sort().reverse().map(d => `<div class="logday">${dayLabel(d)}</div>${days[d].map(row).join('')}`).join('') : `<div class="empty">${t('logEmpty')}</div>`;
}
function openLog(tab) {
  if (tab) logTab = tab;
  const tabs = `<div class="tabs"><button class="${logTab === 'workouts' ? 'on' : ''}" data-tab="workouts">${t('workouts')}</button><button class="${logTab === 'changes' ? 'on' : ''}" data-tab="changes">${t('changes')}</button></div>`;
  const content = logTab === 'workouts' ? renderWorkouts() : renderChanges();
  openDlg(t('log'), tabs + content, logTab === 'changes' && state.log.length ? `<button class="btn grey" id="logClear" style="font-size:9px">${t('logClear')}</button>` : '');
  const body = $('#dlgBody');
  body.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => openLog(b.dataset.tab)));
  body.querySelectorAll('.wdel').forEach(b => b.addEventListener('click', () => { if (confirm(t('deleteDay'))) { delete state.history[b.dataset.del]; save(); openLog('workouts'); } }));
  const add = $('#addDay');
  if (add) add.addEventListener('click', () => {
    body.innerHTML = tabs + renderAddDay(); $('#dlgFoot').innerHTML = '';
    const picked = new Set();
    body.querySelectorAll('.pk').forEach(b => b.addEventListener('click', () => { const id = b.dataset.id; picked.has(id) ? picked.delete(id) : picked.add(id); b.classList.toggle('on', picked.has(id)); }));
    body.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => openLog(b.dataset.tab)));
    $('#adCancel').addEventListener('click', () => openLog('workouts'));
    $('#adSave').addEventListener('click', () => {
      const d = $('#adDate').value; if (!d) return;
      const [Y, M, D] = d.split('-').map(Number), ts = new Date(Y, M - 1, D, 12).getTime();
      state.history[d] = state.history[d] || [];
      for (const e of state.exercises) if (picked.has(e.id)) historyAdd(state, ts, e);
      save(); openLog('workouts');
    });
  });
  const c = $('#logClear'); if (c) c.addEventListener('click', () => { if (confirm(t('logClearConfirm'))) { state.log = []; save(); openLog(); } });
}
/* save partly done exercises to the record, then reset the ticks */
function closeDay(list) {
  const ts = Date.now();
  for (const e of list) if (e.doneSets > 0 && !isDone(e)) {
    historyAdd(state, ts, { ...e, sets: e.doneSets, plan: e.sets });
    logAdd(e, 'partial', null, { reps: e.reps, sets: e.doneSets, kg: e.kg, plan: e.sets });
  }
  list.forEach(e => { e.doneSets = 0; delete e.failed; });
}
function finishWorkout() {
  if (!confirm(t('finishConfirm'))) return;
  closeDay(state.exercises);
  state.live = null; save(); renderList(); toast('✓ ' + t('savedToday')); syncSoon();
}
function newWorkout() {
  if (state.routines.length < 2) { if (!confirm(t('newWorkoutConfirm'))) return; closeDay(state.exercises); save(); renderList(); syncSoon(); return; }
  openRoutinePicker(true);
}
function openRoutinePicker(forNew) {
  const rows = state.routines.map(r => `<div class="rrow ${r.id === state.routine ? 'on' : ''}">
      <button class="rpick" data-id="${r.id}"><b>${esc(r.name)}</b><span>${r.exercises.length} ${t('exercisesN')}${r.id === state.routine ? ' · ' + t('current') : ''}</span></button>
      <button class="btn grey sq" data-edr="${r.id}" aria-label="edit">${icon('log')}</button>
      <button class="btn grey sq" data-ren="${r.id}" aria-label="rename">${icon('pen')}</button>
      ${state.routines.length > 1 ? `<button class="btn grey sq" data-delr="${r.id}">${icon('x')}</button>` : ''}</div>`).join('');
  openDlg(forNew ? t('newWorkoutPick') : t('routines'), `<div class="rlist">${rows}</div>`, `<button class="btn cyan" id="addRoutine">${icon('plus')} ${t('addRoutine')}</button>`);
  const body = $('#dlgBody');
  body.querySelectorAll('.rpick').forEach(b => b.addEventListener('click', () => {
    const r = state.routines.find(x => x.id === b.dataset.id); if (!r) return;
    if (forNew) { if (r.exercises.some(e => e.doneSets > 0) && !confirm(t('newWorkoutConfirm'))) return; closeDay(r.exercises); syncSoon(); }
    state.routine = r.id; save(); closeDlg(); setMode('list');
  }));
  body.querySelectorAll('[data-ren]').forEach(b => b.addEventListener('click', () => {
    const r = state.routines.find(x => x.id === b.dataset.ren); const n = prompt(t('routineName'), r.name);
    if (n && n.trim() && n.trim().toUpperCase() !== r.name) { r.prevName = r.name; r.name = n.trim().toUpperCase(); r.mt = Date.now(); save(); syncSoon(); openRoutinePicker(forNew); if (mode === 'edit') renderEdit(); else renderList(); }
  }));
  body.querySelectorAll('[data-edr]').forEach(b => b.addEventListener('click', () => { state.routine = b.dataset.edr; save(); closeDlg(); setMode('edit'); }));
  body.querySelectorAll('[data-delr]').forEach(b => b.addEventListener('click', () => {
    if (!confirm(t('deleteRoutine'))) return;
    state.routines = state.routines.filter(x => x.id !== b.dataset.delr); syncSoon();
    if (!state.routines.find(x => x.id === state.routine)) state.routine = state.routines[0].id;
    save(); openRoutinePicker(forNew); if (mode === 'edit') renderEdit(); else renderList();
  }));
  $('#addRoutine').addEventListener('click', () => {
    const n = prompt(t('routineName'), `ROUTINE ${String.fromCharCode(65 + state.routines.length)}`);
    if (!n || !n.trim()) return;
    const r = { id: uid(), name: n.trim().toUpperCase(), exercises: [] };
    state.routines.push(r); state.routine = r.id; save(); syncSoon(); closeDlg(); setMode('edit');
  });
}
$('#subtitle').addEventListener('click', () => { if (state.routines.length > 1) openRoutinePicker(false); });

function openExerciseLog(e) {
  const items = [];
  for (const [d, list] of Object.entries(state.history)) for (const x of list) if (sameEx(e, x)) items.push({ t: x.t, kind: x.fail ? 'fail' : x.plan ? 'partial' : 'clear', to: x });
  for (const l of state.log) if (sameEx(e, l) && l.kind !== 'clear' && l.kind !== 'partial' && l.kind !== 'fail') items.push(l);
  items.sort((a, b) => b.t - a.t);
  const row = l => {
    let body;
    if (l.kind === 'clear' || l.kind === 'partial' || l.kind === 'fail') body = doneBody(l);
    else if (l.kind === 'add') body = `<span class="lk">${t('added')}</span>`;
    else if (l.kind === 'del') body = `<span class="lk">${t('deleted')}</span>`;
    else { const up = l.to > l.from; body = `<span class="lk">${kindLabel(l.kind)}</span><span class="n">${l.from}</span> → <b class="n ${up ? 'up' : 'dn'}">${l.to}</b>`; }
    return `<div class="logrow"><span class="lc ${l.kind === 'clear' ? 'clear' : l.kind === 'partial' ? 'part' : l.kind === 'fail' ? 'fail' : ''}">${l.kind === 'clear' ? '✓' : l.kind === 'partial' ? '½' : l.kind === 'fail' ? '✕' : '✎'}</span><div>${body}<span class="ln">${dayLabel(dayOf(l.t))} · ${new Date(l.t).toTimeString().slice(0, 5)}</span></div></div>`;
  };
  openDlg(`${e.code ? e.code + ' · ' : ''}${e.name}`.toUpperCase(), items.length ? items.map(row).join('') : `<div class="empty">${t('noExLog')}</div>`);
}
$('#fName').addEventListener('click', () => { if (S.ex) openExerciseLog(S.ex); });

$('#btnLog').innerHTML = icon('log');
$('#btnLog').addEventListener('click', () => openLog('workouts'));

/* =========================== fight screen =========================== */
const S = { ex: null, open: false, phase: 'idle', endAt: 0, dur: 0, raf: 0, timeout: 0, interval: 0, lastShown: -1, wake: null, anim: 0, goT: 0 };
const fight = $('#fight');
function openSession(id, resume) {
  const e = state.exercises.find(x => x.id === id); if (!e || S.open || S.opening) return;
  clearTimeout(S.closeT); S.opening = true;
  wipe(() => {
    S.opening = false;
    S.ex = e; S.open = true; S.phase = isDone(e) ? 'cleared' : 'set';
    $('#fCode').textContent = e.code || t('exercise'); $('#fName').textContent = e.name;
    $('#stReps').textContent = e.reps; $('#stRepsL').textContent = t('reps'); $('#stKg').textContent = e.kg;
    $('#fNotes').textContent = e.notes || '';
    const dl = deltaFor(e), parts = Object.keys(dl).map(k => { const up = dl[k].to > dl[k].from; return `<span class="${up ? 'up' : 'dn'}">${up ? '▲' : '▼'} ${up ? t('justUpped') : t('lowered')} · ${kindLabel(k)} ${dl[k].from} → ${dl[k].to}</span>`; });
    $('#fDelta').innerHTML = parts.join('<br>'); $('#fDelta').classList.toggle('hidden', !parts.length);
    renderFeel();
    $('#sprite').innerHTML = GymSprites.svg(e.diagram, 0, 'f0') + GymSprites.svg(e.diagram, 1, 'f1') + GymSprites.svg(e.diagram, 0, 'rest', { sweat: true });
    $('#stamp').className = 'stamp'; $('#score').className = 'score'; $('#score').innerHTML = '';
    fight.classList.remove('resting', 'go');
    renderBar(); renderSub();
    fight.classList.remove('hidden'); fight.setAttribute('aria-hidden', 'false');
    window.scrollTo(0, 0);
    pushLayer('fight', closeSessionNow);
    if (RT) RT.requestPermission().catch(() => {});
    requestWake(); startAnim();
    if (resume && resume.endAt > Date.now()) startRest(resume.endAt); else nativeShowSet();
    nativePip(); saveLive();
  });
}
function closeSessionNow() {
  clearTimeout(S.closeT); S.open = false; S.phase = 'idle'; stopTimer(); stopAnim(); closeNotifications(); nativeDisarm(); nativePip(); state.live = null;
  fight.classList.add('hidden'); fight.classList.remove('resting', 'go'); fight.setAttribute('aria-hidden', 'true'); $('#btnDone').classList.remove('hidden');
  releaseWake(); save(); renderList();
}
function closeSession() { if (S.open) popLayer(); }
$('#btnClose').addEventListener('click', () => { closeSession(); });

/* sprite frame animation: alternate frames while working */
function startAnim() { stopAnim(); S.anim = setInterval(() => { if (S.phase === 'set') $('#sprite').classList.toggle('alt'); }, 420); }
function stopAnim() { clearInterval(S.anim); $('#sprite').classList.remove('alt'); }

function renderBar(flashIdx) {
  const e = S.ex;
  const resting = S.phase === 'rest';
  $('#bar').innerHTML = Array.from({ length: e.sets }, (_, k) =>
    `${resting && k === e.doneSets ? '<em class="restbar"></em>' : ''}<i class="${k < e.doneSets ? 'on' : ''} ${k === e.doneSets && !resting && S.phase !== 'done' ? 'cur' : ''} ${k === flashIdx ? 'flash' : ''}">${k + 1}</i>`).join('');
  const next = Math.min(e.sets, e.doneSets + 1);
  $('#btnDone').textContent = S.phase === 'rest' ? t('resting') : S.phase === 'go' ? t('go') : S.phase === 'cleared' ? t('again') : t('done');
  $('#btnDone').classList.toggle('grey', S.phase !== 'set');
  $('#btnDone').disabled = !(S.phase === 'set' || S.phase === 'cleared');
}
function renderSub() {
  const el = $('#subctl');
  if (S.phase !== 'done') $('#btnDone').classList.remove('hidden');
  if (S.phase === 'rest') {
    el.innerHTML = `<button class="btn grey" id="btnMinus">-15s</button><button class="btn grey" id="btnPlus">+15s</button><button class="btn red" id="btnSkip">${t('skip')}</button>`;
    $('#btnSkip').addEventListener('click', () => { if (S.phase === 'rest') { endRest(false); } });
    $('#btnPlus').addEventListener('click', () => { if (S.phase === 'rest') { S.endAt += 15000; S.dur += 15; tick(); nativeArm(); } });
    $('#btnMinus').addEventListener('click', () => { if (S.phase === 'rest') { S.endAt -= 15000; tick(); if (S.phase === 'rest') nativeArm(); } });
  } else el.innerHTML = '';
  if (S.phase === 'set' || S.phase === 'rest') {
    el.insertAdjacentHTML('beforeend', `<button class="btn failbtn" id="btnFail">${t('cantGo')}</button>`);
    $('#btnFail').addEventListener('click', askFail);
  }
}
/* "can't go on": ask the reps of the set where he stopped, then close the exercise as failed */
function askFail() {
  if (!S.open || !(S.phase === 'set' || S.phase === 'rest')) return;
  const e = S.ex, setN = Math.min(e.sets, e.doneSets + 1), phase0 = S.phase;
  $('#btnDone').classList.add('hidden');
  const el = $('#subctl');
  el.innerHTML = `<div class="feelask"><div class="lbl">${t('failAsk').replace('{n}', setN)}</div><div class="repgrid">${Array.from({ length: e.reps }, (_, r) => `<button class="btn grey" data-r="${r}">${r}</button>`).join('')}</div><button class="btn grey" id="failCancel" style="width:100%;margin-top:6px">${t('cancel')}</button></div>`;
  el.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => failExercise(+b.dataset.r)));
  $('#failCancel').addEventListener('click', () => { $('#btnDone').classList.remove('hidden'); if (S.phase === phase0) renderSub(); });
}
function failExercise(reps) {
  if (!S.open) return;
  const e = S.ex, ts = Date.now(), fail = { set: Math.min(e.sets, e.doneSets + 1), reps };
  stopTimer(); nativeDisarm(); closeNotifications(); fight.classList.remove('resting', 'go');
  const done = e.doneSets;
  historyAdd(state, ts, { ...e, sets: done, plan: e.sets, feel: 'hard', fail });
  logAdd(e, 'fail', null, { reps: e.reps, sets: done, kg: e.kg, plan: e.sets, fail });
  e.doneSets = e.sets; e.failed = { day: dayOf(ts), ...fail };
  S.phase = 'done'; state.live = null; save(); syncSoon(); nativePip();
  renderBar(); $('#subctl').innerHTML = '';
  sfx('hit'); buzz([60, 40, 60]); shake(); flash(false);
  stamp(t('failStamp'), 'red', 0);
  const sc = $('#score'); sc.innerHTML = `${t('volume')} <b>${volOf({ kg: e.kg, reps: e.reps, sets: done, fail })}</b> KG`; sc.classList.add('in');
  S.closeT = setTimeout(() => { if (S.ex !== e || !S.open) return; wipe(() => { closeSession(); toast('✕ ' + t('failSaved')); }); }, 1400);
}

/* the satisfying press */
function particles(n, colors) {
  const wrap = $('.controls');
  const W = wrap.clientWidth, H = wrap.clientHeight;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div'); p.className = 'px-particle';
    const sz = 6 + Math.floor(Math.random() * 3) * 4; p.style.width = p.style.height = sz + 'px';
    p.style.background = colors[i % colors.length];
    const x0 = (Math.random() - .5) * W * .8, y0 = 0;
    const a = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.1, d = 70 + Math.random() * 120;
    wrap.appendChild(p);
    p.animate([{ transform: `translate(${x0}px,${y0}px)`, opacity: 1 }, { transform: `translate(${x0 + Math.cos(a) * d}px,${y0 + Math.sin(a) * d + 40}px)`, opacity: 0 }],
      { duration: 500 + Math.random() * 300, easing: 'steps(7,end)', fill: 'forwards' }).onfinish = () => p.remove();
  }
}
function stamp(text, cls = '', hold = 700) {
  const s = $('#stamp'); s.textContent = text; s.className = 'stamp ' + cls; void s.offsetWidth; s.classList.add('in');
  clearTimeout(S.stampT);
  if (hold > 0) S.stampT = setTimeout(() => { s.classList.remove('in'); s.classList.add('out'); }, hold);
}
$('#btnDone').addEventListener('click', pressDone);
function pressDone() {
  if (!S.open) return;
  if (S.phase === 'cleared') { S.ex.doneSets = 0; delete S.ex.failed; S.phase = 'set'; save(); renderBar(); renderSub(); nativeShowSet(); nativePip(); saveLive(); renderPip(); return; }
  if (S.phase !== 'set') return;
  const e = S.ex;
  Sfx.prime(['alarm', 'go', 'tick3']);
  if (!NATIVE && state.settings.notify && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
  e.doneSets = Math.min(e.sets, e.doneSets + 1); save();
  const last = isDone(e);
  sfx(last ? 'finish' : 'hit'); buzz(last ? [30, 40, 30, 40, 90] : [20, 30, 40]);
  shake(); flash(true); particles(last ? 26 : 14, ['#ffd23f', '#f4f1ff', '#ff3b5c', '#3ef2ff']);
  if (last) return finishExercise();
  stamp(e.doneSets === e.sets - 1 ? t('last') : t('hit'), '', 520);
  startRest();
  renderBar(e.doneSets - 1);
}

function startRest(endAtOverride) {
  S.phase = 'rest'; S.dur = restOf(S.ex); S.endAt = endAtOverride || (Date.now() + S.dur * 1000); S.lastShown = -1;
  if (endAtOverride) fight.classList.add('resting');
  $('#tLbl').textContent = t('rest'); $('#tNum').classList.remove('low');
  renderSub(); tick();
  clearTimeout(S.restT); S.restT = setTimeout(() => { if (S.phase === 'rest') fight.classList.add('resting'); }, 550);
  nativeArm(); nativePip(); saveLive();
  S.interval = setInterval(tick, 250);
  S.timeout = setTimeout(tick, S.dur * 1000 + 20);
}
function tick() {
  if (S.phase !== 'rest') return;
  const rem = S.endAt - Date.now(), secs = Math.max(0, Math.ceil(rem / 1000));
  if (secs !== S.lastShown) {
    S.lastShown = secs; const num = $('#tNum'); num.textContent = secs;
    num.classList.remove('punch'); void num.offsetWidth; num.classList.add('punch');
    num.classList.toggle('low', secs <= 3);
    if (secs <= 3 && secs > 0) { sfx('tick3'); buzz(15); }
    if (secs > 0) notifyCountdown(secs);
    renderPip();
  }
  if (rem <= 0) endRest(true);
  else if (!document.hidden) { cancelAnimationFrame(S.raf); S.raf = requestAnimationFrame(tick); }
}
function stopTimer() { clearInterval(S.interval); clearTimeout(S.timeout); cancelAnimationFrame(S.raf); clearTimeout(S.goT); clearTimeout(S.restT); }
function endRest(alarm) {
  stopTimer();
  fight.classList.remove('resting');
  if (!alarm) { S.phase = 'set'; renderBar(); renderSub(); closeNotifications(); nativeShowSet(); nativePip(); saveLive(); renderPip(); return; }
  /* READY? ... (delay) ... GO!! with a crunch */
  S.phase = 'go'; fight.classList.add('go'); renderBar(); renderSub(); nativePip(); renderPip();
  if (!NATIVE) { sfx('alarm'); buzz([120, 80, 120, 80, 200]); } else if (Date.now() - S.endAt > 4000) RT.dismiss().catch(() => {});
  flash(false);
  stamp(t('ready'), 'blink', 0);
  notifyAlarm();
  S.goT = setTimeout(() => {
    if (!NATIVE) { sfx('go'); buzz([60, 30, 140]); } shake(); flash(true);
    stamp(t('go'), 'cyan', 900);
    S.goT = setTimeout(() => { S.phase = 'set'; fight.classList.remove('go'); renderBar(); renderSub(); nativeShowSet(); nativePip(); saveLive(); renderPip(); }, 700);
  }, 900);
}

/* scroll-wheel picker for reps / kg on the exercise screen */
function openWheel(kind) {
  const e = S.ex; if (!e || !S.open) return;
  const vals = kind === 'reps' ? Array.from({ length: 60 }, (_, i) => i + 1) : Array.from({ length: 161 }, (_, i) => Math.round(i * 2.5 * 100) / 100);
  const cur = e[kind], H = 56;
  if (!vals.includes(cur)) { vals.push(cur); vals.sort((a, b) => a - b); }
  const idx = vals.indexOf(cur);
  openDlg(kind === 'reps' ? t('pickReps') : t('pickKg'), `<div class="wheelwrap"><div class="wheelhi"></div><div class="wheel" id="wheel">${vals.map(v => `<div class="wi">${v}</div>`).join('')}</div></div>`,
    `<button class="btn grey" id="whCancel">${t('cancel')}</button><button class="btn" id="whSave">${t('save')}</button>`);
  const w = $('#wheel'), items = w.querySelectorAll('.wi');
  const hilite = () => { const i = Math.round(w.scrollTop / H); items.forEach((it, k) => it.classList.toggle('on', k === i)); return i; };
  w.scrollTop = idx * H; hilite();
  let st; w.addEventListener('scroll', () => { hilite(); clearTimeout(st); st = setTimeout(() => { if (state.settings.vibrate && navigator.vibrate) try { navigator.vibrate(5); } catch (x) {} }, 80); }, { passive: true });
  items.forEach((it, k) => it.addEventListener('click', () => w.scrollTo({ top: k * H, behavior: 'smooth' })));
  $('#whCancel').addEventListener('click', closeDlg);
  $('#whSave').addEventListener('click', () => {
    const to = vals[Math.round(w.scrollTop / H)], from = e[kind];
    if (to !== from) { logAdd(e, kind, from, to); e[kind] = to; e.mt = Date.now(); save(); syncSoon(); }
    closeDlg(); refreshStats();
  });
}
function refreshStats() {
  const e = S.ex; if (!e) return;
  $('#stReps').textContent = e.reps; $('#stKg').textContent = e.kg;
  const dl = deltaFor(e), parts = Object.keys(dl).map(k => { const u = dl[k].to > dl[k].from; return `<span class="${u ? 'up' : 'dn'}">${u ? '▲' : '▼'} ${u ? t('justUpped') : t('lowered')} · ${kindLabel(k)} ${dl[k].from} → ${dl[k].to}</span>`; });
  $('#fDelta').innerHTML = parts.join('<br>'); $('#fDelta').classList.toggle('hidden', !parts.length);
  renderFeel(); nativeShowSet(); renderPip();
}
$('#stRepsBox').addEventListener('click', () => openWheel('reps'));
$('#stKgBox').addEventListener('click', () => openWheel('kg'));
function renderFeel() {
  const e = S.ex, el = $('#fFeel'); if (!e) return;
  const lf = lastFeel(e), ez = feelStreak(e, 'easy'), hd = feelStreak(e, 'hard'), last = feelHistory(e)[0];
  let h = last && last.fail ? `<span class="tag hard">${t('lastFail').replace('{s}', last.fail.set).replace('{r}', last.fail.reps)}</span>` : lf ? `<span class="tag ${lf}">${t('lastTime')}: ${t(lf)}</span>` : '';
  if (ez >= 3) { const to = Math.round((e.kg + upStep(e)) * 100) / 100; h += `<div class="nudge up">▲ ${t('easyStreak').replace('{n}', ez)} · ${t('tryUp')} <button class="btn feel-easy" id="fUp">${to} KG</button></div>`; }
  else if (hd >= 3) h += `<div class="nudge dn">▼ ${t('hardStreak').replace('{n}', hd)}</div>`;
  el.innerHTML = h; el.classList.toggle('hidden', !h);
  const up = $('#fUp');
  if (up) up.addEventListener('click', () => {
    const from = e.kg, to = Math.round((e.kg + upStep(e)) * 100) / 100;
    logAdd(e, 'kg', from, to); e.kg = to; e.mt = Date.now(); save(); syncSoon(); $('#stKg').textContent = e.kg;
    toast('▲ ' + t('kgUpped').replace('{a}', from).replace('{b}', to));
    refreshStats();
  });
}
function finishExercise() {
  S.phase = 'done'; fight.classList.add('go'); renderBar(); nativePip(); state.live = null;
  const all = state.exercises.every(isDone), e = S.ex; delete e.failed;
  logAdd(e, 'clear', null, { reps: e.reps, sets: e.sets, kg: e.kg }); historyAdd(state, Date.now(), e); save(); syncSoon();
  stamp(all ? t('allClear') : t('stageClear'), all ? 'cyan' : '', 0);
  const vol = e.kg * e.reps * e.sets, sc = $('#score'); sc.innerHTML = `${t('volume')} <b>0</b> KG`; sc.classList.add('in');
  const t0 = performance.now(), D = 900;
  const roll = now => { const x = Math.min(1, (now - t0) / D); sc.querySelector('b').textContent = Math.round(vol * x); if (x < 1) requestAnimationFrame(roll); };
  requestAnimationFrame(roll);
  const finish = () => { if (S.ex !== e || !S.open) return; wipe(() => { closeSession(); if (all) setTimeout(() => toast('💪 ' + t('allClear')), 300); }); };
  // rating: EASY / NORMAL / HARD, then close
  $('#btnDone').classList.add('hidden');
  const el = $('#subctl');
  el.innerHTML = `<div class="feelask"><div class="lbl">${t('howWasIt')}</div><div class="feelbtns">
    <button class="btn feel-easy" data-feel="easy">${t('easy')}</button><button class="btn grey" data-feel="normal">${t('normal')}</button><button class="btn red" data-feel="hard">${t('hard')}</button></div></div>`;
  el.querySelectorAll('[data-feel]').forEach(b => b.addEventListener('click', () => {
    setFeel(e, b.dataset.feel); el.querySelectorAll('[data-feel]').forEach(x => x.disabled = true); b.classList.add('pressed');
    clearTimeout(S.closeT); S.closeT = setTimeout(finish, all ? 900 : 400);
  }));
}

let settingsRefresh = null;
document.addEventListener('visibilitychange', () => { if (!document.hidden && settingsRefresh && $('#sNotifTest')) settingsRefresh(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (S.phase === 'rest') tick(); if (S.open) requestWake(); } });

/* square screens (iKKO MindOne): hide the status bar while an exercise is open, the arena needs the height.
   A swipe from the top still shows it for a moment. Tall phones keep their status bar. */
const SQUARE = window.matchMedia('(min-aspect-ratio:3/4) and (max-aspect-ratio:5/4) and (max-height:820px)');
function setNoBar(on) {
  if (!RT) return;
  if (on && !SQUARE.matches) on = false;
  if (!on && !document.body.classList.contains('nobar')) return;
  RT.fullscreen({ on }).then(() => document.body.classList.toggle('nobar', on)).catch(() => {});
}
async function requestWake() {
  setNoBar(true);
  if (RT) { RT.keepAwake({ on: !!state.settings.wake }).catch(() => {}); return; }
  if (!state.settings.wake || !('wakeLock' in navigator) || S.wake) return;
  try { S.wake = await navigator.wakeLock.request('screen'); S.wake.addEventListener('release', () => { S.wake = null; }); } catch (e) { S.wake = null; }
}
function releaseWake() { setNoBar(false); if (RT) { RT.keepAwake({ on: false }).catch(() => {}); return; } if (S.wake) { S.wake.release().catch(() => {}); S.wake = null; } }
const canNotify = () => !NATIVE && state.settings.notify && 'Notification' in window && Notification.permission === 'granted' && navigator.serviceWorker;
const NTAG = 'gymbro-rest';
const fmtSecs = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
async function notifyCountdown(secs) {
  if (!canNotify() || S.phase !== 'rest') return;
  try { const r = await navigator.serviceWorker.ready;
    r.showNotification(`${t('rest')} ${fmtSecs(secs)}`, { body: `${S.ex.name} · ${t('set')} ${Math.min(S.ex.sets, S.ex.doneSets + 1)}/${S.ex.sets}`,
      tag: NTAG, silent: true, renotify: false, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png' }); } catch (e) {}
}
async function notifyAlarm() {
  if (!canNotify()) return;
  try { const r = await navigator.serviceWorker.ready;
    const hidden = document.hidden;
    r.showNotification(t('notifTitle'), { body: `${S.ex.name} · ${t('notifBody')}`, tag: NTAG, renotify: hidden, silent: !hidden,
      vibrate: hidden ? [200, 100, 200, 100, 400] : undefined, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png' });
    if (!hidden) setTimeout(closeNotifications, 2500); } catch (e) {}
}
async function closeNotifications() {
  if (NATIVE || !navigator.serviceWorker) return;
  try { const r = await navigator.serviceWorker.ready; (await r.getNotifications({ tag: NTAG })).forEach(n => n.close()); } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.phase !== 'rest') closeNotifications(); });

/* wall clock in the arena */
function clockTick() { const d = new Date(), hh = String(d.getHours()).padStart(2, '0'), mm = String(d.getMinutes()).padStart(2, '0'); $('#clock').innerHTML = `${hh}<i>:</i>${mm}`; }
clockTick(); setInterval(clockTick, 5000);

/* =========================== boot =========================== */
document.documentElement.lang = state.settings.lang;
document.body.classList.toggle('crt', !!state.settings.crt);
guessGeneric();
setMode('list');
if (SYNC) { setTimeout(() => syncNow(false), 2500); document.addEventListener('visibilitychange', () => { if (!document.hidden && (!state.settings.lastSync || Date.now() - state.settings.lastSync > 30 * 60e3)) syncSoon(); }); }
if (UP) { setTimeout(() => checkUpdate(false), 2500); document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(false); }); }
if ('serviceWorker' in navigator && !NATIVE) {
  let hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController && !S.open) location.reload(); hadController = true; });
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {}));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) navigator.serviceWorker.getRegistration().then(r => r && r.update()); });
}
