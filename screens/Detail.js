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

const SPRITE = 'assets/crunch-c-v2.webp';
// final look C animation (transparent, 16 poses in a 4x4 sheet) from five camera angles (about 16 degrees apart); index 2 is the default view
const VIEWS = ['assets/crunch-c-v0.webp', 'assets/crunch-c-v1.webp', SPRITE, 'assets/crunch-c-v3.webp', 'assets/crunch-c-v4.webp'];
const HINT_ICONS = {
  Pfeife: 'M8.5 8.5H22V13h-7.69A6 6 0 1 1 8.5 8.5zM8.5 13a1.5 1.5 0 1 0 0.01 0M4.3 10.2L2 8',
  Trainer: 'M7 11.5a4 4 0 0 0 8 0M6.5 11.2a4.5 4.5 0 0 1 9 0zM15.5 11.2H20M4 21c.8-3 3.6-4.8 7-4.8s6.2 1.8 7 4.8',
  Klemmbrett: 'M9 3.5h6v3H9zM9 5H5.5v15.5h13V5H15M8.5 11h7M8.5 15h5',
  Megafon: 'M3 10v4h3.5L14 18.5v-13L6.5 10zM17.5 9a4 4 0 0 1 0 6M6.5 14l1 5h2.5l-1-4.5',
  Sprechblase: 'M8.5 8a3 3 0 1 0 0.01 0M2.5 20c.7-3.4 3-5.5 6-5.5s5.3 2.1 6 5.5M15 3.5h6.5v5H18l-2 2v-2h-1z',
  Monogramm: 'M16.5 8A6 6 0 1 0 16.5 16'
};
const SETS = 3, REPS = 15, KG = 30;
// In the phone app the exercise, its target and the logged sets come from the app's store (window.__fit); the canvas shows this demo.
const FIT = () => (typeof window !== 'undefined' && window.__fit) || null;
// rest time belongs to the exercise (set by the coach or fixed per exercise)
const REST = 60;
const HINT_TEXT = 'Ersetzt ab heute die Seitstütze. Das Startgewicht ist bewusst leicht, damit du erst die Bewegung lernst.';
const HOWTO = [
  { n: '1', lead: 'Einstellen.', text: 'Sitz so hoch stellen, dass die Rolle auf der oberen Brust liegt. Füße unter die Fußrolle, Rücken an die Lehne.' },
  { n: '2', lead: 'Einrollen.', text: 'Ausatmen und das Brustbein Richtung Becken ziehen, in etwa 1 Sekunde. Nicht mit den Armen drücken und keinen Schwung holen.' },
  { n: '3', lead: 'Halten.', text: 'Unten eine Sekunde fest anspannen. Der Po bleibt auf dem Sitz, der Kopf folgt einfach der Bewegung.' },
  { n: '4', lead: 'Zurück.', text: 'Einatmen und in 2 bis 3 Sekunden langsam aufrichten. Das Gewicht kurz vor dem Aufsetzen wieder abfangen.' }
];
const EASE = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const SEQ = [], PH = [];
for (let i = 0; i < 5; i++) { SEQ.push(0); PH.push(0); }
for (let i = 1; i <= 12; i++) { SEQ.push(Math.round(15 * EASE(i / 12))); PH.push(1); }
for (let i = 0; i < 6; i++) { SEQ.push(15); PH.push(2); }
for (let i = 1; i <= 16; i++) { SEQ.push(Math.round(15 * (1 - EASE(i / 16)))); PH.push(3); }
const PHASES = ['Start', 'Einrollen · ausatmen', 'Halten', 'Zurück · einatmen'];
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const demo = props && props.pause;
    const demoRest = demo === 'Ja' || demo === 'Überzogen';
    const X = FIT() ? FIT().uebung(props && props.u != null ? Number(props.u) : null) : null;
    this.state = Object.assign({
      tick: 0, playing: false, logged: false, feel: null, view: 2, rotating: false,
      hintOpen: !(props && props.hinweis === 'Nein'),
      setsDone: demoRest ? 1 : 0,
      restEnd: demo === 'Ja' ? Date.now() + 42000 : demo === 'Überzogen' ? Date.now() - 12000 : 0, restTotal: REST, now: Date.now()
    }, X ? { setsDone: X.saetze.length, logged: X.fertig, restEnd: X.fertig ? 0 : X.pauseBis, restTotal: X.ziel.pause, feel: X.e } : {});
  }
  ex() { return FIT() ? FIT().uebung(this.props.u != null ? Number(this.props.u) : null) : null; }
  update(patch) {
    this.setState(patch);
  }
  componentDidMount() {
    this.timer = setInterval(() => {
      if (this.state.playing) this.setState({ tick: (this.state.tick + 1) % SEQ.length });
    }, 90);
    this.clock = setInterval(() => {
      if (!this.state.restEnd) return;
      // after the planned rest the clock keeps running (shown as +m:ss) until the next set starts
      this.setState({ now: Date.now() });
    }, 250);
  }
  componentWillUnmount() {
    clearInterval(this.timer);
    clearInterval(this.clock);
  }
  renderVals() { return caseFix(this.vals(), this.props.titel); }
  vals() {
    const t = makeTheme('M', 'R7', this.props.akzent ?? 'Lime');
    const p = t.p, s = this.state;
    const f = SEQ[s.tick], ph = PH[s.tick];
    const col = f % 4, row = Math.floor(f / 4);
    const resting = !s.logged && !!s.restEnd;
    const over = resting && s.now >= s.restEnd;
    const left = resting ? (over ? Math.floor((s.now - s.restEnd) / 1000) : Math.ceil((s.restEnd - s.now) / 1000)) : 0;
    const mmss = (over ? '+' : '') + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
    const hs = ['Streifen', 'Sprechblase', 'Banner'].indexOf(this.props.stil || 'Sprechblase');
    const hv = { strip: hs <= 0, bubble: hs === 1, banner: hs === 2 };
    const X = this.ex(), F = FIT();
    const Z = X ? X.ziel : { saetze: SETS, wdh: REPS, kg: KG, pause: REST };
    const kgT = (k) => String(k).replace('.', ',');
    const views = X ? X.u.sprites : VIEWS, phases = X ? X.u.phasen : PHASES;
    const setNo = Math.min(Z.saetze, s.setsDone + 1);
    const stats = [
      { label: 'Sätze', value: String(Z.saetze), unit: '' },
      { label: 'Wdh.', value: String(Z.wdh), unit: '' },
      { label: 'Gewicht', value: kgT(Z.kg), unit: ' kg' },
      { label: 'Pause', value: String(Z.pause), unit: ' s' }
    ].map((x, i) => Object.assign(x, {
      style: 'padding: 12px ' + (i === 3 ? '20px' : '12px') + ' 12px ' + (i === 0 ? '20px' : '12px') + '; display: flex; flex-direction: column; gap: 6px; min-width: 0' + (i < 3 ? '; border-right: 1px solid ' + p.line : '')
    }));
    const doneSet = () => {
      const n = s.setsDone + 1;
      if (F) F.satz(X.i, { wdh: Z.wdh, kg: Z.kg });
      if (n >= Z.saetze) { this.update({ setsDone: Z.saetze, logged: true, playing: false, restEnd: 0 }); if (F) F.fertig(X.i, true); }
      else { const end = Date.now() + Z.pause * 1000; this.update({ setsDone: n, playing: false, restEnd: end, restTotal: Z.pause, now: Date.now() }); if (F) F.pause(X.i, end); }
    };
    const logged = X ? X.saetze : [];
    const same = logged.length && logged.every((x) => x.wdh === logged[0].wdh && x.kg === logged[0].kg);
    const loggedSum = !X ? '3 × 15 · 30 kg' : !logged.length ? '' : same ? logged.length + ' × ' + logged[0].wdh + ' · ' + kgT(logged[0].kg) + ' kg' : logged.map((x) => x.wdh).join(' · ') + ' × ' + kgT(logged[logged.length - 1].kg) + ' kg';
    const nextEx = X && X.i < X.n - 1 ? F.uebung(X.i + 1) : null;
    const verb = phases[1].split(' ')[0].toLowerCase();
    return {
      t,
      coachIcon: this.props.coachIcon !== 'Ohne',
      hbByRow: t.cbByRow,
      planHref: t.prefix + 'Plan.dc.html',
      logHref: t.prefix + 'Log.dc.html',
      backStyle: t.iconBtn + '; justify-self: center',
      centerLabel: 'text-align: center; ' + t.label,
      scroll: 'flex: 1; overflow-y: auto; scrollbar-width: none; display: flex; flex-direction: column; padding: 0 0 ' + (s.logged ? 210 : resting ? 190 : 150) + 'px',
      titleWrap: 'display: flex; flex-direction: column; gap: 8px; padding: 16px 20px',
      titleStyle: 'margin: 0; font-size: 24px; font-weight: 800; line-height: 1.08; text-transform: uppercase; letter-spacing: -0.005em',
      hasHint: this.props.hinweis !== 'Nein' && (!X || !!X.hinweis),
      hintOpen: this.props.hinweis !== 'Nein' && (!X || !!X.hinweis) && s.hintOpen,
      toggleHint: () => this.setState({ hintOpen: !s.hintOpen }),
      hintIcon: HINT_ICONS[this.props.symbol] || HINT_ICONS.Sprechblase,
      hintText: X ? X.hinweis : HINT_TEXT,
      exCount: 'Übung ' + (X ? X.i + 1 : 1) + ' von ' + (X ? X.n : 6),
      exTitle: X ? X.u.name : 'Crunch an der Bauchmaschine',
      exInfo: X ? X.u.info : 'Du rollst den Oberkörper gegen das Gewicht nach vorn ein. Das Becken bleibt auf dem Sitz, die Arme halten nur die Rolle.',
      exMain: X ? X.u.haupt : 'Gerader Bauchmuskel',
      exSec: X ? X.u.neben : 'Schräge Bauchmuskeln',
      hasSec: X ? !!X.u.neben : true,
      tempoText: X ? '1 s ' + verb + ' · 1 s halten · 3 s zurück' : '1 s ein · 1 s halten · 3 s zurück',
      segGrid: 'display: grid; grid-template-columns: repeat(' + Z.saetze + ', minmax(0, 1fr)); gap: 3px',
      loggedSum,
      nextHref: !X ? t.prefix + 'Plan.dc.html' : nextEx ? t.prefix + 'Detail.dc.html?u=' + (X.i + 1) : t.prefix + 'Plan.dc.html',
      nextText: !X ? 'Weiter: Brustpresse' : nextEx ? 'Weiter: ' + nextEx.u.kurz : 'Zum Tagesplan',
      hv,
      hintBtn: 'width: 44px; height: 44px; margin-top: -6px; display: flex; align-items: center; justify-content: center; padding: 0; cursor: pointer; border: 1px solid ' + p.acc + '; ' + (s.hintOpen ? 'background: ' + p.acc + '; color: ' + p.onAcc : 'background: transparent; color: ' + p.acc),
      legendItem: 'display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: ' + p.muted,
      dotMain: 'width: 10px; height: 10px; background: #FF4A26',
      dotSec: 'width: 10px; height: 10px; background: #FFB19A',
      stage: 'position: relative; flex-shrink: 0; overflow: hidden; display: flex; align-items: center; justify-content: center; height: 392px; background: ' + p.s1,
      grid: 'position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px); background-size: 24px 24px',
      figure: 'position: relative; width: 372px; height: 372px; margin-top: 10px; background-image: url(' + views[Math.min(s.view, views.length - 1)] + '); touch-action: ' + (s.rotating ? 'pan-y' : 'auto') + '; cursor: ' + (s.rotating ? 'grab' : 'default') + '; background-repeat: no-repeat; background-size: 400% 400%; background-position: ' + (col * 100 / 3).toFixed(3) + '% ' + (row * 100 / 3).toFixed(3) + '%',
      phaseStyle: 'position: absolute; left: 20px; top: 14px; ' + t.label + '; color: ' + p.text,
      phaseLabel: phases[ph],
      playing: s.playing, notPlaying: !s.playing,
      playAria: s.playing ? 'Animation pausieren' : 'Animation abspielen',
      togglePlay: () => this.setState({ playing: !s.playing }),
      figureAria: '3D-Animation: ' + (X ? X.u.aria.replace(/^[^:]*: /, '') : 'Oberkörper rollt an der Bauchmaschine nach vorn ein, Bauchmuskeln rot markiert') + '. Ansicht ' + (s.view + 1) + ' von ' + views.length,
      rotating: s.rotating,
      toggleRotate: () => this.setState({ rotating: !s.rotating }),
      rotDown: (e) => { if (!this.state.rotating) return; this.rot = { x: e.clientX, v: this.state.view }; if (e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId); },
      rotMove: (e) => {
        if (!this.rot) return;
        const v = Math.max(0, Math.min(views.length - 1, this.rot.v - Math.round((e.clientX - this.rot.x) / 45)));
        if (v !== this.state.view) this.setState({ view: v });
      },
      rotUp: () => { this.rot = null; },
      rotBtn: 'position: absolute; left: 16px; bottom: 14px; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; padding: 0; cursor: pointer; border-radius: ' + p.rs + 'px; ' + (s.rotating ? 'color: ' + p.onAcc + '; background: ' + p.acc + '; border: 1px solid ' + p.acc : 'color: ' + p.text + '; background: ' + p.bg + '; border: 1px solid ' + p.idle),
      playBtn: 'position: absolute; right: 16px; bottom: 14px; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; padding: 0; cursor: pointer; color: ' + p.text + '; border: 1px solid ' + p.idle + '; border-radius: ' + p.rs + 'px; background: ' + p.bg,
      repTrack: 'position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgba(255,255,255,0.08)',
      repFill: 'height: 100%; background: ' + p.acc + '; width: ' + Math.round((s.tick + 1) / SEQ.length * 100) + '%',
      tempoRow: 'display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 12px 20px; border-top: 1px solid ' + p.line,
      tempoVal: t.num + '; font-size: 13px',
      statGrid: 'display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-bottom: 1px solid ' + p.line + '; border-top: 1px solid ' + p.line,
      stats,
      statNum: t.num + '; font-size: 24px; line-height: 1.05; white-space: nowrap',
      statUnit: 'font-size: 13px; font-weight: 500; color: ' + p.muted,
      hintPanel: 'display: grid; grid-template-columns: 22px minmax(0, 1fr); gap: 14px; align-items: stretch; padding-right: 20px; background: ' + p.s1 + '; border-bottom: 1px solid ' + p.line,
      hintStrip: 'writing-mode: vertical-rl; transform: rotate(180deg); display: flex; align-items: center; justify-content: center; background: ' + p.acc + '; color: ' + p.onAcc + '; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase',
      coachText: 'margin: 0; padding: 14px 0; font-size: 15px; line-height: 1.45; color: ' + p.text,
      hbWrap: 'padding: 18px 20px 16px 26px; border-bottom: 1px solid ' + p.line,
      hbBubble: 'position: relative; display: flex; flex-direction: column; gap: 4px; padding: 12px 16px 14px; background: ' + p.s2 + '; box-shadow: inset 0 0 0 1px ' + p.idle,
      hbTail: 'position: absolute; left: -7px; top: 16px; width: 12px; height: 12px; background: ' + p.s2 + '; border-left: 1px solid ' + p.idle + '; border-bottom: 1px solid ' + p.idle + '; transform: rotate(45deg)',
      hbBy: 'position: relative; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ' + p.acc,
      hbText: 'position: relative; margin: 0; font-size: 15px; line-height: 1.45; color: ' + p.text,
      hnWrap: 'display: flex; flex-direction: column; gap: 8px; padding: 14px 20px 16px; background: ' + p.acc + '; color: ' + p.onAcc,
      hnLabel: 'font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase',
      hnText: 'margin: 0; font-size: 15px; line-height: 1.45; font-weight: 500',
      descWrap: 'display: flex; flex-direction: column; gap: 12px; padding: 16px 20px 6px',
      stepsHead: t.label,
      howto: X ? X.u.howto.map((h, k) => ({ n: String(k + 1), lead: h[0], text: h[1] })) : HOWTO,
      lead: 'font-weight: 700; color: ' + p.text,
      bullet: t.num + '; font-size: 15px; color: ' + p.acc + '; padding-top: 2px',

      logged: s.logged, notLogged: !s.logged,
      working: !s.logged && !resting, resting,
      setSegs: Array.from({ length: Z.saetze }, (x, i) => i).map((i) => ({ style: 'height: 3px; background: ' + (i < s.setsDone ? p.acc : i === s.setsDone ? p.text : p.s2) })),
      doneSet,
      doneBtn: t.btn + '; text-align: left',
      doneSub: 'font-family: ' + p.num + '; font-size: 13px; font-weight: 500; letter-spacing: 0; text-transform: none; opacity: 0.75',
      doneSubText: 'Satz ' + setNo + ' · ' + Z.wdh + ' × ' + kgT(Z.kg) + ' kg',
      adjustBtn: t.ghost + '; height: 56px; display: flex; align-items: center; justify-content: center; text-decoration: none; padding: 0 18px',
      nextSet: 'font-family: ' + p.num + '; font-size: 13px; color: ' + p.muted,
      nextSetText: 'Gleich: Satz ' + setNo + ' · ' + Z.wdh + ' × ' + kgT(Z.kg) + ' kg',
      restText: mmss,
      restLabelText: over ? 'Pause vorbei' : 'Pause',
      restLabel: t.label + (over ? '; color: ' + p.acc : ''),
      restNum: 'font-family: ' + p.num + '; font-size: 40px; line-height: 1; letter-spacing: -0.03em; color: ' + (over ? p.acc : p.text),
      skipRest: () => { this.update({ restEnd: 0 }); if (F) F.pause(X.i, 0); },
      restGo: t.btn + '; width: auto; min-width: 150px; gap: 14px',
      restTrack: 'height: 3px; background: ' + p.s2,
      restFill: 'height: 100%; background: ' + p.acc + '; width: ' + (resting && !over ? Math.round(left / s.restTotal * 100) : 0) + '%; transition: width 0.25s linear',
      undo: () => { this.update({ logged: false, feel: null, setsDone: 0, restEnd: 0 }); if (F) F.zuruecksetzen(X.i); },
      checkBox: 'width: 22px; height: 22px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: ' + p.acc + '; color: ' + p.onAcc,
      loggedText: t.num + '; font-size: 15px',
      smallLink: t.link + '; padding: 6px 0',
      feelLabel: t.label + '; padding-right: 6px',
      feelOpts: ['Locker', 'Passt', 'Am Limit'].map((l) => ({ label: l, on: s.feel === l, style: t.opt(s.feel === l) + '; height: 44px; font-size: 13px', pick: () => { const v = s.feel === l ? null : l; this.setState({ feel: v }); if (F) F.gefuehl(X.i, v); } }))
    };
  }
}
Component.prototype.__tpl = function (v) { return html`<div style=${v.t.root}>
  <div style=${v.t.topbar}>
    <a href=${v.planHref} aria-label="Zurück zum Tagesplan" style=${v.backStyle}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>
    </a>
    <span style=${v.centerLabel}>${v.exCount}</span>
    <a href="#" aria-label="Übung tauschen" style=${v.backStyle}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h14l-3-3M20 16H6l3 3"></path></svg>
    </a>
  </div>

  <div style=${v.scroll}>
    <div style=${v.titleWrap}>
      <div style="display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: start">
        <h1 style=${v.titleStyle}>${v.exTitle}</h1>
        ${v.hasHint ? html`
          <button onClick=${v.toggleHint} aria-expanded=${v.hintOpen} aria-label="Hinweis vom Coach" style=${v.hintBtn}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${v.hintIcon}></path></svg>
          </button>
        ` : null}
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 4px 14px">
        <span style=${v.legendItem}><span style=${v.dotMain}></span>${v.exMain}</span>
        ${v.hasSec ? html`<span style=${v.legendItem}><span style=${v.dotSec}></span>${v.exSec}</span>` : null}
      </div>
    </div>

    <div style=${v.stage}>
      <div style=${v.grid}></div>
      <div role="img" aria-label=${v.figureAria} onPointerDown=${v.rotDown} onPointerMove=${v.rotMove} onPointerUp=${v.rotUp} onPointerCancel=${v.rotUp} style=${v.figure}></div>
      <button onClick=${v.toggleRotate} aria-label="Ansicht drehen" aria-pressed=${v.rotating} style=${v.rotBtn}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12c0-2.2 4-4 9-4s9 1.8 9 4-4 4-9 4M8.5 13.5L11.5 16l-3 2.5M12 3v4M12 17v4"></path></svg>
      </button>
      ${v.playing ? html`<span style=${v.phaseStyle}>${v.phaseLabel}</span>` : null}
      <button onClick=${v.togglePlay} aria-label=${v.playAria} style=${v.playBtn}>
        ${v.playing ? html`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"></path></svg>` : null}
        ${v.notPlaying ? html`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 4.5v15l12-7.5z"></path></svg>` : null}
      </button>
      <div style=${v.repTrack}><div style=${v.repFill}></div></div>
    </div>

    <div style=${v.tempoRow}>
      <span style=${v.t.label}>Tempo</span>
      <span style=${v.tempoVal}>${v.tempoText}</span>
    </div>

    <div style=${v.statGrid}>
      ${(v.stats || []).map((s) => html`
        <div style=${s.style}>
          <span style=${v.t.label}>${s.label}</span>
          <span style=${v.statNum}>${s.value}<span style=${v.statUnit}>${s.unit}</span></span>
        </div>
      `)}
    </div>

    ${v.hintOpen ? html`
      ${v.hv.strip ? html`
        <div style=${v.hintPanel}>
          <span style=${v.hintStrip}>Coach</span>
          <p style=${v.coachText}>${v.hintText}</p>
        </div>
      ` : null}
      ${v.hv.bubble ? html`
        <div style=${v.hbWrap}>
          <div style=${v.hbBubble}>
            <span style=${v.hbTail}></span>
            <span style=${v.hbByRow}>${v.coachIcon ? html`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${v.t.coachD}></path></svg>` : null}<span style=${v.hbBy}>Coach</span></span>
            <p style=${v.hbText}>${v.hintText}</p>
          </div>
        </div>
      ` : null}
      ${v.hv.banner ? html`
        <div style=${v.hnWrap}>
          <div style="display: flex; align-items: center; gap: 8px">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${v.hintIcon}></path></svg>
            <span style=${v.hnLabel}>Coach</span>
          </div>
          <p style=${v.hnText}>${v.hintText}</p>
        </div>
      ` : null}
    ` : null}

    <div style=${v.descWrap}>
      <span style=${v.stepsHead}>Ausführung im Detail</span>
      <p style=${v.t.body}>${v.exInfo}</p>
      <div style="display: flex; flex-direction: column; gap: 14px; padding: 0 0 8px">
        ${(v.howto || []).map((it) => html`
          <div style="display: grid; grid-template-columns: 28px 1fr; gap: 8px; align-items: start">
            <span style=${v.bullet}>${it.n}</span>
            <p style=${v.t.body}><b style=${v.lead}>${it.lead}</b> ${it.text}</p>
          </div>
        `)}
      </div>
    </div>
  </div>

  <div style=${v.t.footer}>
    ${v.notLogged ? html`
      <div style="display: flex; flex-direction: column; gap: 10px">
        <div style=${v.segGrid}>
          ${(v.setSegs || []).map((sg) => html`
            <span style=${sg.style}></span>
          `)}
        </div>
        ${v.working ? html`
          <div style="display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px">
            <button onClick=${v.doneSet} style=${v.doneBtn}>
              <span style="display: flex; flex-direction: column; align-items: flex-start; gap: 2px">
                <span>Erledigt</span>
                <span style=${v.doneSub}>${v.doneSubText}</span>
              </span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg>
            </button>
            <a href=${v.logHref} style=${v.adjustBtn}>Anpassen</a>
          </div>
        ` : null}
        ${v.resting ? html`
          <div style="display: flex; flex-direction: column; gap: 8px">
            <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px">
              <span style=${v.restLabel}>${v.restLabelText}</span>
              <span style=${v.nextSet}>${v.nextSetText}</span>
            </div>
            <div style="display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-items: center">
              <span role="timer" aria-live="off" style=${v.restNum}>${v.restText}</span>
              <button onClick=${v.skipRest} style=${v.restGo}><span>Weiter</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
            </div>
            <div style=${v.restTrack}><div style=${v.restFill}></div></div>
          </div>
        ` : null}
      </div>
    ` : null}
    ${v.logged ? html`
      <div style="display: flex; flex-direction: column; gap: 12px">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px">
          <div style="display: flex; align-items: center; gap: 10px; min-width: 0">
            <span style=${v.checkBox}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg></span>
            <span style=${v.loggedText}>${v.loggedSum}</span>
          </div>
          <button onClick=${v.undo} style=${v.smallLink}>Rückgängig</button>
        </div>
        <div style="display: grid; grid-template-columns: auto repeat(3, minmax(0, 1fr)); gap: 6px; align-items: center">
          <span style=${v.feelLabel}>Gefühl</span>
          ${(v.feelOpts || []).map((o) => html`
            <button onClick=${o.pick} aria-pressed=${o.on} style=${o.style}>${o.label}</button>
          `)}
        </div>
        <a href=${v.nextHref} style=${v.t.btn}>
          <span>${v.nextText}</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
        </a>
      </div>
    ` : null}
  </div>
</div>`; };
Component.defaultProps = {"titel": "Titel normal", "stil": "Sprechblase", "symbol": "Sprechblase", "coachIcon": "Mit"};
export default Component;
