import { html } from '../vendor/htm-preact.js';
import { DCLogic } from '../runtime.js';
function makeTheme(v, round, accent) {
  const ALL = {
    A: { bg:'#0D0D0F', s1:'#19191C', s2:'#222226', line:'#26262B', idle:'#33333A', text:'#F4F4F5', muted:'#A1A1AA', acc:'#C5F36B', onAcc:'#0D0D0F', coach:'#FF8A4C', onCoach:'#0D0D0F', font:'Manrope, system-ui, sans-serif', num:'Manrope, system-ui, sans-serif', numW:800, w:700, r:20, rs:14, rb:18 },
    B: { bg:'#111111', s1:'#171717', s2:'#1E1E1E', line:'#2A2A2A', idle:'#3A3A3A', text:'#F2F2F2', muted:'#9A9A9A', acc:'#FF6B2C', onAcc:'#111111', coach:'#8EA8FF', onCoach:'#111111', font:"'Inter Tight', system-ui, sans-serif", num:"'JetBrains Mono', monospace", numW:500, w:600, r:0, rs:8, rb:8 },
    M: { bg:'#0F0F0F', s1:'#161616', s2:'#1D1D1D', line:'#2A2A2A', idle:'#3A3A3A', text:'#F2F2F2', muted:'#9A9A9A', acc:'#FF6B2C', onAcc:'#0F0F0F', coach:'#8EA8FF', onCoach:'#0F0F0F', font:"'Inter Tight', system-ui, sans-serif", num:"'JetBrains Mono', monospace", numW:500, w:600, r:0, rs:2, rb:2 },
    C: { bg:'#000000', s1:'#000000', s2:'#0B0B0B', line:'#E6E6E6', idle:'#5A5A5A', text:'#FFFFFF', muted:'#B3B3B3', acc:'#5B7CFF', onAcc:'#000000', coach:'#FFFFFF', onCoach:'#000000', font:'Archivo, system-ui, sans-serif', num:'Archivo, system-ui, sans-serif', numW:800, w:500, r:0, rs:0, rb:0 }
  };
  const key = ALL[v] ? v : 'A';
  const p = Object.assign({}, ALL[key]);
  if (key === 'M' && accent === 'Kobalt') { p.acc = '#5B7CFF'; p.onAcc = '#0F0F0F'; p.coach = '#FF8A4C'; }
  const ACC5 = { Orange: '#FF6B2C', Kobalt: '#5B7CFF', Lime: '#C5F36B', Mint: '#3EE0B0', Gelb: '#FFD23F', Violett: '#A98BFF' };
  if (key === 'M' && (round === 'R5' || round === 'R6' || round === 'R7')) { p.acc = ACC5[accent] || (round === 'R5' ? ACC5.Mint : ACC5.Lime); p.onAcc = '#0F0F0F'; p.coach = '#F2F2F2'; p.onCoach = '#0F0F0F'; }
  const A = key === 'A', C = key === 'C', M = key === 'M', up = !A;
  const tag = (bg, fg) => 'display: inline-flex; align-items: center; background: ' + bg + '; color: ' + fg + '; ' + (A ? 'font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 999px' : C ? 'font-size: 12px; font-weight: 600; padding: 3px 6px; text-transform: uppercase' : 'font-size: 10px; font-weight: 700; letter-spacing: 0.08em; padding: 2px 6px; border-radius: ' + (key === 'M' ? 1 : 4) + 'px; text-transform: uppercase');
  const t = {
    key, p, A, C, M, up, icons: A, sq: C || M,
    root: 'width: 100%; height: 100%; background: ' + p.bg + '; color: ' + p.text + '; font-family: ' + p.font + '; display: flex; flex-direction: column; overflow: hidden; position: relative',
    scroll: 'flex: 1; overflow-y: auto; scrollbar-width: none; display: flex; flex-direction: column; padding-bottom: 170px',
    header: 'padding: calc(env(safe-area-inset-top, 20px) + 22px) 20px 18px' + (C ? '; border-bottom: 1px solid ' + p.line : ''),
    topbar: 'display: grid; grid-template-columns: 60px 1fr 60px; align-items: center; padding-top: calc(env(safe-area-inset-top, 20px) + 8px); min-height: calc(env(safe-area-inset-top, 20px) + 64px); box-sizing: border-box' + (A ? '' : '; border-bottom: 1px solid ' + p.line),
    label: A ? 'font-size: 13px; font-weight: 600; color: ' + p.muted : C ? 'font-size: 12px; font-weight: 500; letter-spacing: 0.04em; text-transform: uppercase; color: ' + p.muted : 'font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: ' + p.muted,
    h1: A ? 'margin: 0; font-size: 30px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.1' : M ? 'margin: 0; font-size: 34px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.0; text-transform: uppercase' : C ? 'margin: 0; font-size: 26px; font-weight: 800; letter-spacing: 0.01em; line-height: 1.1; text-transform: uppercase' : 'margin: 0; font-size: 40px; font-weight: 600; letter-spacing: -0.03em; line-height: 1.02',
    h2: A ? 'margin: 0; font-size: 18px; font-weight: 800' : C ? 'margin: 0; font-size: 16px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.02em' : 'margin: 0; font-size: 18px; font-weight: 600',
    meta: 'font-size: 14px; color: ' + p.muted,
    body: 'margin: 0; font-size: 15px; line-height: 1.5; color: ' + (A ? '#D4D4D8' : p.text),
    block: A ? 'margin: 0 16px 12px; background: ' + p.s1 + '; border-radius: 20px; padding: 16px; display: flex; flex-direction: column; gap: 10px' : 'border-bottom: 1px solid ' + p.line + '; padding: 16px 20px; display: flex; flex-direction: column; gap: 10px' + (C ? '' : '; background: ' + p.s1),
    plain: A ? 'margin: 0 16px 12px; display: flex; flex-direction: column; gap: 10px' : 'border-bottom: 1px solid ' + p.line + '; padding: 16px 20px; display: flex; flex-direction: column; gap: 10px',
    coachTag: tag(p.coach, p.onCoach),
    cbWrap: 'padding: 12px 20px 12px 26px; border-bottom: 1px solid ' + p.line + '; display: flex; flex-direction: column; gap: 10px',
    cbBubble: 'position: relative; display: flex; flex-direction: column; gap: 4px; padding: 10px 14px 10px; background: ' + (p.s2 || p.s1) + '; box-shadow: inset 0 0 0 1px ' + (p.idle || p.line),
    cbTail: 'position: absolute; left: -7px; top: 16px; width: 12px; height: 12px; background: ' + (p.s2 || p.s1) + '; border-left: 1px solid ' + (p.idle || p.line) + '; border-bottom: 1px solid ' + (p.idle || p.line) + '; transform: rotate(45deg)',
    cbHead: 'position: relative; display: flex; justify-content: space-between; align-items: center; min-height: 20px',
    cbBy: 'position: relative; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ' + p.acc,
    cbText: 'position: relative; margin: 0; font-size: 15px; line-height: 1.45; color: ' + p.text,
    // coach icon (person with small speech bubble, same as the hint symbol) beside the COACH label
    coachD: 'M8.5 8a3 3 0 1 0 0.01 0M2.5 20c.7-3.4 3-5.5 6-5.5s5.3 2.1 6 5.5M15 3.5h6.5v5H18l-2 2v-2h-1z',
    cbByRow: 'position: relative; display: inline-flex; align-items: center; gap: 8px; color: ' + p.acc,
    cbChatBtn: 'position: relative; align-self: flex-end; display: inline-flex; align-items: center; gap: 4px; height: 44px; margin: -12px -10px -12px 0; padding: 0 8px; border: 0; background: transparent; cursor: pointer; font-family: inherit; font-size: 13px; font-weight: 600; color: ' + p.muted,
    newTag: A ? tag(p.coach, p.onCoach) : tag(p.text, p.bg),
    nowTag: tag(p.acc, p.onAcc),
    mutedTag: tag(A ? p.s2 : 'transparent', p.muted) + (A ? '' : '; box-shadow: inset 0 0 0 1px ' + p.idle),
    link: 'font-size: ' + (up ? '12px' : '14px') + '; font-weight: 700; color: ' + (A ? p.coach : p.text) + '; background: none; border: 0; padding: 10px 0; cursor: pointer; font-family: inherit; text-decoration: ' + (A ? 'none' : 'underline') + '; text-underline-offset: 3px; letter-spacing: ' + (up ? '0.08em' : '0') + '; text-transform: ' + (up ? 'uppercase' : 'none'),
    btn: 'display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; box-sizing: border-box; height: ' + (C ? '60px' : '56px') + '; padding: 0 20px; border: 0; border-radius: ' + p.rb + 'px; background: ' + p.acc + '; color: ' + p.onAcc + '; font-family: inherit; font-size: ' + (up ? '14px' : '16px') + '; font-weight: ' + (A ? 800 : 600) + '; letter-spacing: ' + ((key === 'B' || M) ? '0.08em' : '0') + '; text-transform: ' + (up ? 'uppercase' : 'none') + '; text-decoration: none; cursor: pointer',
    ghost: 'height: 44px; padding: 0 14px; border-radius: ' + (A ? 14 : p.rs) + 'px; border: ' + (A ? '0' : '1px solid ' + (C ? p.line : p.idle)) + '; background: ' + (A ? p.s1 : 'transparent') + '; color: ' + p.text + '; font-family: inherit; font-size: 13px; font-weight: ' + (A ? 700 : 600) + '; letter-spacing: ' + (up ? '0.06em' : '0') + '; text-transform: ' + (up ? 'uppercase' : 'none') + '; cursor: pointer; white-space: nowrap',
    iconBtn: 'width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: ' + (A ? 14 : 0) + 'px; background: ' + (A ? p.s1 : 'transparent') + '; color: ' + p.text + '; text-decoration: none; border: 0; cursor: pointer',
    thumb: 'width: 56px; height: 56px; border-radius: ' + p.rs + 'px; background: ' + p.s2 + '; display: flex; align-items: center; justify-content: center; flex-shrink: 0' + (C ? '; box-shadow: inset 0 0 0 1px ' + p.idle : ''),
    num: 'font-family: ' + p.num + '; font-weight: ' + p.numW,
    stat: A ? 'background: ' + p.s1 + '; border-radius: 16px; padding: 12px; display: flex; flex-direction: column; gap: 4px' : 'padding: 12px 16px; display: flex; flex-direction: column; gap: 4px',
    nav: 'height: 80px; flex-shrink: 0; background: ' + p.bg + '; border-top: 1px solid ' + p.line + '; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding-bottom: 20px; box-sizing: border-box',
    ctaWrap: C ? 'position: absolute; left: 0; right: 0; bottom: 80px; border-top: 1px solid ' + p.line : 'position: absolute; left: 16px; right: 16px; bottom: 92px',
    footer: 'position: absolute; left: 0; right: 0; bottom: 0; background: ' + p.bg + '; border-top: 1px solid ' + p.line + '; padding: ' + (C ? '0 0 26px' : '12px 16px calc(env(safe-area-inset-bottom, 12px) + 6px)'),
    chip: (on) => 'height: 48px; min-width: 0; padding: 0 4px; border-radius: ' + (A ? 14 : p.rs) + 'px; border: 1px solid ' + (on ? p.acc : (A ? p.s2 : p.idle)) + '; background: ' + (on ? p.acc : (A ? p.s2 : 'transparent')) + '; color: ' + (on ? p.onAcc : p.text) + '; font-family: ' + p.num + '; font-size: 16px; font-weight: ' + (on ? Math.max(p.numW, 600) : 500) + '; cursor: pointer',
    opt: (on) => 'height: 46px; padding: 0 6px; border-radius: ' + (A ? 12 : p.rs) + 'px; border: 1px solid ' + (on ? p.acc : (A ? p.s2 : p.idle)) + '; background: ' + (on ? p.acc : (A ? p.s2 : 'transparent')) + '; color: ' + (on ? p.onAcc : p.text) + '; font-family: inherit; font-size: 13px; font-weight: ' + (A ? 700 : 600) + '; letter-spacing: ' + (up ? '0.04em' : '0') + '; text-transform: ' + (up ? 'uppercase' : 'none') + '; cursor: pointer'
  };
  t.prefix = round === 'R7' ? 'R7_' : round === 'R6' ? 'R6_' : round === 'R5' ? 'R5_' : round === 'R4' ? 'R4' + (accent === 'Kobalt' ? 'K' : '') + '_' : (round || 'R2') + (key === 'A' ? '' : key) + '_';
  t.navItems = (active) => [
    { label: 'Übersicht', id: 'o', href: t.prefix + 'Overview.dc.html', d: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
    { label: 'Heute', id: 'h', href: t.prefix + 'Plan.dc.html', d: 'M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12' },
    { label: 'Verlauf', id: 'v', href: round === 'R5' ? 'R5_History.dc.html' : '#', d: 'M4 19V9M10 19V5M16 19v-7M22 19H2' },
    { label: 'Profil', id: 'p', href: round === 'R5' ? 'R5_Profile.dc.html' : t.prefix + 'Overview.dc.html', d: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6' }
  ].map((n) => Object.assign(n, {
    style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; text-decoration: none; font-size: ' + (A ? '11px' : C ? '13px' : '10px') + '; font-weight: ' + (n.id === active ? 700 : 500) + '; letter-spacing: ' + ((key === 'B' || M) ? '0.1em' : '0') + '; text-transform: ' + (up ? 'uppercase' : 'none') + '; color: ' + (n.id === active ? (A ? p.acc : p.text) : '#8C8C8C'),
    dot: 'width: 5px; height: 5px; border-radius: ' + (C ? 0 : 3) + 'px; background: ' + (n.id === active && !A ? p.acc : 'transparent')
  }));
  t.nav6 = (active, hidden) => ({
    style: 'position: absolute; left: 0; right: 0; bottom: 0; z-index: 5; height: calc(62px + env(safe-area-inset-bottom, 0px)); background: ' + p.bg + '; border-top: 1px solid ' + p.line + '; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding-bottom: env(safe-area-inset-bottom, 0px); box-sizing: border-box; transition: transform 0.25s ease; transform: translateY(' + (hidden ? '100%' : '0') + ')',
    items: [
      { label: 'Übersicht', id: 'o', href: 'R6_Overview.dc.html', d: 'M3 10.5L12 3l9 7.5M5.5 8.5V21h13V8.5M10 21v-6h4v6' },
      { label: 'Coach', id: 'c', href: 'R6_Coach.dc.html', d: 'M4 4h16v12H9l-5 4zM8 9h8M8 12h5' },
      { label: 'Profil', id: 'p', href: 'R6_Profile.dc.html', d: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6' }
    ].map((n) => Object.assign(n, {
      style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; color: ' + (n.id === active ? p.acc : '#8C8C8C'),
      labelStyle: 'font-size: 10px; font-weight: ' + (n.id === active ? 700 : 500) + '; letter-spacing: 0.08em; text-transform: uppercase; color: ' + (n.id === active ? p.text : '#8C8C8C')
    }))
  });
  t.nav7 = (active, hidden, run, start) => ({
    wrap: 'position: absolute; left: 0; right: 0; bottom: 0; z-index: 5; display: flex; flex-direction: column; transition: transform 0.25s ease; transform: translateY(' + (hidden ? '100%' : '0') + ')',
    style: 'height: calc(62px + env(safe-area-inset-bottom, 0px)); background: ' + p.bg + '; border-top: 1px solid ' + p.line + '; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding-bottom: env(safe-area-inset-bottom, 0px); box-sizing: border-box; transition: none',
    // today's training not started yet: a start bar in the thumb zone, where the running bar appears later
    start: {
      on: !run && !!start, title: start ? start.title : '', meta: start ? start.meta : '',
      style: 'display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: center; height: 60px; padding: 0 16px 0 20px; background: ' + p.acc + '; color: ' + p.onAcc + '; text-decoration: none',
      labelStyle: 'font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.7',
      titleStyle: 'font-size: 16px; font-weight: 800; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis',
      goStyle: 'display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase'
    },
    run: {
      on: !!run, meta: run ? run.meta : '', title: run && run.title ? run.title : 'Training läuft',
      style: 'display: grid; grid-template-columns: 8px minmax(0, 1fr) auto 20px; gap: 10px; align-items: center; height: 48px; padding: 0 16px 0 20px; background: ' + p.acc + '; color: ' + p.onAcc + '; text-decoration: none',
      dot: 'width: 8px; height: 8px; background: ' + p.onAcc,
      titleStyle: 'font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase',
      metaStyle: 'font-family: ' + p.num + '; font-size: ' + (run && run.pause ? '15px; font-weight: 600' : '13px')
    },
    items: [
      { label: 'Übersicht', id: 'o', href: 'R7_Overview.dc.html', d: 'M3 10.5L12 3l9 7.5M5.5 8.5V21h13V8.5M10 21v-6h4v6' },
      { label: 'Aktivität', id: 'a', href: 'R7_Activity.dc.html', d: 'M3 12h4l3-7 4 14 3-7h4' },
      { label: 'Ernährung', id: 'e', href: 'R7_Nutrition.dc.html', d: 'M7 3v18M4.5 3v5a2.5 2.5 0 0 0 5 0V3M17 21V3c-2.2 1.6-3.5 4.5-3.5 8.5H17' },
      { label: 'Frei', id: 'x', href: '#', d: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5' }
    ].map((n) => Object.assign(n, {
      style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; color: ' + (n.id === active ? p.acc : n.id === 'x' ? '#4A4A4A' : '#8C8C8C'),
      labelStyle: 'font-size: 10px; font-weight: ' + (n.id === active ? 700 : 500) + '; letter-spacing: 0.08em; text-transform: uppercase; color: ' + (n.id === active ? p.text : n.id === 'x' ? '#4A4A4A' : '#8C8C8C')
    }))
  });
  if (M && round === 'R7') {
    t.h1 = t.h1.replace('font-size: 34px', 'font-size: 30px');
    // size rules R7 (10.12.): primary 56, choices 48, secondary and icon buttons 44
    const opt0 = t.opt, nav70 = t.nav7;
    t.opt = (on) => opt0(on).replace('height: 46px', 'height: 48px');
    t.nav7 = (a, h, r, st) => { const n = nav70(a, h, r, st); n.start.style = n.start.style.replace('height: 60px', 'height: 56px'); return n; };
  }
  return t;
}
// Tweak "titel": Groß (as designed), Titel normal (headings from 16px up in normal case), Alles normal (no capitals anywhere)
function caseFix(v, mode) {
  // decided 10.12.: normal-case titles, small labels stay in capitals
  mode = mode || 'Titel normal';
  const all = mode === 'Alles normal';
  const fix = (s) => {
    if (mode === 'Groß' || s.indexOf('text-transform: uppercase') < 0) return s;
    const m = s.match(/font-size: (\d+(?:\.\d+)?)px/);
    const fs = m ? parseFloat(m[1]) : 0;
    const title = fs >= 16;
    if (!title && !all) return s;
    let r = s.replace(/text-transform: uppercase/g, 'text-transform: none');
    if (title) r = r.replace(/letter-spacing: [^;]+/g, 'letter-spacing: -0.015em');
    else {
      r = r.replace(/letter-spacing: [^;]+/g, 'letter-spacing: 0.01em');
      if (fs && fs <= 11) r = r.replace(/font-size: \d+(?:\.\d+)?px/, 'font-size: 12px');
    }
    return r;
  };
  // type scale R7 (10.12.): 11 caps labels · 13 meta · 15 body · 17 row titles · 20 · 24 sub-titles and stats · 30 page titles · 40 big numbers
  const snap = (s) => s.indexOf('font-size') < 0 ? s : s.replace(/font-size: (\d+(?:\.\d+)?)px/g, (m, n) => {
    n = parseFloat(n);
    const muted = /#9A9A9A|#8C8C8C|#6E6E6E/i.test(s);
    const r = n <= 11 ? 11 : n <= 13 ? 13 : n < 15 ? (muted ? 13 : 15) : n < 16 ? 15 : n <= 18 ? 17 : n <= 22 ? 20 : n <= 28 ? 24 : n <= 34 ? 30 : n <= 44 ? 40 : n;
    return 'font-size: ' + r + 'px';
  });
  const walk = (x, d) => {
    if (typeof x === 'string') return snap(fix(x));
    if (d > 6 || !x || typeof x !== 'object') return x;
    if (Array.isArray(x)) return x.map((y) => walk(y, d + 1));
    if (Object.getPrototypeOf(x) !== Object.prototype) return x;
    const o = {};
    for (const k in x) o[k] = walk(x[k], d + 1);
    return o;
  };
  return walk(v, 0);
}

// -1 .. +6 days around today (Mi 9.12.)
const WEEK = [
  { day: 'Di', date: '8', long: 'Gestern', title: 'Beine', note: '54 min · 2 Rekorde', st: 'done' },
  { day: 'Mi', date: '9', long: 'Heute', title: 'Oberkörper · Bauch', note: 'ca. 60 min · neu: Bauchmaschine', st: 'today' },
  { day: 'Do', date: '10', long: 'Donnerstag, 10.', title: 'Pause', st: 'rest' },
  { day: 'Fr', date: '11', long: 'Freitag, 11.', title: 'Ganzkörper', note: 'ca. 55 min', st: 'plan' },
  { day: 'Sa', date: '12', long: 'Samstag, 12.', title: 'Pause', st: 'rest' },
  { day: 'So', date: '13', long: 'Sonntag, 13.', title: 'Beine · Rumpf', note: 'ca. 50 min', st: 'plan' },
  { day: 'Mo', date: '14', long: 'Montag, 14.', title: 'Pause', st: 'rest' },
  { day: 'Di', date: '15', long: 'Dienstag, 15.', title: 'Oberkörper · Zug', note: 'ca. 60 min', st: 'plan' }
];
// the same week on a rest day, and after a missed training that moved to today
const WEEK_REST = WEEK.map((d, i) => i === 1 ? { day: 'Mi', date: '9', long: 'Heute', title: 'Ruhetag', note: 'Morgen: Oberkörper · Bauch', st: 'rest' }
  : i === 2 ? { day: 'Do', date: '10', long: 'Donnerstag, 10.', title: 'Oberkörper · Bauch', note: 'ca. 60 min · neu: Bauchmaschine', st: 'plan' } : d);
const WEEK_MOVED = WEEK.map((d, i) => i === 0 ? { day: 'Di', date: '8', long: 'Gestern', title: 'Oberkörper · Bauch', note: 'Ausgefallen, auf heute verschoben', st: 'moved' }
  : i === 1 ? Object.assign({}, d, { note: 'Von gestern verschoben · ca. 60 min' }) : d);
// the strip scrolls sideways: two weeks back, today (Mi 9.12.) and at most two weeks ahead
const PAST = 14, AHEAD = 14;
const T0 = new Date(2026, 11, 9);
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], WDL = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const dayAt = (off, title, st, note) => {
  const d = new Date(T0.getTime() + off * 864e5);
  return { day: WD[d.getDay()], date: String(d.getDate()), long: WDL[d.getDay()] + ', ' + d.getDate() + '.' + (d.getMonth() + 1) + '.', title, note, st };
};
const EARLIER = [[-14, 'Oberkörper · Zug', 'done'], [-13, 'Pause', 'rest'], [-12, 'Ganzkörper', 'missed', 'Ausgefallen'], [-11, 'Ganzkörper', 'done'], [-10, 'Pause', 'rest'],
  [-9, 'Beine', 'done'], [-8, 'Pause', 'rest'], [-7, 'Oberkörper · Druck', 'done'], [-6, 'Rumpf', 'done'], [-5, 'Pause', 'rest'], [-4, 'Ganzkörper', 'done'], [-3, 'Pause', 'rest'], [-2, 'Pause', 'rest']]
  .map((a) => dayAt(a[0], a[1], a[2], a[3]));
const LATER = [[7, 'Pause', 'rest'], [8, 'Beine', 'plan'], [9, 'Pause', 'rest'], [10, 'Ganzkörper', 'plan'], [11, 'Pause', 'rest'], [12, 'Oberkörper · Bauch', 'plan'], [13, 'Pause', 'rest'], [14, 'Beine · Rumpf', 'plan']]
  .map((a) => dayAt(a[0], a[1], a[2]));
const COACH = {
  Training: 'Elf von zwölf Einheiten in vier Wochen. Oberkörper und Beine legen zu, nur der Rumpf stand still. Deshalb ist heute die Bauchmaschine neu dabei.',
  Ruhetag: 'Heute ist Pause. Die Beine von gestern brauchen den Tag. Morgen geht es mit Oberkörper und der neuen Bauchmaschine weiter.',
  Verschoben: 'Gestern hat nicht geklappt, kein Problem. Das Training ist auf heute gerutscht, der Rest der Woche bleibt.'
};
// Simple flat body map (own drawing, generated by bodygen.py): silhouette, head, muscle groups front and back
const BODY = {"base":"M107.0 52.0C102.5 55.3 107.8 67.5 106.0 72.0C104.2 76.5 100.0 77.0 96.0 79.0C92.0 81.0 86.7 82.3 82.0 84.0C77.3 85.7 72.0 87.0 68.0 89.0C64.0 91.0 60.8 92.8 58.0 96.0C55.2 99.2 52.7 103.3 51.0 108.0C49.3 112.7 48.7 118.7 48.0 124.0C47.3 129.3 47.5 134.3 47.0 140.0C46.5 145.7 45.8 151.7 45.0 158.0C44.2 164.3 43.0 171.3 42.0 178.0C41.0 184.7 40.2 191.3 39.0 198.0C37.8 204.7 36.3 211.3 35.0 218.0C33.7 224.7 32.2 232.0 31.0 238.0C29.8 244.0 28.8 249.7 28.0 254.0C27.2 258.3 27.2 260.7 26.0 264.0C24.8 267.3 22.2 269.7 21.0 274.0C19.8 278.3 18.7 285.3 19.0 290.0C19.3 294.7 21.2 299.5 23.0 302.0C24.8 304.5 28.0 305.7 30.0 305.0C32.0 304.3 33.8 301.5 35.0 298.0C36.2 294.5 36.2 289.0 37.0 284.0C37.8 279.0 38.7 273.7 40.0 268.0C41.3 262.3 43.2 256.3 45.0 250.0C46.8 243.7 49.3 236.3 51.0 230.0C52.7 223.7 53.8 217.7 55.0 212.0C56.2 206.3 57.0 201.7 58.0 196.0C59.0 190.3 60.0 184.0 61.0 178.0C62.0 172.0 63.0 165.3 64.0 160.0C65.0 154.7 66.0 149.3 67.0 146.0C68.0 142.7 69.2 138.3 70.0 140.0C70.8 141.7 71.2 150.0 72.0 156.0C72.8 162.0 74.0 169.7 75.0 176.0C76.0 182.3 77.5 188.3 78.0 194.0C78.5 199.7 78.3 204.7 78.0 210.0C77.7 215.3 76.5 220.3 76.0 226.0C75.5 231.7 75.5 237.0 75.0 244.0C74.5 251.0 73.0 259.7 73.0 268.0C73.0 276.3 74.0 285.3 75.0 294.0C76.0 302.7 77.7 312.0 79.0 320.0C80.3 328.0 82.0 335.3 83.0 342.0C84.0 348.7 85.0 353.7 85.0 360.0C85.0 366.3 83.2 373.0 83.0 380.0C82.8 387.0 83.2 394.7 84.0 402.0C84.8 409.3 86.8 417.3 88.0 424.0C89.2 430.7 90.8 437.3 91.0 442.0C91.2 446.7 90.2 448.8 89.0 452.0C87.8 455.2 84.5 458.3 84.0 461.0C83.5 463.7 83.5 466.7 86.0 468.0C88.5 469.3 95.3 469.3 99.0 469.0C102.7 468.7 106.3 468.2 108.0 466.0C109.7 463.8 109.2 459.7 109.0 456.0C108.8 452.3 107.5 449.3 107.0 444.0C106.5 438.7 106.3 430.7 106.0 424.0C105.7 417.3 104.8 410.7 105.0 404.0C105.2 397.3 106.2 390.7 107.0 384.0C107.8 377.3 109.3 370.3 110.0 364.0C110.7 357.7 110.7 353.0 111.0 346.0C111.3 339.0 111.5 330.0 112.0 322.0C112.5 314.0 113.2 305.7 114.0 298.0C114.8 290.3 116.0 281.3 117.0 276.0C118.0 270.7 119.0 266.0 120.0 266.0C121.0 266.0 122.0 270.7 123.0 276.0C124.0 281.3 125.2 290.3 126.0 298.0C126.8 305.7 127.5 314.0 128.0 322.0C128.5 330.0 128.7 339.0 129.0 346.0C129.3 353.0 129.3 357.7 130.0 364.0C130.7 370.3 132.2 377.3 133.0 384.0C133.8 390.7 134.8 397.3 135.0 404.0C135.2 410.7 134.3 417.3 134.0 424.0C133.7 430.7 133.5 438.7 133.0 444.0C132.5 449.3 131.2 452.3 131.0 456.0C130.8 459.7 130.3 463.8 132.0 466.0C133.7 468.2 137.3 468.7 141.0 469.0C144.7 469.3 151.5 469.3 154.0 468.0C156.5 466.7 156.5 463.7 156.0 461.0C155.5 458.3 152.2 455.2 151.0 452.0C149.8 448.8 148.8 446.7 149.0 442.0C149.2 437.3 150.8 430.7 152.0 424.0C153.2 417.3 155.2 409.3 156.0 402.0C156.8 394.7 157.2 387.0 157.0 380.0C156.8 373.0 155.0 366.3 155.0 360.0C155.0 353.7 156.0 348.7 157.0 342.0C158.0 335.3 159.7 328.0 161.0 320.0C162.3 312.0 164.0 302.7 165.0 294.0C166.0 285.3 167.0 276.3 167.0 268.0C167.0 259.7 165.5 251.0 165.0 244.0C164.5 237.0 164.5 231.7 164.0 226.0C163.5 220.3 162.3 215.3 162.0 210.0C161.7 204.7 161.5 199.7 162.0 194.0C162.5 188.3 164.0 182.3 165.0 176.0C166.0 169.7 167.2 162.0 168.0 156.0C168.8 150.0 169.2 141.7 170.0 140.0C170.8 138.3 172.0 142.7 173.0 146.0C174.0 149.3 175.0 154.7 176.0 160.0C177.0 165.3 178.0 172.0 179.0 178.0C180.0 184.0 181.0 190.3 182.0 196.0C183.0 201.7 183.8 206.3 185.0 212.0C186.2 217.7 187.3 223.7 189.0 230.0C190.7 236.3 193.2 243.7 195.0 250.0C196.8 256.3 198.7 262.3 200.0 268.0C201.3 273.7 202.2 279.0 203.0 284.0C203.8 289.0 203.8 294.5 205.0 298.0C206.2 301.5 208.0 304.3 210.0 305.0C212.0 305.7 215.2 304.5 217.0 302.0C218.8 299.5 220.7 294.7 221.0 290.0C221.3 285.3 220.2 278.3 219.0 274.0C217.8 269.7 215.2 267.3 214.0 264.0C212.8 260.7 212.8 258.3 212.0 254.0C211.2 249.7 210.2 244.0 209.0 238.0C207.8 232.0 206.3 224.7 205.0 218.0C203.7 211.3 202.2 204.7 201.0 198.0C199.8 191.3 199.0 184.7 198.0 178.0C197.0 171.3 195.8 164.3 195.0 158.0C194.2 151.7 193.5 145.7 193.0 140.0C192.5 134.3 192.7 129.3 192.0 124.0C191.3 118.7 190.7 112.7 189.0 108.0C187.3 103.3 184.8 99.2 182.0 96.0C179.2 92.8 176.0 91.0 172.0 89.0C168.0 87.0 162.7 85.7 158.0 84.0C153.3 82.3 148.0 81.0 144.0 79.0C140.0 77.0 135.8 76.5 134.0 72.0C132.2 67.5 137.5 55.3 133.0 52.0C128.5 48.7 111.5 48.7 107.0 52.0Z","head":"M99 36a21 27 0 1 1 42 0a21 27 0 1 1 -42 0Z","front":[{"g":"tr","d":"M106.0 64.0C105.0 62.5 104.5 72.2 102.0 75.0C99.5 77.8 94.8 79.2 91.0 81.0C87.2 82.8 82.3 84.3 79.0 86.0C75.7 87.7 70.5 89.8 71.0 91.0C71.5 92.2 77.7 93.2 82.0 93.0C86.3 92.8 92.7 91.5 97.0 90.0C101.3 88.5 106.5 88.3 108.0 84.0C109.5 79.7 107.0 65.5 106.0 64.0ZM132.0 84.0C133.5 88.3 138.7 88.5 143.0 90.0C147.3 91.5 153.7 92.8 158.0 93.0C162.3 93.2 168.5 92.2 169.0 91.0C169.5 89.8 164.3 87.7 161.0 86.0C157.7 84.3 152.8 82.8 149.0 81.0C145.2 79.2 140.5 77.8 138.0 75.0C135.5 72.2 135.0 62.5 134.0 64.0C133.0 65.5 130.5 79.7 132.0 84.0Z"},{"g":"sh","d":"M77.0 94.0C75.5 92.2 68.3 93.8 65.0 95.0C61.7 96.2 59.2 98.2 57.0 101.0C54.8 103.8 53.3 107.8 52.0 112.0C50.7 116.2 49.3 121.7 49.0 126.0C48.7 130.3 48.8 135.3 50.0 138.0C51.2 140.7 54.0 143.0 56.0 142.0C58.0 141.0 60.0 136.0 62.0 132.0C64.0 128.0 66.0 122.3 68.0 118.0C70.0 113.7 72.5 110.0 74.0 106.0C75.5 102.0 78.5 95.8 77.0 94.0ZM166.0 106.0C167.5 110.0 170.0 113.7 172.0 118.0C174.0 122.3 176.0 128.0 178.0 132.0C180.0 136.0 182.0 141.0 184.0 142.0C186.0 143.0 188.8 140.7 190.0 138.0C191.2 135.3 191.3 130.3 191.0 126.0C190.7 121.7 189.3 116.2 188.0 112.0C186.7 107.8 185.2 103.8 183.0 101.0C180.8 98.2 178.3 96.2 175.0 95.0C171.7 93.8 164.5 92.2 163.0 94.0C161.5 95.8 164.5 102.0 166.0 106.0Z"},{"g":"ch","d":"M82.0 96.0C85.7 94.5 92.3 93.0 98.0 93.0C103.7 93.0 112.8 93.8 116.0 96.0C119.2 98.2 116.8 101.3 117.0 106.0C117.2 110.7 118.0 119.7 117.0 124.0C116.0 128.3 114.3 130.0 111.0 132.0C107.7 134.0 101.5 136.0 97.0 136.0C92.5 136.0 87.5 134.2 84.0 132.0C80.5 129.8 77.8 126.3 76.0 123.0C74.2 119.7 73.0 115.5 73.0 112.0C73.0 108.5 74.5 104.7 76.0 102.0C77.5 99.3 78.3 97.5 82.0 96.0ZM164.0 102.0C165.5 104.7 167.0 108.5 167.0 112.0C167.0 115.5 165.8 119.7 164.0 123.0C162.2 126.3 159.5 129.8 156.0 132.0C152.5 134.2 147.5 136.0 143.0 136.0C138.5 136.0 132.3 134.0 129.0 132.0C125.7 130.0 124.0 128.3 123.0 124.0C122.0 119.7 122.8 110.7 123.0 106.0C123.2 101.3 120.8 98.2 124.0 96.0C127.2 93.8 136.3 93.0 142.0 93.0C147.7 93.0 154.3 94.5 158.0 96.0C161.7 97.5 162.5 99.3 164.0 102.0Z"},{"g":"bi","d":"M52.0 144.0C54.5 140.8 57.7 140.3 60.0 141.0C62.3 141.7 65.3 143.5 66.0 148.0C66.7 152.5 65.0 161.7 64.0 168.0C63.0 174.3 61.7 181.7 60.0 186.0C58.3 190.3 56.2 192.8 54.0 194.0C51.8 195.2 48.7 195.3 47.0 193.0C45.3 190.7 44.3 185.5 44.0 180.0C43.7 174.5 43.7 166.0 45.0 160.0C46.3 154.0 49.5 147.2 52.0 144.0ZM195.0 160.0C196.3 166.0 196.3 174.5 196.0 180.0C195.7 185.5 194.7 190.7 193.0 193.0C191.3 195.3 188.2 195.2 186.0 194.0C183.8 192.8 181.7 190.3 180.0 186.0C178.3 181.7 177.0 174.3 176.0 168.0C175.0 161.7 173.3 152.5 174.0 148.0C174.7 143.5 177.7 141.7 180.0 141.0C182.3 140.3 185.5 140.8 188.0 144.0C190.5 147.2 193.7 154.0 195.0 160.0Z"},{"g":"fa","d":"M41.0 201.0C42.7 200.2 47.0 198.8 48.0 202.0C49.0 205.2 48.0 213.7 47.0 220.0C46.0 226.3 44.0 234.0 42.0 240.0C40.0 246.0 37.0 253.2 35.0 256.0C33.0 258.8 30.7 259.7 30.0 257.0C29.3 254.3 30.2 246.2 31.0 240.0C31.8 233.8 33.8 225.5 35.0 220.0C36.2 214.5 37.0 210.2 38.0 207.0C39.0 203.8 39.3 201.8 41.0 201.0ZM202.0 207.0C203.0 210.2 203.8 214.5 205.0 220.0C206.2 225.5 208.2 233.8 209.0 240.0C209.8 246.2 210.7 254.3 210.0 257.0C209.3 259.7 207.0 258.8 205.0 256.0C203.0 253.2 200.0 246.0 198.0 240.0C196.0 234.0 194.0 226.3 193.0 220.0C192.0 213.7 191.0 205.2 192.0 202.0C193.0 198.8 197.3 200.2 199.0 201.0C200.7 201.8 201.0 203.8 202.0 207.0ZM51.0 203.0C52.0 202.0 55.3 203.0 56.0 205.0C56.7 207.0 55.8 210.3 55.0 215.0C54.2 219.7 52.7 227.2 51.0 233.0C49.3 238.8 47.0 245.2 45.0 250.0C43.0 254.8 40.5 260.8 39.0 262.0C37.5 263.2 35.5 260.7 36.0 257.0C36.5 253.3 40.0 245.8 42.0 240.0C44.0 234.2 46.7 226.8 48.0 222.0C49.3 217.2 49.5 214.2 50.0 211.0C50.5 207.8 50.0 204.0 51.0 203.0ZM190.0 211.0C190.5 214.2 190.7 217.2 192.0 222.0C193.3 226.8 196.0 234.2 198.0 240.0C200.0 245.8 203.5 253.3 204.0 257.0C204.5 260.7 202.5 263.2 201.0 262.0C199.5 260.8 197.0 254.8 195.0 250.0C193.0 245.2 190.7 238.8 189.0 233.0C187.3 227.2 185.8 219.7 185.0 215.0C184.2 210.3 183.3 207.0 184.0 205.0C184.7 203.0 188.0 202.0 189.0 203.0C190.0 204.0 189.5 207.8 190.0 211.0Z"},{"g":"ob","d":"M75.0 138.0C76.5 134.7 82.0 137.0 85.0 140.0C88.0 143.0 91.3 149.0 93.0 156.0C94.7 163.0 94.8 174.0 95.0 182.0C95.2 190.0 95.0 197.7 94.0 204.0C93.0 210.3 91.0 216.7 89.0 220.0C87.0 223.3 83.7 226.3 82.0 224.0C80.3 221.7 79.5 212.3 79.0 206.0C78.5 199.7 79.5 193.7 79.0 186.0C78.5 178.3 76.7 168.0 76.0 160.0C75.3 152.0 73.5 141.3 75.0 138.0ZM164.0 160.0C163.3 168.0 161.5 178.3 161.0 186.0C160.5 193.7 161.5 199.7 161.0 206.0C160.5 212.3 159.7 221.7 158.0 224.0C156.3 226.3 153.0 223.3 151.0 220.0C149.0 216.7 147.0 210.3 146.0 204.0C145.0 197.7 144.8 190.0 145.0 182.0C145.2 174.0 145.3 163.0 147.0 156.0C148.7 149.0 152.0 143.0 155.0 140.0C158.0 137.0 163.5 134.7 165.0 138.0C166.5 141.3 164.7 152.0 164.0 160.0Z"},{"g":"ab","d":"M97.0 140.0C100.0 136.8 112.7 135.5 116.0 138.0C119.3 140.5 120.0 151.8 117.0 155.0C114.0 158.2 101.3 159.5 98.0 157.0C94.7 154.5 94.0 143.2 97.0 140.0ZM142.0 157.0C138.7 159.5 126.0 158.2 123.0 155.0C120.0 151.8 120.7 140.5 124.0 138.0C127.3 135.5 140.0 136.8 143.0 140.0C146.0 143.2 145.3 154.5 142.0 157.0ZM97.0 160.0C100.2 157.0 113.7 156.3 117.0 159.0C120.3 161.7 120.2 173.0 117.0 176.0C113.8 179.0 101.3 179.7 98.0 177.0C94.7 174.3 93.8 163.0 97.0 160.0ZM142.0 177.0C138.7 179.7 126.2 179.0 123.0 176.0C119.8 173.0 119.7 161.7 123.0 159.0C126.3 156.3 139.8 157.0 143.0 160.0C146.2 163.0 145.3 174.3 142.0 177.0ZM97.0 180.0C100.2 177.0 113.7 176.2 117.0 179.0C120.3 181.8 120.2 194.0 117.0 197.0C113.8 200.0 101.3 199.8 98.0 197.0C94.7 194.2 93.8 183.0 97.0 180.0ZM142.0 197.0C138.7 199.8 126.2 200.0 123.0 197.0C119.8 194.0 119.7 181.8 123.0 179.0C126.3 176.2 139.8 177.0 143.0 180.0C146.2 183.0 145.3 194.2 142.0 197.0ZM97.0 200.0C100.0 196.7 113.7 194.0 117.0 200.0C120.3 206.0 117.7 228.7 117.0 236.0C116.3 243.3 115.2 244.3 113.0 244.0C110.8 243.7 106.3 238.0 104.0 234.0C101.7 230.0 100.2 225.7 99.0 220.0C97.8 214.3 94.0 203.3 97.0 200.0ZM141.0 220.0C139.8 225.7 138.3 230.0 136.0 234.0C133.7 238.0 129.2 243.7 127.0 244.0C124.8 244.3 123.7 243.3 123.0 236.0C122.3 228.7 119.7 206.0 123.0 200.0C126.3 194.0 140.0 196.7 143.0 200.0C146.0 203.3 142.2 214.3 141.0 220.0Z"},{"g":"qu","d":"M78.0 254.0C80.2 250.7 85.5 249.0 88.0 252.0C90.5 255.0 91.8 264.0 93.0 272.0C94.2 280.0 94.8 291.0 95.0 300.0C95.2 309.0 94.7 319.0 94.0 326.0C93.3 333.0 92.3 339.3 91.0 342.0C89.7 344.7 87.8 345.3 86.0 342.0C84.2 338.7 81.5 329.7 80.0 322.0C78.5 314.3 77.8 304.3 77.0 296.0C76.2 287.7 74.8 279.0 75.0 272.0C75.2 265.0 75.8 257.3 78.0 254.0ZM165.0 272.0C165.2 279.0 163.8 287.7 163.0 296.0C162.2 304.3 161.5 314.3 160.0 322.0C158.5 329.7 155.8 338.7 154.0 342.0C152.2 345.3 150.3 344.7 149.0 342.0C147.7 339.3 146.7 333.0 146.0 326.0C145.3 319.0 144.8 309.0 145.0 300.0C145.2 291.0 145.8 280.0 147.0 272.0C148.2 264.0 149.5 255.0 152.0 252.0C154.5 249.0 159.8 250.7 162.0 254.0C164.2 257.3 164.8 265.0 165.0 272.0ZM96.0 252.0C98.0 250.0 104.2 252.7 106.0 258.0C107.8 263.3 107.2 276.0 107.0 284.0C106.8 292.0 106.0 298.3 105.0 306.0C104.0 313.7 102.3 327.7 101.0 330.0C99.7 332.3 98.0 326.3 97.0 320.0C96.0 313.7 95.5 300.3 95.0 292.0C94.5 283.7 93.8 276.7 94.0 270.0C94.2 263.3 94.0 254.0 96.0 252.0ZM146.0 270.0C146.2 276.7 145.5 283.7 145.0 292.0C144.5 300.3 144.0 313.7 143.0 320.0C142.0 326.3 140.3 332.3 139.0 330.0C137.7 327.7 136.0 313.7 135.0 306.0C134.0 298.3 133.2 292.0 133.0 284.0C132.8 276.0 132.2 263.3 134.0 258.0C135.8 252.7 142.0 250.0 144.0 252.0C146.0 254.0 145.8 263.3 146.0 270.0ZM110.0 296.0C111.2 293.7 112.7 302.7 113.0 308.0C113.3 313.3 112.7 322.0 112.0 328.0C111.3 334.0 110.7 341.0 109.0 344.0C107.3 347.0 103.3 347.0 102.0 346.0C100.7 345.0 100.3 342.0 101.0 338.0C101.7 334.0 104.5 329.0 106.0 322.0C107.5 315.0 108.8 298.3 110.0 296.0ZM134.0 322.0C135.5 329.0 138.3 334.0 139.0 338.0C139.7 342.0 139.3 345.0 138.0 346.0C136.7 347.0 132.7 347.0 131.0 344.0C129.3 341.0 128.7 334.0 128.0 328.0C127.3 322.0 126.7 313.3 127.0 308.0C127.3 302.7 128.8 293.7 130.0 296.0C131.2 298.3 132.5 315.0 134.0 322.0Z"},{"g":"ad","d":"M108.0 258.0C109.3 255.7 115.7 262.0 117.0 266.0C118.3 270.0 116.8 277.7 116.0 282.0C115.2 286.3 113.2 292.3 112.0 292.0C110.8 291.7 109.7 285.7 109.0 280.0C108.3 274.3 106.7 260.3 108.0 258.0ZM131.0 280.0C130.3 285.7 129.2 291.7 128.0 292.0C126.8 292.3 124.8 286.3 124.0 282.0C123.2 277.7 121.7 270.0 123.0 266.0C124.3 262.0 130.7 255.7 132.0 258.0C133.3 260.3 131.7 274.3 131.0 280.0Z"},{"g":"ti","d":"M87.0 366.0C88.3 361.7 92.5 361.0 94.0 364.0C95.5 367.0 95.8 376.3 96.0 384.0C96.2 391.7 95.5 402.3 95.0 410.0C94.5 417.7 93.8 426.3 93.0 430.0C92.2 433.7 90.8 434.7 90.0 432.0C89.2 429.3 88.7 421.0 88.0 414.0C87.3 407.0 86.2 398.0 86.0 390.0C85.8 382.0 85.7 370.3 87.0 366.0ZM154.0 390.0C153.8 398.0 152.7 407.0 152.0 414.0C151.3 421.0 150.8 429.3 150.0 432.0C149.2 434.7 147.8 433.7 147.0 430.0C146.2 426.3 145.5 417.7 145.0 410.0C144.5 402.3 143.8 391.7 144.0 384.0C144.2 376.3 144.5 367.0 146.0 364.0C147.5 361.0 151.7 361.7 153.0 366.0C154.3 370.3 154.2 382.0 154.0 390.0Z"},{"g":"ca","d":"M98.0 366.0C99.3 364.0 103.5 366.3 105.0 370.0C106.5 373.7 107.0 381.3 107.0 388.0C107.0 394.7 106.2 404.7 105.0 410.0C103.8 415.3 101.2 421.7 100.0 420.0C98.8 418.3 98.5 406.3 98.0 400.0C97.5 393.7 97.0 387.7 97.0 382.0C97.0 376.3 96.7 368.0 98.0 366.0ZM143.0 382.0C143.0 387.7 142.5 393.7 142.0 400.0C141.5 406.3 141.2 418.3 140.0 420.0C138.8 421.7 136.2 415.3 135.0 410.0C133.8 404.7 133.0 394.7 133.0 388.0C133.0 381.3 133.5 373.7 135.0 370.0C136.5 366.3 140.7 364.0 142.0 366.0C143.3 368.0 143.0 376.3 143.0 382.0Z"}],"back":[{"g":"tr","d":"M119.0 62.0C117.5 50.5 113.8 68.2 110.0 71.0C106.2 73.8 101.3 76.2 96.0 79.0C90.7 81.8 79.0 85.3 78.0 88.0C77.0 90.7 85.5 91.3 90.0 95.0C94.5 98.7 101.0 104.5 105.0 110.0C109.0 115.5 111.7 123.0 114.0 128.0C116.3 133.0 118.2 151.0 119.0 140.0C119.8 129.0 120.5 73.5 119.0 62.0ZM121.0 140.0C121.8 151.0 123.7 133.0 126.0 128.0C128.3 123.0 131.0 115.5 135.0 110.0C139.0 104.5 145.5 98.7 150.0 95.0C154.5 91.3 163.0 90.7 162.0 88.0C161.0 85.3 149.3 81.8 144.0 79.0C138.7 76.2 133.8 73.8 130.0 71.0C126.2 68.2 122.5 50.5 121.0 62.0C119.5 73.5 120.2 129.0 121.0 140.0Z"},{"g":"sh","d":"M77.0 94.0C75.5 92.2 68.3 93.8 65.0 95.0C61.7 96.2 59.2 98.2 57.0 101.0C54.8 103.8 53.3 107.8 52.0 112.0C50.7 116.2 49.3 121.7 49.0 126.0C48.7 130.3 48.8 135.3 50.0 138.0C51.2 140.7 54.0 143.0 56.0 142.0C58.0 141.0 60.0 136.0 62.0 132.0C64.0 128.0 66.0 122.3 68.0 118.0C70.0 113.7 72.5 110.0 74.0 106.0C75.5 102.0 78.5 95.8 77.0 94.0ZM166.0 106.0C167.5 110.0 170.0 113.7 172.0 118.0C174.0 122.3 176.0 128.0 178.0 132.0C180.0 136.0 182.0 141.0 184.0 142.0C186.0 143.0 188.8 140.7 190.0 138.0C191.2 135.3 191.3 130.3 191.0 126.0C190.7 121.7 189.3 116.2 188.0 112.0C186.7 107.8 185.2 103.8 183.0 101.0C180.8 98.2 178.3 96.2 175.0 95.0C171.7 93.8 164.5 92.2 163.0 94.0C161.5 95.8 164.5 102.0 166.0 106.0Z"},{"g":"ub","d":"M80.0 99.0C83.2 97.7 90.0 98.5 94.0 101.0C98.0 103.5 102.7 109.5 104.0 114.0C105.3 118.5 104.3 125.3 102.0 128.0C99.7 130.7 93.8 131.2 90.0 130.0C86.2 128.8 81.5 124.5 79.0 121.0C76.5 117.5 74.8 112.7 75.0 109.0C75.2 105.3 76.8 100.3 80.0 99.0ZM165.0 109.0C165.2 112.7 163.5 117.5 161.0 121.0C158.5 124.5 153.8 128.8 150.0 130.0C146.2 131.2 140.3 130.7 138.0 128.0C135.7 125.3 134.7 118.5 136.0 114.0C137.3 109.5 142.0 103.5 146.0 101.0C150.0 98.5 156.8 97.7 160.0 99.0C163.2 100.3 164.8 105.3 165.0 109.0Z"},{"g":"la","d":"M73.0 130.0C74.8 126.7 82.8 134.0 88.0 136.0C93.2 138.0 100.3 138.0 104.0 142.0C107.7 146.0 109.0 152.7 110.0 160.0C111.0 167.3 111.3 179.3 110.0 186.0C108.7 192.7 105.0 198.3 102.0 200.0C99.0 201.7 95.2 199.7 92.0 196.0C88.8 192.3 85.5 184.7 83.0 178.0C80.5 171.3 78.7 164.0 77.0 156.0C75.3 148.0 71.2 133.3 73.0 130.0ZM163.0 156.0C161.3 164.0 159.5 171.3 157.0 178.0C154.5 184.7 151.2 192.3 148.0 196.0C144.8 199.7 141.0 201.7 138.0 200.0C135.0 198.3 131.3 192.7 130.0 186.0C128.7 179.3 129.0 167.3 130.0 160.0C131.0 152.7 132.3 146.0 136.0 142.0C139.7 138.0 146.8 138.0 152.0 136.0C157.2 134.0 165.2 126.7 167.0 130.0C168.8 133.3 164.7 148.0 163.0 156.0Z"},{"g":"lb","d":"M112.0 166.0C113.5 160.7 116.2 154.0 117.0 164.0C117.8 174.0 117.8 214.7 117.0 226.0C116.2 237.3 113.8 233.0 112.0 232.0C110.2 231.0 106.7 226.0 106.0 220.0C105.3 214.0 107.0 205.0 108.0 196.0C109.0 187.0 110.5 171.3 112.0 166.0ZM132.0 196.0C133.0 205.0 134.7 214.0 134.0 220.0C133.3 226.0 129.8 231.0 128.0 232.0C126.2 233.0 123.8 237.3 123.0 226.0C122.2 214.7 122.2 174.0 123.0 164.0C123.8 154.0 126.5 160.7 128.0 166.0C129.5 171.3 131.0 187.0 132.0 196.0Z"},{"g":"tri","d":"M47.0 142.0C49.3 138.7 54.8 139.0 58.0 140.0C61.2 141.0 65.0 143.3 66.0 148.0C67.0 152.7 65.0 161.7 64.0 168.0C63.0 174.3 61.7 181.7 60.0 186.0C58.3 190.3 56.2 192.7 54.0 194.0C51.8 195.3 48.8 196.3 47.0 194.0C45.2 191.7 43.5 185.7 43.0 180.0C42.5 174.3 43.3 166.3 44.0 160.0C44.7 153.7 44.7 145.3 47.0 142.0ZM196.0 160.0C196.7 166.3 197.5 174.3 197.0 180.0C196.5 185.7 194.8 191.7 193.0 194.0C191.2 196.3 188.2 195.3 186.0 194.0C183.8 192.7 181.7 190.3 180.0 186.0C178.3 181.7 177.0 174.3 176.0 168.0C175.0 161.7 173.0 152.7 174.0 148.0C175.0 143.3 178.8 141.0 182.0 140.0C185.2 139.0 190.7 138.7 193.0 142.0C195.3 145.3 195.3 153.7 196.0 160.0Z"},{"g":"fa","d":"M41.0 201.0C42.7 200.2 47.0 198.8 48.0 202.0C49.0 205.2 48.0 213.7 47.0 220.0C46.0 226.3 44.0 234.0 42.0 240.0C40.0 246.0 37.0 253.2 35.0 256.0C33.0 258.8 30.7 259.7 30.0 257.0C29.3 254.3 30.2 246.2 31.0 240.0C31.8 233.8 33.8 225.5 35.0 220.0C36.2 214.5 37.0 210.2 38.0 207.0C39.0 203.8 39.3 201.8 41.0 201.0ZM202.0 207.0C203.0 210.2 203.8 214.5 205.0 220.0C206.2 225.5 208.2 233.8 209.0 240.0C209.8 246.2 210.7 254.3 210.0 257.0C209.3 259.7 207.0 258.8 205.0 256.0C203.0 253.2 200.0 246.0 198.0 240.0C196.0 234.0 194.0 226.3 193.0 220.0C192.0 213.7 191.0 205.2 192.0 202.0C193.0 198.8 197.3 200.2 199.0 201.0C200.7 201.8 201.0 203.8 202.0 207.0ZM51.0 203.0C52.0 202.0 55.3 203.0 56.0 205.0C56.7 207.0 55.8 210.3 55.0 215.0C54.2 219.7 52.7 227.2 51.0 233.0C49.3 238.8 47.0 245.2 45.0 250.0C43.0 254.8 40.5 260.8 39.0 262.0C37.5 263.2 35.5 260.7 36.0 257.0C36.5 253.3 40.0 245.8 42.0 240.0C44.0 234.2 46.7 226.8 48.0 222.0C49.3 217.2 49.5 214.2 50.0 211.0C50.5 207.8 50.0 204.0 51.0 203.0ZM190.0 211.0C190.5 214.2 190.7 217.2 192.0 222.0C193.3 226.8 196.0 234.2 198.0 240.0C200.0 245.8 203.5 253.3 204.0 257.0C204.5 260.7 202.5 263.2 201.0 262.0C199.5 260.8 197.0 254.8 195.0 250.0C193.0 245.2 190.7 238.8 189.0 233.0C187.3 227.2 185.8 219.7 185.0 215.0C184.2 210.3 183.3 207.0 184.0 205.0C184.7 203.0 188.0 202.0 189.0 203.0C190.0 204.0 189.5 207.8 190.0 211.0Z"},{"g":"gl","d":"M78.0 228.0C80.8 224.0 88.5 222.0 94.0 222.0C99.5 222.0 107.0 225.0 111.0 228.0C115.0 231.0 116.8 234.3 118.0 240.0C119.2 245.7 119.3 256.8 118.0 262.0C116.7 267.2 114.0 269.3 110.0 271.0C106.0 272.7 98.7 273.2 94.0 272.0C89.3 270.8 84.8 268.3 82.0 264.0C79.2 259.7 77.7 252.0 77.0 246.0C76.3 240.0 75.2 232.0 78.0 228.0ZM163.0 246.0C162.3 252.0 160.8 259.7 158.0 264.0C155.2 268.3 150.7 270.8 146.0 272.0C141.3 273.2 134.0 272.7 130.0 271.0C126.0 269.3 123.3 267.2 122.0 262.0C120.7 256.8 120.8 245.7 122.0 240.0C123.2 234.3 125.0 231.0 129.0 228.0C133.0 225.0 140.5 222.0 146.0 222.0C151.5 222.0 159.2 224.0 162.0 228.0C164.8 232.0 163.7 240.0 163.0 246.0Z"},{"g":"hs","d":"M77.0 276.0C79.8 273.0 89.8 273.3 93.0 278.0C96.2 282.7 95.7 295.3 96.0 304.0C96.3 312.7 95.8 323.3 95.0 330.0C94.2 336.7 92.7 342.3 91.0 344.0C89.3 345.7 86.8 344.3 85.0 340.0C83.2 335.7 81.5 325.3 80.0 318.0C78.5 310.7 76.5 303.0 76.0 296.0C75.5 289.0 74.2 279.0 77.0 276.0ZM164.0 296.0C163.5 303.0 161.5 310.7 160.0 318.0C158.5 325.3 156.8 335.7 155.0 340.0C153.2 344.3 150.7 345.7 149.0 344.0C147.3 342.3 145.8 336.7 145.0 330.0C144.2 323.3 143.7 312.7 144.0 304.0C144.3 295.3 143.8 282.7 147.0 278.0C150.2 273.3 160.2 273.0 163.0 276.0C165.8 279.0 164.5 289.0 164.0 296.0ZM98.0 278.0C100.7 273.0 110.3 272.7 113.0 276.0C115.7 279.3 114.3 289.7 114.0 298.0C113.7 306.3 112.7 318.0 111.0 326.0C109.3 334.0 106.0 344.7 104.0 346.0C102.0 347.3 100.2 340.7 99.0 334.0C97.8 327.3 97.2 315.3 97.0 306.0C96.8 296.7 95.3 283.0 98.0 278.0ZM143.0 306.0C142.8 315.3 142.2 327.3 141.0 334.0C139.8 340.7 138.0 347.3 136.0 346.0C134.0 344.7 130.7 334.0 129.0 326.0C127.3 318.0 126.3 306.3 126.0 298.0C125.7 289.7 124.3 279.3 127.0 276.0C129.7 272.7 139.3 273.0 142.0 278.0C144.7 283.0 143.2 296.7 143.0 306.0Z"},{"g":"ca","d":"M84.0 366.0C86.0 362.3 92.8 359.0 95.0 362.0C97.2 365.0 97.0 376.7 97.0 384.0C97.0 391.3 96.2 400.3 95.0 406.0C93.8 411.7 91.5 418.3 90.0 418.0C88.5 417.7 87.2 409.7 86.0 404.0C84.8 398.3 83.3 390.3 83.0 384.0C82.7 377.7 82.0 369.7 84.0 366.0ZM157.0 384.0C156.7 390.3 155.2 398.3 154.0 404.0C152.8 409.7 151.5 417.7 150.0 418.0C148.5 418.3 146.2 411.7 145.0 406.0C143.8 400.3 143.0 391.3 143.0 384.0C143.0 376.7 142.8 365.0 145.0 362.0C147.2 359.0 154.0 362.3 156.0 366.0C158.0 369.7 157.3 377.7 157.0 384.0ZM99.0 362.0C100.5 356.7 105.5 362.0 107.0 366.0C108.5 370.0 108.3 378.7 108.0 386.0C107.7 393.3 106.3 404.3 105.0 410.0C103.7 415.7 101.2 422.0 100.0 420.0C98.8 418.0 98.2 407.7 98.0 398.0C97.8 388.3 97.5 367.3 99.0 362.0ZM142.0 398.0C141.8 407.7 141.2 418.0 140.0 420.0C138.8 422.0 136.3 415.7 135.0 410.0C133.7 404.3 132.3 393.3 132.0 386.0C131.7 378.7 131.5 370.0 133.0 366.0C134.5 362.0 139.5 356.7 141.0 362.0C142.5 367.3 142.2 388.3 142.0 398.0Z"}]};
const BODY_STATUS = { qu: 'rec', hs: 'rec', gl: 'rec', ca: 'mid', sh: 'mid', ad: 'mid' };
function bodyPaths(back) {
  const out = { rec: '', mid: '', ok: '' };
  (back ? BODY.back : BODY.front).forEach((m) => { out[BODY_STATUS[m.g] || 'ok'] += m.d; });
  return { base: BODY.base, head: BODY.head, rec: out.rec || 'M0 0', mid: out.mid || 'M0 0', ok: out.ok || 'M0 0', baseFill: '#2B2E35', okFill: '#545963', midFill: '#FFB19A', recFill: '#FF4A26', seam: '#2B2E35',
    aria: (back ? 'Rückseite' : 'Vorderseite') + ': Beine und Gesäß erholen sich, Waden und Schultern fast erholt, Rest bereit' };
}
const START = { meta: 'Heute · ca. 60 min', title: 'Oberkörper · Bauch' };
// past four weeks: d = done, x = missed, t = today
const HIST = [
  { kw: 'KW 46', start: 16, max: 30, marks: { 0: 'd', 2: 'd', 4: 'd' } },
  { kw: 'KW 47', start: 23, max: 30, marks: { 0: 'd', 2: 'd', 4: 'x', 5: 'd' } },
  { kw: 'KW 48', start: 30, max: 30, marks: { 0: 'd', 2: 'd', 3: 'd', 5: 'd' } },
  { kw: 'KW 49', start: 7, max: 31, marks: { 1: 'd', 2: 't' } }
];
const CLOUD = 'M7 19h10.5a4 4 0 0 0 .4-7.98A6 6 0 0 0 6.3 10.1 4.5 4.5 0 0 0 7 19z';
const coachReply = (txt) => {
  const x = txt.toLowerCase();
  if (/zeit|min|kurz|eilig|stress/.test(x)) return 'Alles klar, ich plane kürzer.';
  if (/zwick|schmerz|weh|knie|schulter|rücken|nacken/.test(x)) return 'Danke. Ich lasse die Stelle erst mal raus.';
  if (/pause|müde|krank|urlaub/.test(x)) return 'Verstanden. Ich schiebe das nächste Training.';
  return 'Notiert. Fließt in die nächste Planung ein.';
};
// a training that was started and not finished yet: shown as a bar above the tabs.
// During a pause between sets the bar shows the rest clock (counts on after the planned time).
const trainingRun = (props, demoPause, now) => {
  if (!props || props.training !== 'Läuft') return null;
  now = now || Date.now();
  const pb = Number(props.pauseBis || demoPause || 0);
  if (pb && now - pb < 10 * 60000) {
    const over = now >= pb;
    const sec = over ? Math.floor((now - pb) / 1000) : Math.ceil((pb - now) / 1000);
    return { pause: true, over, title: over ? 'Pause vorbei' : 'Pause', meta: (over ? '+' : '') + Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0') };
  }
  const mins = props.trainingSeit ? Math.max(1, Math.round((now - Number(props.trainingSeit)) / 60000)) : 24;
  return { meta: mins + ' min' };
};
const TICK = (self) => {
  self.__tick = setInterval(() => {
    const r = trainingRun(self.props, self.demoPause);
    if (r && r.pause) self.setState({ clockNow: Date.now() });
  }, 500);
};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const demoSent = props && props.coach === 'Antwort';
    this.demoPause = props && props.pause === 'Läuft' ? Date.now() + 48000 : 0;
    this.state = {
      back: false, sel: PAST, calOpen: props && props.kalender === 'Offen', navHidden: false, syncOpen: false, askOpen: false,
      draft: '', sent: demoSent ? { text: 'Freitag habe ich nur 40 Minuten.', reply: coachReply('40 Minuten') } : null
    };
  }
  componentDidMount() { TICK(this); }
  componentWillUnmount() { clearInterval(this.__tick); }
  renderVals() { return caseFix(this.vals(), this.props.titel); }
  vals() {
    const s = this.state;
    const t = makeTheme('M', 'R7', this.props.akzent ?? 'Lime');
    const p = t.p;
    const h = new Date().getHours();
    const greeting = (h < 11 ? 'Guten Morgen' : h < 18 ? 'Hallo' : 'Guten Abend') + ', Friedrich.';
    const pending = this.props.sync === 'Offen';
    const ciDone = this.props.checkin === 'Erledigt';
    const run = trainingRun(this.props, this.demoPause);
    const heuteX = COACH[this.props.heute] ? this.props.heute : 'Training';
    const start = run || heuteX === 'Ruhetag' || this.props.heuteErledigt === 'Ja' ? null : heuteX === 'Verschoben' ? { meta: 'Heute · von gestern verschoben', title: START.title } : START;
    const heute = COACH[this.props.heute] ? this.props.heute : 'Training';
    const week = EARLIER.concat(heute === 'Ruhetag' ? WEEK_REST : heute === 'Verschoben' ? WEEK_MOVED : WEEK, LATER);
    const strip = week.map((d, i) => {
      const today = i === PAST, on = s.sel === i;
      const markBg = { done: p.text, today: today ? p.onAcc : p.acc, plan: 'transparent', rest: 'transparent', moved: p.muted, missed: p.muted }[d.st];
      const markLine = d.st === 'plan' ? '; box-shadow: inset 0 0 0 1.5px ' + p.idle : '';
      const markSize = d.st === 'moved' || d.st === 'missed' ? 'width: 10px; height: 2px; margin: 3px 0' : 'width: 8px; height: 8px';
      return {
        day: d.day, date: d.date, on,
        aria: (today ? 'Heute' : i === PAST - 1 ? 'Gestern' : d.long) + ': ' + d.title + (d.note ? ', ' + d.note : ''),
        pick: () => this.setState({ sel: i }),
        style: 'height: 64px; padding: 8px 0 8px; scroll-snap-align: start; display: flex; flex-direction: column; align-items: center; justify-content: space-between; border: 0; cursor: pointer; font-family: inherit; background: ' + (today ? p.acc : on ? p.s2 : 'transparent') + '; color: ' + (today ? p.onAcc : p.text) + (on && !today ? '; box-shadow: inset 0 0 0 1px ' + p.text : '') + (on && today ? '; box-shadow: inset 0 0 0 2px ' + p.text : ''),
        dayStyle: 'font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ' + (today ? p.onAcc : p.muted),
        dateStyle: 'font-family: ' + p.num + '; font-size: 15px; font-weight: 600; color: ' + (today ? p.onAcc : i < PAST ? p.muted : p.text),
        mark: markSize + '; background: ' + markBg + markLine
      };
    });
    const hist = HIST.map((w) => {
      const days = [];
      for (let k = 0; k < 7; k++) {
        let n = w.start + k; if (n > w.max) n -= w.max;
        const m = w.marks[k];
        const future = w.kw === 'KW 49' && k > 2;
        days.push({ n: String(n), style: 'height: 30px; display: flex; align-items: center; justify-content: center; font-family: ' + p.num + '; font-size: 13px; ' + (m === 'd' ? 'background: ' + p.s2 + '; color: ' + p.text + '; box-shadow: inset 0 -3px 0 ' + p.acc : m === 't' ? 'background: ' + p.acc + '; color: ' + p.onAcc : m === 'x' ? 'color: ' + p.muted + '; text-decoration: line-through; box-shadow: inset 0 0 0 1px ' + p.idle : 'color: ' + (future ? '#5A5A5A' : p.muted)) });
      }
      return { kw: w.kw, days };
    });
    const send = () => {
      const txt = (s.draft || '').trim();
      if (!txt) return;
      this.setState({ sent: { text: txt, reply: coachReply(txt) }, draft: '', askOpen: true, seen: true });
    };
    const C2 = 2 * Math.PI * 33;
    // readiness: ring colour runs from red (0 %) over yellow (50 %) to green (100 %)
    const READY = 82;
    const hue = READY < 50 ? 8 + READY / 50 * 40 : 48 + (READY - 50) / 50 * 87;
    const readyColor = 'hsl(' + Math.round(hue) + ', 82%, 56%)';
    const readyText = READY >= 75 ? 'Bereit' : READY >= 50 ? 'Fast erholt' : 'Erholt sich';
    return {
      t,
      nav: t.nav7('o', s.navHidden, run, start),
      greeting,
      coachMsg: COACH[heute],
      onScroll: (e) => {
        const y = e.currentTarget.scrollTop, last = this.lastY || 0;
        this.lastY = y;
        if (y > last && y > 80 && !this.state.navHidden) this.setState({ navHidden: true });
        else if (y < last && this.state.navHidden) this.setState({ navHidden: false });
      },
      scroll: 'flex: 1; overflow-y: auto; scrollbar-width: none; display: flex; flex-direction: column; padding-bottom: ' + (run ? 150 : start ? 160 : 100) + 'px',
      head: 'display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: start; padding: calc(env(safe-area-inset-top, 20px) + 22px) 20px 14px',
      greetStyle: 'margin: 0; font-size: 30px; font-weight: 800; line-height: 1.05; text-transform: uppercase; letter-spacing: -0.005em',
      gearBtn: 'width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: #6E6E6E; text-decoration: none',
      sync: {
        pending,
        icon: CLOUD + (pending ? 'M12 16.5v-5M9.5 14L12 11.5 14.5 14' : 'M9.3 14.6l1.9 1.9 3.6-3.8'),
        aria: pending ? 'Ein Training wartet auf Übertragung' : 'Alles gespeichert',
        btn: 'display: inline-flex; align-items: center; justify-content: center; gap: 3px; min-width: 44px; height: 44px; padding: 0 4px; border: 0; background: transparent; cursor: pointer; font-family: inherit; color: ' + (pending ? p.acc : '#6E6E6E'),
        text: pending ? '1 Training wartet auf Netz' : 'Alles gespeichert · 21:40',
        textStyle: 'align-self: flex-end; padding: 0 20px 10px; margin-top: -8px; font-size: 13px; color: ' + (pending ? p.acc : p.muted)
      },
      syncOpen: s.syncOpen,
      toggleSync: () => this.setState({ syncOpen: !s.syncOpen }),

      calWrap: 'padding: 4px 20px 18px; display: flex; flex-direction: column; gap: 12px; border-bottom: 1px solid ' + p.line,
      calOpen: s.calOpen,
      toggleCal: () => this.setState({ calOpen: !s.calOpen }),
      calToggle: 'display: inline-flex; align-items: center; gap: 4px; height: 44px; margin: -12px 0; padding: 0; border: 0; background: transparent; cursor: pointer; font-family: inherit; font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: ' + (s.calOpen ? p.text : p.muted),
      chev: 'transition: transform 0.2s; transform: rotate(' + (s.calOpen ? 180 : 0) + 'deg)',
      wdays: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
      wdStyle: 'text-align: center; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ' + p.muted,
      kwStyle: 'display: flex; align-items: center; font-family: ' + p.num + '; font-size: 11px; color: ' + p.muted,
      hist,
      histSum: 'font-family: ' + p.num + '; font-size: 13px; color: ' + p.muted + '; padding: 2px 0 4px',
      strip,
      stripStyle: 'display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - 21px) / 8); gap: 3px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch',
      // start with yesterday as the first visible day
      stripRef: (el) => {
        if (!el || el.__dcInit) return;
        el.__dcInit = true;
        const go = () => { el.scrollLeft = (PAST - 1) * ((el.clientWidth - 21) / 8 + 3); };
        go(); requestAnimationFrame(go);
      },

      coachWrap: 'display: flex; flex-direction: column; gap: 10px; align-items: flex-start; padding: 16px 20px 18px; border-bottom: 1px solid ' + p.line,
      coachText: 'margin: 0; font-size: 15px; line-height: 1.5; color: ' + p.text,
      askOpen: s.askOpen,
      toggleAsk: () => this.setState({ askOpen: !s.askOpen, seen: true }),
      askDot: !!s.sent && !s.askOpen && !s.seen,
      askDotStyle: 'width: 8px; height: 8px; border-radius: 999px; background: ' + p.acc,
      coachIcon: this.props.coachIcon !== 'Ohne',
      chatLabel: s.askOpen ? 'Chat schließen' : s.sent && !s.seen ? 'Neue Antwort' : 'Zum Chat',
      chatChev: 'transition: transform 0.2s; transform: rotate(' + (s.askOpen ? 90 : 0) + 'deg)',
      showChat: !!s.sent && s.askOpen,
      hasSent: !!s.sent,
      askAria: s.sent && !s.seen ? 'Neue Antwort vom Coach' : 'Mit dem Coach schreiben',
      sentText: s.sent ? s.sent.text : '',
      replyText: s.sent ? s.sent.reply : '',
      chatWrap: 'align-self: stretch; display: flex; flex-direction: column; gap: 12px; margin-top: 4px',
      myMsg: 'align-self: flex-end; max-width: 80%; padding: 8px 12px; font-size: 15px; line-height: 1.4; color: ' + p.text + '; background: ' + p.s1,
      bubble: 'position: relative; align-self: flex-start; margin-left: 6px; max-width: 85%; padding: 9px 12px; font-size: 15px; line-height: 1.4; color: ' + p.text + '; background: ' + p.s2 + '; box-shadow: inset 0 0 0 1px ' + p.idle,
      bubbleTail: 'position: absolute; left: -6px; top: 12px; width: 10px; height: 10px; background: ' + p.s2 + '; border-left: 1px solid ' + p.idle + '; border-bottom: 1px solid ' + p.idle + '; transform: rotate(45deg)',
      askRow: 'align-self: stretch; display: grid; grid-template-columns: minmax(0, 1fr) 48px; margin-top: 4px; border: 1px solid ' + p.idle,
      askInput: 'min-width: 0; height: 48px; padding: 0 14px; border: 0; outline: none; background: transparent; color: ' + p.text + '; font-family: inherit; font-size: 15px',
      draft: s.draft,
      onDraft: (e) => this.setState({ draft: e.currentTarget.value }),
      onAskKey: (e) => { if (e.key === 'Enter') send(); },
      send,
      sendBtn: 'height: 48px; display: flex; align-items: center; justify-content: center; padding: 0; border: 0; cursor: pointer; ' + ((s.draft || '').trim() ? 'background: ' + p.acc + '; color: ' + p.onAcc : 'background: transparent; color: ' + p.muted),

      section: 'padding: 16px 20px 18px; display: flex; flex-direction: column; gap: 14px; border-bottom: 1px solid ' + p.line,
      acc: p.acc,
      ringBg: p.s2,
      ringColor: readyColor,
      ringDash: (C2 * READY / 100).toFixed(1) + ' ' + C2.toFixed(1),
      readyPct: String(READY),
      mapImg: this.props.karte === 'Anatomisch', mapSvg: this.props.karte !== 'Anatomisch',
      bodyGrid: 'display: grid; grid-template-columns: ' + (this.props.karte !== 'Anatomisch' ? '168px' : '130px') + ' minmax(0, 1fr); gap: 22px; align-items: center',
      bodyF: bodyPaths(false), bodyB: bodyPaths(true),
      figCol: 'display: flex; flex-direction: column; align-items: center; gap: 6px',
      figCap: 'font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: ' + p.muted,
      ringRow: 'display: flex; flex-direction: column; align-items: flex-start; gap: 8px',
      readyText,
      ringAria: 'Bereitschaft ' + READY + ' Prozent, ' + readyText,
      readyWord: 'font-size: 17px; font-weight: 700; color: ' + readyColor,
      ringNum: 'position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-family: ' + p.num + '; font-size: 20px; font-weight: 500; letter-spacing: -0.03em',
      ringUnit: 'font-size: 13px; color: ' + p.muted + '; margin-left: 1px',
      tinyLabel: 'font-size: 11px; color: ' + p.muted,
      legend: [
        { title: 'Erholt sich', dot: 'width: 10px; height: 10px; background: #FF4A26' },
        { title: 'Fast erholt', dot: 'width: 10px; height: 10px; background: #FFB19A' },
        { title: 'Bereit', dot: 'width: 10px; height: 10px; background: ' + (this.props.karte !== 'Anatomisch' ? '#545963' : '#C9CED5') }
      ],
      legendItem: 'display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: ' + p.muted,
      twoCol: 'display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-bottom: 1px solid ' + p.line,
      colLeft: 'display: flex; flex-direction: column; gap: 6px; padding: 16px 16px 16px 20px; border-right: 1px solid ' + p.line,
      colRight: 'display: flex; flex-direction: column; gap: 6px; padding: 16px 20px 16px 16px',
      midNum: 'font-family: ' + p.num + '; font-size: 40px; line-height: 1',
      midUnit: 'font-size: 17px; color: ' + p.muted,
      smallMuted: 'font-size: 13px; line-height: 1.4; color: ' + p.muted,

      ciOpen: !ciDone, ciDone,
      ciCard: 'display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: center; margin: 18px 20px 0; padding: 16px; text-decoration: none; color: ' + p.text + '; background: ' + p.s1 + '; box-shadow: inset 0 0 0 1px ' + p.line,
      ciTitle: 'font-size: 17px; font-weight: 700',
      ciGo: t.ghost + '; display: inline-flex; align-items: center; border-color: ' + p.acc + '; color: ' + p.acc,
      ciDoneRow: 'display: flex; align-items: center; gap: 10px; padding: 16px 20px',
      checkBox: 'width: 22px; height: 22px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: ' + p.acc + '; color: ' + p.onAcc
    };
  }
}
Component.prototype.__tpl = function (v) { return html`<div style=${v.t.root}>
  <div onScroll=${v.onScroll} style=${v.scroll}>
    <div style=${v.head}>
      <h1 style=${v.greetStyle}>${v.greeting}</h1>
      <div style="display: flex; align-items: center; gap: 0; margin: -10px -10px 0 0">
        <button onClick=${v.toggleSync} aria-label=${v.sync.aria} aria-expanded=${v.syncOpen} style=${v.sync.btn}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${v.sync.icon}></path></svg>
        </button>
        <a href="R7_Settings.dc.html" aria-label="Einstellungen" style=${v.gearBtn}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"></path></svg>
        </a>
      </div>
    </div>
    ${v.syncOpen ? html`
      <span style=${v.sync.textStyle}>${v.sync.text}</span>
    ` : null}

    <div style=${v.calWrap}>
      <div style="display: flex; justify-content: space-between; align-items: center">
        <span style=${v.t.label}>Woche</span>
        <button onClick=${v.toggleCal} aria-expanded=${v.calOpen} style=${v.calToggle}>
          <span>Verlauf</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true" style=${v.chev}><path d="M6 9l6 6 6-6"></path></svg>
        </button>
      </div>

      ${v.calOpen ? html`
        <div style="display: flex; flex-direction: column; gap: 6px">
          <div style="display: grid; grid-template-columns: 34px repeat(7, minmax(0, 1fr)); gap: 3px">
            <span></span>
            ${(v.wdays || []).map((wd) => html`
              <span style=${v.wdStyle}>${wd}</span>
            `)}
          </div>
          ${(v.hist || []).map((wk) => html`
            <div style="display: grid; grid-template-columns: 34px repeat(7, minmax(0, 1fr)); gap: 3px">
              <span style=${v.kwStyle}>${wk.kw}</span>
              ${(wk.days || []).map((hd) => html`
                <span style=${hd.style}>${hd.n}</span>
              `)}
            </div>
          `)}
          <span style=${v.histSum}>11 von 12 geplanten Einheiten</span>
        </div>
      ` : null}

      <div ref=${v.stripRef} style=${v.stripStyle}>
        ${(v.strip || []).map((c) => html`
          <button onClick=${c.pick} aria-pressed=${c.on} aria-label=${c.aria} style=${c.style}>
            <span style=${c.dayStyle}>${c.day}</span>
            <span style=${c.dateStyle}>${c.date}</span>
            <span style=${c.mark}></span>
          </button>
        `)}
      </div>

    </div>

    <div style=${v.t.cbWrap}>
      <div style=${v.t.cbBubble}>
        <span style=${v.t.cbTail}></span>
        <div style=${v.t.cbHead}>
          <span style=${v.t.cbByRow}>
            ${v.coachIcon ? html`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${v.t.coachD}></path></svg>` : null}
            <span style=${v.t.cbBy}>Coach</span>
          </span>
        </div>
        <p style=${v.t.cbText}>${v.coachMsg}</p>
        <button onClick=${v.toggleAsk} aria-label=${v.askAria} aria-expanded=${v.askOpen} style=${v.t.cbChatBtn}>
          <span>${v.chatLabel}</span>
          ${v.askDot ? html`<span style=${v.askDotStyle}></span>` : null}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true" style=${v.chatChev}><path d="M9 6l6 6-6 6"></path></svg>
        </button>
      </div>
      ${v.showChat ? html`
        <div style=${v.chatWrap}>
          <span style=${v.myMsg}>${v.sentText}</span>
          <div style=${v.bubble}>
            <span style=${v.bubbleTail}></span>
            <span style="position: relative">${v.replyText}</span>
          </div>
        </div>
      ` : null}
      ${v.askOpen ? html`
        <div style=${v.askRow}>
          <input value=${v.draft} onInput=${v.onDraft} onKeyDown=${v.onAskKey} placeholder="Dem Coach etwas sagen" aria-label="Nachricht an den Coach" style=${v.askInput} />
          <button onClick=${v.send} aria-label="Senden" style=${v.sendBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg>
          </button>
        </div>
      ` : null}
    </div>

    <div style=${v.section}>
      <span style=${v.t.label}>Körper</span>
      <div style=${v.bodyGrid}>
        ${v.mapImg ? html`
          <img src="assets/muscles.webp" alt="Muskelkarte: Oberschenkel und Gesäß erholen sich, Oberkörper bereit" style="width: 130px; height: 151px; display: block" />
        ` : null}
        ${v.mapSvg ? html`
          <div style="display: flex; gap: 6px">
            <div style=${v.figCol}>
              <svg width="81" height="184" viewBox="16 6 208 468" role="img" aria-label=${v.bodyF.aria}>
                <path d=${v.bodyF.base} fill=${v.bodyF.baseFill}></path>
                <path d=${v.bodyF.head} fill=${v.bodyF.baseFill}></path>
                <path d=${v.bodyF.ok} fill=${v.bodyF.okFill} stroke=${v.bodyF.seam} stroke-width="2.5" stroke-linejoin="round"></path>
                <path d=${v.bodyF.mid} fill=${v.bodyF.midFill} stroke=${v.bodyF.seam} stroke-width="2.5" stroke-linejoin="round"></path>
                <path d=${v.bodyF.rec} fill=${v.bodyF.recFill} stroke=${v.bodyF.seam} stroke-width="2.5" stroke-linejoin="round"></path>
              </svg>
              <span style=${v.figCap}>Vorne</span>
            </div>
            <div style=${v.figCol}>
              <svg width="81" height="184" viewBox="16 6 208 468" role="img" aria-label=${v.bodyB.aria}>
                <path d=${v.bodyB.base} fill=${v.bodyB.baseFill}></path>
                <path d=${v.bodyB.head} fill=${v.bodyB.baseFill}></path>
                <path d=${v.bodyB.ok} fill=${v.bodyB.okFill} stroke=${v.bodyB.seam} stroke-width="2.5" stroke-linejoin="round"></path>
                <path d=${v.bodyB.mid} fill=${v.bodyB.midFill} stroke=${v.bodyB.seam} stroke-width="2.5" stroke-linejoin="round"></path>
                <path d=${v.bodyB.rec} fill=${v.bodyB.recFill} stroke=${v.bodyB.seam} stroke-width="2.5" stroke-linejoin="round"></path>
              </svg>
              <span style=${v.figCap}>Hinten</span>
            </div>
          </div>
        ` : null}
        <div style="display: flex; flex-direction: column; gap: 14px; min-width: 0">
          <div style=${v.ringRow}>
            <div style="position: relative; width: 72px; height: 72px; flex-shrink: 0">
              <svg width="72" height="72" viewBox="0 0 76 76" role="img" aria-label=${v.ringAria}>
                <circle cx="38" cy="38" r="33" fill="none" stroke=${v.ringBg} stroke-width="7"></circle>
                <circle cx="38" cy="38" r="33" fill="none" stroke=${v.ringColor} stroke-width="7" stroke-dasharray=${v.ringDash} transform="rotate(-90 38 38)"></circle>
              </svg>
              <span style=${v.ringNum}>${v.readyPct}<span style=${v.ringUnit}>%</span></span>
            </div>
            <div style="display: flex; flex-direction: column; gap: 3px; min-width: 0">
              <span style=${v.t.label}>Bereitschaft</span>
              <span style=${v.readyWord}>${v.readyText}</span>
            </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px">
            ${(v.legend || []).map((lg) => html`
              <span style=${v.legendItem}><span style=${lg.dot}></span>${lg.title}</span>
            `)}
          </div>
        </div>
      </div>
    </div>

    <div style=${v.twoCol}>
      <div style=${v.colLeft}>
        <span style=${v.t.label}>Kraftalter</span>
        <span style=${v.midNum}>31</span>
        <span style=${v.smallMuted}>vor 3 Monaten 33</span>
      </div>
      <div style=${v.colRight}>
        <span style=${v.t.label}>Konstanz</span>
        <span style=${v.midNum}>11<span style=${v.midUnit}>/12</span></span>
        <span style=${v.smallMuted}>Einheiten in 4 Wochen</span>
      </div>
    </div>

    ${v.ciOpen ? html`
      <a href="R7_Checkin.dc.html" style=${v.ciCard}>
        <div style="display: flex; flex-direction: column; gap: 4px; min-width: 0">
          <span style=${v.t.label}>Check-in</span>
          <span style=${v.ciTitle}>Wie geht es dir heute?</span>
          <span style=${v.smallMuted}>3 kurze Fragen</span>
        </div>
        <span style=${v.ciGo}>Öffnen</span>
      </a>
    ` : null}
    ${v.ciDone ? html`
      <div style=${v.ciDoneRow}>
        <span style=${v.checkBox}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg></span>
        <span style=${v.t.label}>Check-in erledigt</span>
      </div>
    ` : null}
  </div>
  <div style=${v.nav.wrap}>
    ${v.nav.start.on ? html`
      <a href="R7_Plan.dc.html" style=${v.nav.start.style}>
        <span style="display: flex; flex-direction: column; gap: 3px; min-width: 0">
          <span style=${v.nav.start.labelStyle}>${v.nav.start.meta}</span>
          <span style=${v.nav.start.titleStyle}>${v.nav.start.title}</span>
        </span>
        <span style=${v.nav.start.goStyle}>Starten<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"></path></svg></span>
      </a>
    ` : null}
    ${v.nav.run.on ? html`
      <a href="R7_Plan.dc.html" style=${v.nav.run.style}>
        <span style=${v.nav.run.dot}></span>
        <span style=${v.nav.run.titleStyle}>${v.nav.run.title}</span>
        <span style=${v.nav.run.metaStyle}>${v.nav.run.meta}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"></path></svg>
      </a>
    ` : null}
    <nav style=${v.nav.style}>
      ${(v.nav.items || []).map((n) => html`
        <a href=${n.href} style=${n.style}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${n.d}></path></svg>
          <span style=${n.labelStyle}>${n.label}</span>
        </a>
      `)}
    </nav>
  </div>

</div>`; };
Component.defaultProps = {"titel": "Titel normal", "karte": "Schlicht", "coachIcon": "Mit"};
export default Component;
