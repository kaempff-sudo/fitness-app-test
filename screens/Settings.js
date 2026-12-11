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

const WHIST = [77.8, 77.9, 77.7, 78.0, 78.1, 78.0, 78.3, 78.4];
const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
// In the phone app profile, weight and plan settings live in the app's store (window.__fit); the canvas shows this demo.
const FIT = () => (typeof window !== 'undefined' && window.__fit) || null;
// Maße für die Form auf der Übersicht: Größe im Profil, Taille, Hals und Körperfett mit Datum (Maßband, Waage)
const MASS = {
  groesse: { label: 'Größe', unit: ' m', min: 1.4, max: 2.1, step: 0.01, dec: 2, demo: 1.72 },
  taille: { label: 'Taille', unit: ' cm', min: 55, max: 140, step: 0.5, dec: 1, demo: 85, start: 85, info: 'auf Nabelhöhe' },
  hals: { label: 'Hals', unit: ' cm', min: 28, max: 52, step: 0.5, dec: 1, demo: 38, start: 38, info: 'für Körperfett ohne Waage' },
  fett: { label: 'Körperfett', unit: ' %', min: 4, max: 45, step: 0.5, dec: 1, demo: 17, start: 18, info: 'von der Waage' }
};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const F = FIT(), W = F ? F.gewicht() : null, P = F ? F.profil() : null;
    this.state = { editing: false, weight: W && W.length ? W[W.length - 1].kg : 78.4, days: P ? Object.fromEntries(P.tage.map((d) => [d, true])) : { Di: true, Mi: true, Fr: true, So: true }, shift: P ? P.verschieben : true, accent: null, msg: null, medit: null, mval: null };
  }
  renderVals() { return caseFix(this.vals(), this.props.titel); }
  vals() {
    const s = this.state;
    const t = makeTheme('M', 'R7', s.accent || this.props.akzent || 'Lime');
    const p = t.p;
    const fmt = (x) => String(x).replace('.', ',');
    const IH = 40;
    const vals = []; for (let k = 700; k <= 900; k++) vals.push(k / 10);
    const cur = Math.round(s.weight * 10) / 10;
    const idx = Math.max(0, vals.indexOf(cur));
    const F = FIT(), P = F ? F.profil() : null;
    const W = F ? F.gewicht().slice(-8).map((x) => x.kg) : null;
    const wh = W ? (W.length > 1 ? W : [s.weight, s.weight]) : WHIST.slice(0, 7).concat([s.weight]);
    const mn = Math.min.apply(null, wh) - 0.1, mx = Math.max.apply(null, wh) + 0.1;
    const wPts = wh.map((v, i) => (i * 120 / (wh.length - 1)).toFixed(1) + ',' + (36 - (v - mn) / (mx - mn) * 32).toFixed(1)).join(' ');
    const dayCount = DAYS.filter((x) => s.days[x]).length;
    const row = 'display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 52px; padding: 8px 20px; box-sizing: border-box; border-bottom: 1px solid ' + p.line;
    return {
      t,
      backStyle: t.iconBtn + '; justify-self: center',
      centerLabel: 'text-align: center; font-size: 17px; font-weight: 600; text-transform: uppercase',
      scroll: 'flex: 1; overflow-y: auto; scrollbar-width: none; display: flex; flex-direction: column; padding-bottom: 40px',
      acc: p.acc,
      smallMuted: 'font-size: 13px; line-height: 1.4; color: ' + p.muted,
      wNum: 'font-family: ' + p.num + '; font-size: 40px; line-height: 0.9; letter-spacing: -0.03em',
      wUnit: 'font-size: 15px; color: ' + p.muted,
      weightText: fmt(cur.toFixed(1)),
      wPts,
      editing: s.editing,
      toggleEdit: () => { if (s.editing && F) F.gewichtSetzen(s.weight); this.setState({ editing: !s.editing }); },
      editLabel: s.editing ? 'OK' : 'Eintragen',
      editBtn: s.editing ? t.ghost + '; border-color: ' + p.acc + '; background: ' + p.acc + '; color: ' + p.onAcc : t.ghost,
      wheel: {
        ref: (el) => { if (el && !el.__dcInit) { el.__dcInit = true; const y0 = idx * IH; requestAnimationFrame(() => { el.scrollTop = y0; }); } },
        onScroll: (e) => { const i = Math.min(vals.length - 1, Math.max(0, Math.round(e.currentTarget.scrollTop / IH))); if (vals[i] !== cur) this.setState({ weight: vals[i] }); },
        items: vals.map((v, k) => {
          const dd = Math.abs(k - idx);
          return { label: fmt(v.toFixed(1)) + (dd === 0 ? ' kg' : ''), style: 'height: ' + IH + 'px; flex-shrink: 0; scroll-snap-align: center; display: flex; align-items: center; justify-content: center; font-family: ' + p.num + '; font-weight: ' + (dd === 0 ? 600 : 500) + '; font-size: ' + (dd === 0 ? 26 : dd === 1 ? 19 : 16) + 'px; color: ' + (dd === 0 ? p.text : p.muted) + '; opacity: ' + (dd === 0 ? 1 : dd === 1 ? 0.7 : 0.4) };
        })
      },
      wheelBox: 'position: relative; height: 160px; border-radius: ' + p.rs + 'px; overflow: hidden; box-shadow: inset 0 0 0 1px ' + p.idle,
      wheelBand: 'position: absolute; left: 8px; right: 8px; top: 60px; height: 40px; pointer-events: none; border-top: 1px solid ' + p.acc + '; border-bottom: 1px solid ' + p.acc,
      wheelScroll: 'position: relative; height: 160px; overflow-y: auto; scroll-snap-type: y mandatory; scrollbar-width: none; display: flex; flex-direction: column; outline: none; -webkit-mask-image: linear-gradient(transparent, #000 30%, #000 70%, transparent); mask-image: linear-gradient(transparent, #000 30%, #000 70%, transparent)',
      weightTrend: (() => {
        if (!F) return '+0,6 kg in 8 Wochen';
        const all = F.gewicht();
        if (!all.length) return 'Noch kein Eintrag';
        if (all.length === 1) return 'Erster Eintrag';
        const lim = F.key(F.plus(new Date(), -56)), old = all.find((x) => x.d >= lim) || all[0], d = all[all.length - 1].kg - old.kg;
        const wk = Math.max(1, Math.round((F.day(all[all.length - 1].d) - F.day(old.d)) / 6048e5));
        return (d > 0 ? '+' : d < 0 ? '−' : '±') + fmt(Math.abs(d).toFixed(1)) + ' kg in ' + wk + (wk === 1 ? ' Woche' : ' Wochen');
      })(),
      weightAria: F ? 'Gewichtsverlauf der letzten Einträge' : 'Gewicht der letzten 8 Wochen, leicht steigend',
      goalText: P ? P.ziel : 'Muskelaufbau',
      durText: 'ca. ' + (P ? P.dauer : 60) + ' min',
      exclCount: String(P ? P.ausgeschlossen.length : 2),
      hasSync: !!(F && F.syncStatus && F.syncStatus()),
      syncText: F && F.syncStatus ? F.syncStatus() || '' : '',
      syncNow: (e) => { if (e) e.preventDefault(); if (F && F.abgleichen) F.abgleichen().then(() => this.setState({ t: Date.now() })); },
      exportInfo: s.msg && s.msg.k === 'e' ? s.msg.t : 'Datei',
      importInfo: s.msg && s.msg.k === 'i' ? s.msg.t : 'Datei',
      exportData: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (!F) return;
        const name = 'training-' + F.key(new Date()) + '.json';
        const file = new File([F.export()], name, { type: 'application/json' });
        const done = (t) => this.setState({ msg: { k: 'e', t } });
        if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: name }).then(() => done('Gesichert'), () => done('Abgebrochen'));
        else { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove(); done('Gespeichert'); }
      },
      importData: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (!F) return;
        const inp = document.createElement('input');
        inp.type = 'file'; inp.accept = '.json,application/json';
        inp.onchange = () => {
          const f = inp.files && inp.files[0];
          if (!f) return;
          f.text().then((txt) => { const n = F.import(txt); this.setState({ msg: { k: 'i', t: n + (n === 1 ? ' Training' : ' Trainings') } }); }).catch(() => this.setState({ msg: { k: 'i', t: 'Datei passt nicht' } }));
        };
        inp.click();
      },
      mBlock: 'display: flex; flex-direction: column; border-bottom: 1px solid ' + p.line,
      mRow: 'display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 52px; padding: 8px 20px; box-sizing: border-box; border: 0; background: transparent; color: inherit; font-family: inherit; text-align: left; cursor: pointer; width: 100%',
      mRight: 'display: flex; align-items: baseline; gap: 10px',
      mEdit: 'display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 0 20px 14px',
      mOk: t.ghost + '; border-color: ' + p.acc + '; background: ' + p.acc + '; color: ' + p.onAcc,
      mrows: Object.keys(MASS).map((k) => {
        const m = MASS[k], open = s.medit === k;
        let v = null, d = null;
        if (k === 'groesse') v = P ? P.groesse : m.demo;
        else if (F) { const x = F.mass(k); if (x) { v = x.v; d = x.d; } }
        else { v = m.demo; d = '2026-11-28'; }
        let meta = '';
        if (k === 'fett' && F && v == null) { const g = F.fettGeschaetzt(); if (g) { v = g.v; meta = 'geschätzt'; } }
        if (d && !meta) { const days = Math.round((Date.now() - new Date(d + 'T12:00')) / 864e5); meta = days < 1 ? 'heute' : days < 14 ? 'vor ' + days + (days === 1 ? ' Tag' : ' Tagen') : 'vor ' + Math.round(days / 7) + ' Wochen'; }
        if (v == null) meta = m.info || '';
        return {
          label: m.label, open, meta,
          value: v == null ? 'Eintragen' : fmt(Number(v).toFixed(k === 'fett' ? 1 : m.dec).replace(/[.,]0$/, '')) + m.unit,
          pick: () => this.setState(open ? { medit: null } : { medit: k, mval: v == null ? m.start : v })
        };
      }),
      mSave: () => {
        const k = s.medit, v = s.mval;
        if (F && k) { if (k === 'groesse') F.profilSetzen({ groesse: v }); else F.masseSetzen(k, v); }
        this.setState({ medit: null });
      },
      mwheel: (() => {
        const m = MASS[s.medit] || MASS.taille, n = Math.round((m.max - m.min) / m.step);
        const list = []; for (let i = 0; i <= n; i++) list.push(Math.round((m.min + i * m.step) * 100) / 100);
        const curV = s.mval == null ? m.start || m.demo : s.mval;
        const ci = Math.max(0, list.findIndex((x) => Math.abs(x - curV) < m.step / 2));
        return {
          aria: m.label + ' wählen',
          // the block is new when a row opens: scroll once it is in the page, and ignore scroll events until then
          ref: (el) => { if (el && el.__dcFor !== s.medit) { el.__dcFor = s.medit; el.__ready = false; const go = () => { el.scrollTop = ci * IH; }; go(); requestAnimationFrame(() => { go(); el.__ready = true; }); } },
          onScroll: (e) => { if (!e.currentTarget.__ready) return; const i = Math.min(list.length - 1, Math.max(0, Math.round(e.currentTarget.scrollTop / IH))); if (list[i] !== s.mval) this.setState({ mval: list[i] }); },
          items: list.map((v, k) => {
            const dd = Math.abs(k - ci);
            return { label: fmt(v.toFixed(m.dec)) + (dd === 0 ? m.unit : ''), style: 'height: ' + IH + 'px; flex-shrink: 0; scroll-snap-align: center; display: flex; align-items: center; justify-content: center; font-family: ' + p.num + '; font-weight: ' + (dd === 0 ? 600 : 500) + '; font-size: ' + (dd === 0 ? 26 : dd === 1 ? 19 : 16) + 'px; color: ' + (dd === 0 ? p.text : p.muted) + '; opacity: ' + (dd === 0 ? 1 : dd === 1 ? 0.7 : 0.4) };
          })
        };
      })(),
      body: [
        { label: 'Geburtsdatum', value: F ? F.geburtText() : 'März 1992' }
      ],
      groupHead: 'padding: 22px 20px 8px; border-bottom: 1px solid ' + p.line,
      row,
      rowLast: row.replace('; border-bottom: 1px solid ' + p.line, ''),
      rowCol: 'display: flex; flex-direction: column; gap: 10px; padding: 14px 20px; border-bottom: 1px solid ' + p.line,
      linkRow: 'display: grid; grid-template-columns: minmax(0, 1fr) auto 16px; gap: 10px; align-items: center; min-height: 52px; padding: 8px 20px; box-sizing: border-box; text-decoration: none; color: inherit; border-bottom: 1px solid ' + p.line,
      rowLabel: 'font-size: 15px; font-weight: 500',
      rowLabelMuted: 'font-size: 15px; font-weight: 500; color: ' + p.muted,
      rowVal: 'font-family: ' + p.num + '; font-size: 13px; color: ' + p.muted,
      rowValText: 'font-size: 13px; color: ' + p.muted,
      dayCount,
      days: DAYS.map((x) => ({ label: x, on: !!s.days[x], pick: () => { const d = Object.assign({}, s.days, { [x]: !s.days[x] }); this.setState({ days: d }); if (F) F.profilSetzen({ tage: DAYS.filter((k) => d[k]) }); }, style: t.opt(!!s.days[x]) + '; height: 40px; padding: 0; font-size: 13px' })),
      shiftOn: s.shift,
      toggleShift: () => { this.setState({ shift: !s.shift }); if (F) F.profilSetzen({ verschieben: !s.shift }); },
      switchTrack: 'position: relative; flex-shrink: 0; width: 48px; height: 28px; padding: 0; border: 1px solid ' + (s.shift ? p.acc : p.idle) + '; border-radius: ' + p.rs + 'px; background: ' + (s.shift ? p.acc : 'transparent') + '; cursor: pointer',
      switchKnob: 'position: absolute; top: 3px; left: ' + (s.shift ? 23 : 3) + 'px; width: 20px; height: 20px; background: ' + (s.shift ? p.onAcc : p.muted) + '; transition: left 0.15s',
      swatches: [['Lime', '#C5F36B'], ['Mint', '#3EE0B0'], ['Kobalt', '#5B7CFF'], ['Gelb', '#FFD23F'], ['Violett', '#A98BFF'], ['Orange', '#FF6B2C']].map(([n, c]) => ({
        label: n, on: p.acc === c,
        pick: () => { this.setState({ accent: n }); if (window.__setAccent) window.__setAccent(n); },
        style: 'height: 40px; padding: 0; cursor: pointer; background: ' + c + '; border: 0; box-shadow: ' + (p.acc === c ? '0 0 0 2px ' + p.bg + ', 0 0 0 4px ' + p.text : 'none')
      }))
    };
  }
}
Component.prototype.__tpl = function (v) { return html`<div style=${v.t.root}>
  <div style=${v.t.topbar}>
    <a href="R7_Overview.dc.html" aria-label="Zurück zur Übersicht" style=${v.backStyle}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>
    </a>
    <span style=${v.centerLabel}>Einstellungen</span>
    <span></span>
  </div>
  <div style=${v.scroll}>
    <div style=${v.groupHead}><span style=${v.t.label}>Profil</span></div>
    <div style=${v.rowCol}>
      <div style="display: flex; justify-content: space-between; align-items: baseline">
        <span style=${v.rowLabel}>Gewicht</span>
        <span style=${v.smallMuted}>${v.weightTrend}</span>
      </div>
      <div style="display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 16px; align-items: end">
        <span style=${v.wNum}>${v.weightText}<span style=${v.wUnit}> kg</span></span>
        <svg width="100%" height="32" viewBox="0 0 120 40" preserveAspectRatio="none" aria-label=${v.weightAria} role="img"><polyline points=${v.wPts} fill="none" stroke=${v.acc} stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"></polyline></svg>
        <button onClick=${v.toggleEdit} style=${v.editBtn}>${v.editLabel}</button>
      </div>
      ${v.editing ? html`
        <div style=${v.wheelBox}>
          <div style=${v.wheelBand}></div>
          <div ref=${v.wheel.ref} onScroll=${v.wheel.onScroll} tabindex="0" aria-label="Gewicht in Kilogramm wählen" style=${v.wheelScroll}>
            <div style="height: 60px; flex-shrink: 0"></div>
            ${(v.wheel.items || []).map((it) => html`
              <div style=${it.style}>${it.label}</div>
            `)}
            <div style="height: 60px; flex-shrink: 0"></div>
          </div>
        </div>
      ` : null}
    </div>

    ${(v.mrows || []).map((m) => html`
      <div style=${v.mBlock}>
        <button onClick=${m.pick} aria-expanded=${m.open} style=${v.mRow}>
          <span style=${v.rowLabel}>${m.label}</span>
          <span style=${v.mRight}><span style=${v.rowValText}>${m.meta}</span><span style=${v.rowVal}>${m.value}</span></span>
        </button>
        ${m.open ? html`
          <div style=${v.mEdit}>
            <div style=${v.wheelBox}>
              <div style=${v.wheelBand}></div>
              <div ref=${v.mwheel.ref} onScroll=${v.mwheel.onScroll} tabindex="0" aria-label=${v.mwheel.aria} style=${v.wheelScroll}>
                <div style="height: 60px; flex-shrink: 0"></div>
                ${(v.mwheel.items || []).map((it) => html`
                  <div style=${it.style}>${it.label}</div>
                `)}
                <div style="height: 60px; flex-shrink: 0"></div>
              </div>
            </div>
            <button onClick=${v.mSave} style=${v.mOk}>OK</button>
          </div>
        ` : null}
      </div>
    `)}
    ${(v.body || []).map((b) => html`
      <div style=${v.row}>
        <span style=${v.rowLabel}>${b.label}</span>
        <span style=${v.rowVal}>${b.value}</span>
      </div>
    `)}

    <div style=${v.groupHead}><span style=${v.t.label}>Ziel und Plan</span></div>
    <div style=${v.row}>
      <span style=${v.rowLabel}>Ziel</span>
      <span style=${v.rowValText}>${v.goalText}</span>
    </div>
    <div style=${v.rowCol}>
      <div style="display: flex; justify-content: space-between; align-items: baseline">
        <span style=${v.rowLabel}>Trainingstage</span>
        <span style=${v.rowVal}>${v.dayCount} pro Woche</span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px">
        ${(v.days || []).map((d) => html`
          <button onClick=${d.pick} aria-pressed=${d.on} style=${d.style}>${d.label}</button>
        `)}
      </div>
    </div>
    <div style=${v.row}>
      <span style=${v.rowLabel}>Dauer pro Training</span>
      <span style=${v.rowVal}>${v.durText}</span>
    </div>
    <div style=${v.row}>
      <span style=${v.rowLabel}>Automatisch verschieben</span>
      <button role="switch" aria-checked=${v.shiftOn} aria-label="Automatisch verschieben" onClick=${v.toggleShift} style=${v.switchTrack}><span style=${v.switchKnob}></span></button>
    </div>
    <a href="#" style=${v.linkRow}>
      <span style=${v.rowLabel}>Ausgeschlossene Übungen</span>
      <span style=${v.rowVal}>${v.exclCount}</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
    </a>

    <div style=${v.groupHead}><span style=${v.t.label}>App</span></div>
    <div style=${v.rowCol}>
      <span style=${v.rowLabel}>Akzentfarbe</span>
      <div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px">
        ${(v.swatches || []).map((sw) => html`
          <button onClick=${sw.pick} aria-label=${sw.label} aria-pressed=${sw.on} style=${sw.style}></button>
        `)}
      </div>
    </div>
    ${v.hasSync ? html`
      <a href="#" onClick=${v.syncNow} style=${v.linkRow}>
        <span style=${v.rowLabel}>Server</span>
        <span style=${v.rowVal}>${v.syncText}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
      </a>
    ` : null}
    <a href="#" onClick=${v.exportData} style=${v.linkRow}>
      <span style=${v.rowLabel}>Daten sichern</span>
      <span style=${v.rowVal}>${v.exportInfo}</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
    </a>
    <a href="#" onClick=${v.importData} style=${v.linkRow}>
      <span style=${v.rowLabel}>Daten laden</span>
      <span style=${v.rowVal}>${v.importInfo}</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#71717A" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
    </a>
    <div style=${v.rowLast}>
      <span style=${v.rowLabelMuted}>Schritte aus Apple Health</span>
      <span style=${v.t.mutedTag}>Später</span>
    </div>
  </div>
</div>`; };
Component.defaultProps = {"titel": "Titel normal"};
export default Component;
