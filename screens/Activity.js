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

const LOAD = [
  { day: 'Do', v: 58 }, { day: 'Fr', v: 0 }, { day: 'Sa', v: 66 }, { day: 'So', v: 0 },
  { day: 'Mo', v: 0 }, { day: 'Di', v: 72 }, { day: 'Mi', v: 60, plan: true }
];
const PAST = [
  { date: 'Di 8.12.', title: 'Beine', meta: '54 min · 6 Übungen', record: '2×', recordAria: '2 Rekorde' },
  { date: 'Sa 5.12.', title: 'Oberkörper · Zug', meta: '61 min · 7 Übungen' },
  { date: 'Do 3.12.', title: 'Ganzkörper', meta: '52 min · 6 Übungen', record: '1×', recordAria: '1 Rekord' },
  { date: 'Mi 2.12.', title: 'Beine · Rumpf', meta: '48 min · 6 Übungen' },
  { date: 'Mo 30.11.', title: 'Oberkörper · Druck', meta: '57 min · 7 Übungen' }
];
const LIFTS = [
  { name: 'Beinpresse', best: '120 kg', delta: '+15 %', h: [92, 96, 100, 104, 110, 120] },
  { name: 'Brustpresse', best: '52,5 kg', delta: '+12 %', h: [46, 47.5, 47.5, 50, 50, 52.5] },
  { name: 'Latzug', best: '60 kg', delta: '+8 %', h: [55, 55, 57.5, 57.5, 60, 60] },
  { name: 'Rudern am Kabel', best: '45 kg', delta: '+6 %', h: [42.5, 42.5, 42.5, 45, 45, 45] },
  { name: 'Bauchmaschine', best: 'neu', delta: '', h: [] }
];
// a training that was started and not finished yet: shown as a bar above the tabs.
// During a pause between sets the bar shows the rest clock (counts on after the planned time).
const START = { meta: 'Heute · ca. 60 min', title: 'Oberkörper · Bauch' };
// In the phone app the numbers come from the app's store (window.__fit); the canvas shows this demo.
const FIT = () => (typeof window !== 'undefined' && window.__fit) || null;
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
    this.state = { navHidden: false };
  }
  componentDidMount() { TICK(this); }
  componentWillUnmount() { clearInterval(this.__tick); }
  renderVals() { return caseFix(this.vals(), this.props.titel); }
  vals() {
    const t = makeTheme('M', 'R7', this.props.akzent ?? 'Lime');
    const p = t.p, s = this.state;
    const run = trainingRun(this.props, this.demoPause);
    const F = FIT(), A = F ? F.aktivitaet() : null;
    const start = run || this.props.heuteErledigt === 'Ja' || (A && !A.heute) ? null : A ? { meta: 'Heute · ca. ' + F.profil().dauer + ' min', title: A.heute.title } : START;
    const LOADX = A ? A.load : LOAD, PASTX = A ? A.past : PAST, LIFTSX = A ? A.lifts : LIFTS;
    const max = 80;
    const cell = (i) => 'display: flex; flex-direction: column; gap: 6px; padding: 14px ' + (i === 2 ? '20px' : '12px') + ' 14px ' + (i === 0 ? '20px' : '12px') + (i < 2 ? '; border-right: 1px solid ' + p.line : '');
    return {
      t,
      nav: t.nav7('a', s.navHidden, run, start),
      onScroll: (e) => {
        const y = e.currentTarget.scrollTop, last = this.lastY || 0;
        this.lastY = y;
        if (y > last && y > 80 && !this.state.navHidden) this.setState({ navHidden: true });
        else if (y < last && this.state.navHidden) this.setState({ navHidden: false });
      },
      scroll: 'flex: 1; overflow-y: auto; scrollbar-width: none; display: flex; flex-direction: column; padding-bottom: ' + (run ? 150 : start ? 160 : 100) + 'px',
      head: 'padding: calc(env(safe-area-inset-top, 20px) + 22px) 20px 16px; display: flex; flex-direction: column; gap: 10px',
      todayWrap: 'padding: 0 20px 18px; border-bottom: 1px solid ' + p.line,
      todayCard: 'display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 16px; text-decoration: none; background: ' + p.s1 + '; color: ' + p.text + '; box-shadow: inset 0 0 0 1px ' + (run ? p.acc : p.line),
      todayLabelText: run ? 'Läuft · ' + (run.pause ? run.title + ' ' : '') + run.meta : A && !A.heute ? 'Heute' : 'Heute · ca. ' + (F ? F.profil().dauer : 60) + ' min',
      todayLabel: 'font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ' + (run ? p.acc : p.muted),
      todayTitle: 'font-size: 20px; font-weight: 800; text-transform: uppercase; line-height: 1.05',
      todayMeta: 'font-size: 13px; color: ' + p.muted,
      todayGo: 'display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase',
      statRow: 'display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-bottom: 1px solid ' + p.line,
      weekStats: [
        { label: 'Woche', value: A ? String(A.woche.n) : '1', unit: '/' + (A ? A.woche.soll : 4) },
        { label: 'Zeit', value: A ? String(A.woche.min) : '54', unit: ' min' },
        { label: 'Rekorde', value: A ? String(A.woche.rek) : '2', unit: '' }
      ].map((x, i) => Object.assign(x, { style: cell(i) })),
      statNum: 'font-family: ' + p.num + '; font-size: 24px; line-height: 1',
      statUnit: 'font-size: 13px; color: ' + p.muted,
      section: 'padding: 16px 20px 18px; display: flex; flex-direction: column; gap: 14px; border-bottom: 1px solid ' + p.line,
      inTarget: 'font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ' + p.acc,
      band: 'position: absolute; left: 0; right: 0; bottom: ' + Math.round(48 / max * 80) + 'px; height: ' + Math.round(24 / max * 80) + 'px; background: rgba(255, 255, 255, 0.06); border-top: 1px dashed ' + p.idle + '; border-bottom: 1px dashed ' + p.idle,
      dateText: A ? A.datum : 'Mittwoch, 9. Dezember',
      todayTitleText: A ? (A.heute ? A.heute.title : F.heute().st === 'ruhetag' ? 'Ruhetag' : F.heute().titel) : 'Oberkörper · Bauch',
      todayMetaText: A ? (A.heute ? A.heute.meta : F.heute().st === 'erledigt' ? 'Erledigt · ' + F.dauerMin(F.heute().einheit) + ' min' : F.heute().st === 'laeuft' ? 'Läuft' : (() => { const nx = F.naechstes(); return nx ? 'Nächstes: ' + (nx.tage === 1 ? 'morgen' : F.WDL[nx.d.getDay()]) + ', ' + nx.titel : ''; })()) : '7 Übungen · neu: Bauchmaschine',
      loadBars: LOADX.map((x) => ({
        day: x.day,
        style: 'display: block; height: ' + Math.max(x.v ? 6 : 2, Math.round(x.v / max * 80)) + 'px; ' + (x.plan ? 'box-shadow: inset 0 0 0 1.5px ' + p.acc + '; background: transparent' : 'background: ' + (x.v ? p.text : p.idle)),
        labelStyle: 'text-align: center; font-family: ' + p.num + '; font-size: 11px; color: ' + (x.plan ? p.acc : p.muted)
      })),
      listHead: 'display: flex; justify-content: space-between; align-items: baseline; padding: 18px 20px 8px',
      past: PASTX.map((r, i) => ({
        date: r.date, title: r.title, meta: r.meta, record: r.record || '', recordAria: r.recordAria || '', hasRecord: !!r.record,
        row: 'display: grid; grid-template-columns: 76px minmax(0, 1fr) auto; gap: 10px; align-items: center; padding: 11px 20px; border-top: 1px solid ' + p.line + (i === PASTX.length - 1 ? '; border-bottom: 1px solid ' + p.line : '')
      })),
      recTag: t.nowTag + '; gap: 4px; font-family: ' + p.num + '; font-size: 13px; letter-spacing: 0',
      dateCol: 'font-family: ' + p.num + '; font-size: 13px; color: ' + p.muted,
      pastTitle: 'font-size: 15px; font-weight: 600',
      pastMeta: 'font-size: 13px; color: ' + p.muted,
      lifts: LIFTSX.map((l, i) => {
        const mn = Math.min.apply(null, l.h.length ? l.h : [0]), mx = Math.max.apply(null, l.h.length ? l.h : [1]);
        const pts = l.h.map((v, k) => (2 + k * 12) + ',' + (19 - (v - mn) / (mx - mn || 1) * 16).toFixed(1)).join(' ');
        return {
          name: l.name, best: l.best, delta: l.delta, pts, stroke: p.acc,
          row: 'display: grid; grid-template-columns: minmax(0, 1fr) 64px 70px 48px; gap: 10px; align-items: center; padding: 11px 0; border-top: 1px solid ' + p.line,
          deltaStyle: 'text-align: right; font-family: ' + p.num + '; font-size: 13px; color: ' + p.acc
        };
      }),
      liftName: 'font-size: 15px; font-weight: 600',
      liftVal: 'text-align: right; font-family: ' + p.num + '; font-size: 13px'
    };
  }
}
Component.prototype.__tpl = function (v) { return html`<div style=${v.t.root}>
  <div onScroll=${v.onScroll} style=${v.scroll}>
    <div style=${v.head}>
      <span style=${v.t.label}>${v.dateText}</span>
      <h1 style=${v.t.h1}>Aktivität</h1>
    </div>

    <div style=${v.todayWrap}>
      <a href="R7_Plan.dc.html" style=${v.todayCard}>
        <div style="display: flex; flex-direction: column; gap: 4px; min-width: 0">
          <span style=${v.todayLabel}>${v.todayLabelText}</span>
          <span style=${v.todayTitle}>${v.todayTitleText}</span>
          <span style=${v.todayMeta}>${v.todayMetaText}</span>
        </div>
        <span style=${v.todayGo}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"></path></svg>
        </span>
      </a>
    </div>

    <div style=${v.statRow}>
      ${(v.weekStats || []).map((st) => html`
        <div style=${st.style}>
          <span style=${v.t.label}>${st.label}</span>
          <span style=${v.statNum}>${st.value}<span style=${v.statUnit}>${st.unit}</span></span>
        </div>
      `)}
    </div>

    <div style=${v.section}>
      <div style="display: flex; justify-content: space-between; align-items: baseline">
        <span style=${v.t.label}>Belastung 7 Tage</span>
        <span style=${v.inTarget}>Im Zielbereich</span>
      </div>
      <div style="position: relative; height: 80px; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; align-items: end">
        <div style=${v.band}></div>
        ${(v.loadBars || []).map((lb) => html`
          <div style="display: flex; flex-direction: column; justify-content: flex-end; height: 80px; position: relative; z-index: 1">
            <span style=${lb.style}></span>
          </div>
        `)}
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px">
        ${(v.loadBars || []).map((lb) => html`
          <span style=${lb.labelStyle}>${lb.day}</span>
        `)}
      </div>
    </div>

    <div style=${v.listHead}>
      <span style=${v.t.label}>Letzte Trainings</span>
    </div>
    ${(v.past || []).map((r) => html`
      <div style=${r.row}>
        <span style=${v.dateCol}>${r.date}</span>
        <div style="display: flex; flex-direction: column; gap: 2px; min-width: 0">
          <span style=${v.pastTitle}>${r.title}</span>
          <span style=${v.pastMeta}>${r.meta}</span>
        </div>
        ${r.hasRecord ? html`<span aria-label=${r.recordAria} style=${v.recTag}><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 21h8M9.5 18h5"></path></svg>${r.record}</span>` : null}
      </div>
    `)}

    <div style=${v.listHead}>
      <span style=${v.t.label}>Fortschritt</span>
      <span style=${v.t.label}>6 Wochen</span>
    </div>
    <div style="display: flex; flex-direction: column; padding: 0 20px">
      ${(v.lifts || []).map((lf) => html`
        <div style=${lf.row}>
          <span style=${v.liftName}>${lf.name}</span>
          <svg width="64" height="22" viewBox="0 0 64 22" aria-hidden="true"><polyline points=${lf.pts} fill="none" stroke=${lf.stroke} stroke-width="2" stroke-linejoin="round"></polyline></svg>
          <span style=${v.liftVal}>${lf.best}</span>
          <span style=${lf.deltaStyle}>${lf.delta}</span>
        </div>
      `)}
    </div>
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
Component.defaultProps = {"titel": "Titel normal"};
export default Component;
