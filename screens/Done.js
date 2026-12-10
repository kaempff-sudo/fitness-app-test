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

const EX = [
  { name: 'Bauchmaschine', value: '3 × 15 · 30 kg', feel: 'Locker' },
  { name: 'Brustpresse', value: '3 × 12 · 52,5 kg', feel: 'Passt', record: 'vorher 12 × 50 kg' },
  { name: 'Latzug', value: '12 · 12 · 10 × 60 kg', feel: 'Am Limit', changed: true },
  { name: 'Schulterdrücken', value: '3 × 10 · 35 kg', feel: 'Passt' },
  { name: 'Rudern am Kabel', value: '3 × 12 · 45 kg', feel: 'Passt' },
  { name: 'Seitheben am Kabel', value: '3 × 15 · 7,5 kg', feel: 'Locker' }
];
// In the phone app the finished exercises come from the running training in the app's store (window.__fit); the canvas shows this demo.
const FIT = () => (typeof window !== 'undefined' && window.__fit) || null;
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { note: false, noteText: '', sauna: false, rounds: 3, mins: 10 };
  }
  renderVals() { return caseFix(this.vals(), this.props.titel); }
  vals() {
    const t = makeTheme('M', 'R7', this.props.akzent ?? 'Lime');
    const p = t.p;
    const cell = (i) => 'display: flex; flex-direction: column; gap: 4px; padding: 14px ' + (i === 2 ? '20px' : '12px') + ' 14px ' + (i === 0 ? '20px' : '12px') + (i < 2 ? '; border-right: 1px solid ' + p.line : '');
    const pending = this.props.sync === 'Offen';
    const CLOUD = 'M7 19h10.5a4 4 0 0 0 .4-7.98A6 6 0 0 0 6.3 10.1 4.5 4.5 0 0 0 7 19z';
    const F = FIT(), L = F ? F.daten().laufend : null;
    const kgT = (k) => String(k).replace('.', ',');
    const now = Date.now();
    const done = L ? L.order.map((id) => Object.assign({ id, u: F.uebungen[id] }, L.ex[id])).filter((x) => x.saetze.length) : null;
    const live = done ? done.map((x) => {
      const sv = x.saetze, same = sv.every((y) => y.wdh === sv[0].wdh && y.kg === sv[0].kg);
      const rec = F.rekord(x.id, sv, L.d);
      return {
        name: x.u.kurz, feel: x.e || '',
        value: same ? sv.length + ' × ' + sv[0].wdh + ' · ' + kgT(sv[0].kg) + ' kg' : sv.map((y) => y.wdh).join(' · ') + ' × ' + kgT(sv[sv.length - 1].kg) + ' kg',
        changed: sv.length !== x.ziel.saetze || sv.some((y) => y.wdh !== x.ziel.wdh || y.kg !== x.ziel.kg),
        record: rec ? 'vorher ' + rec.wdh + ' × ' + kgT(rec.kg) + ' kg' : null,
        vol: sv.reduce((a, y) => a + y.wdh * y.kg, 0) * (x.u.jeHand || x.u.jeSeite ? 2 : 1)
      };
    }) : null;
    const mins = L && L.start ? Math.max(1, Math.round((now - L.start) / 60000)) : 0;
    const d0 = new Date();
    const vol = live ? live.reduce((a, x) => a + x.vol, 0) : 0;
    const recs = live ? live.filter((x) => x.record).length : 0;
    const kg = F && F.gewicht().length ? F.gewicht()[F.gewicht().length - 1].kg : 78;
    return {
      t,
      sync: {
        icon: CLOUD + (pending ? 'M12 16.5v-5M9.5 14L12 11.5 14.5 14' : 'M9.3 14.6l1.9 1.9 3.6-3.8'),
        text: pending ? 'Wird übertragen' : 'Gespeichert',
        style: 'display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; font-size: 13px; color: ' + (pending ? p.acc : p.muted)
      },
      ciOpen: this.props.checkin !== 'Erledigt',
      ciCard: 'display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: center; margin: 18px 20px 0; padding: 16px; text-decoration: none; color: ' + p.text + '; background: ' + p.s1 + '; box-shadow: inset 0 0 0 1px ' + p.line,
      ciTitle: 'font-size: 17px; font-weight: 700',
      ciGo: t.ghost + '; display: inline-flex; align-items: center; border-color: ' + p.acc + '; color: ' + p.acc,
      title: 'margin: 0; font-size: 30px; font-weight: 800; line-height: 1.05; text-transform: uppercase; white-space: nowrap',
      scroll: 'flex: 1; overflow-y: auto; scrollbar-width: none; display: flex; flex-direction: column; padding-bottom: 120px',
      head: 'padding: calc(env(safe-area-inset-top, 20px) + 22px) 20px 18px; display: flex; flex-direction: column; gap: 10px; border-bottom: 1px solid ' + p.line,
      lead: 'font-size: 15px; line-height: 1.45; color: ' + p.muted,
      statRow: 'display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-bottom: 1px solid ' + p.line,
      stats: (live ? [
        { value: '≈ ' + Math.round(5 * kg * mins / 60), label: 'kcal, geschätzt' },
        { value: Math.round(vol).toLocaleString('de-DE'), label: 'kg bewegt' },
        { value: String(recs), label: recs === 1 ? 'neuer Rekord' : 'neue Rekorde' }
      ] : [
        { value: '≈ 410', label: 'kcal, geschätzt' },
        { value: '7.260', label: 'kg bewegt' },
        { value: '1', label: 'neuer Rekord' }
      ]).map((x, i) => Object.assign(x, { style: cell(i) })),
      statNum: 'font-family: ' + p.num + '; font-size: 24px',
      smallMuted: 'font-size: 13px; line-height: 1.4; color: ' + p.muted,
      recordWrap: 'display: flex; flex-direction: column; gap: 8px; align-items: flex-start; padding: 16px 20px; background: ' + p.s1 + '; border-bottom: 1px solid ' + p.line + '; box-shadow: inset 3px 0 0 ' + p.acc,
      recordName: 'font-size: 17px; font-weight: 700; text-transform: uppercase',
      recordVal: 'font-family: ' + p.num + '; font-size: 17px; color: ' + p.acc,
      listHead: 'display: flex; justify-content: space-between; padding: 18px 20px 8px',
      dateLine: L ? F.WDL[d0.getDay()] + ', ' + d0.getDate() + '. ' + F.MON[d0.getMonth()] + ' · ' + mins + ' min' : 'Mittwoch, 9. Dezember · 58 min',
      leadText: L ? L.titel + ' · ' + live.length + (live.length === 1 ? ' Übung' : ' Übungen') : 'Oberkörper · Bauch · 6 Übungen',
      noteVal: this.state.noteText,
      onNote: (e) => this.setState({ noteText: e.currentTarget.value }),
      submit: () => { if (L) F.abschliessen({ notiz: this.state.noteText || '', sauna: this.state.sauna ? { gaenge: this.state.rounds, min: this.state.mins } : null }); },
      rows: (live || EX).map((e, i) => ({
        name: e.name, value: e.value, feel: e.feel, changed: !!e.changed, isRecord: !!e.record, before: e.record || '',
        row: 'display: grid; grid-template-columns: minmax(0, 1fr) auto 64px; gap: 10px; align-items: center; padding: 11px 20px; border-top: 1px solid ' + p.line + (i === EX.length - 1 ? '; border-bottom: 1px solid ' + p.line : ''),
        valStyle: 'font-family: ' + p.num + '; font-size: 13px; color: ' + (e.record ? p.acc : p.muted),
        feelStyle: 'grid-column: 3; text-align: right; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: ' + (e.feel === 'Am Limit' ? p.text : p.muted)
      })),
      exName: 'font-size: 15px; font-weight: 600',
      coachWrap: 'display: flex; gap: 10px; align-items: flex-start; padding: 16px 20px; border-bottom: 1px solid ' + p.line,
      coachText: 'margin: 0; font-size: 15px; line-height: 1.5; color: ' + p.text,
      noteWrap: 'display: flex; flex-direction: column; gap: 8px; padding: 12px 20px 16px',
      noteOpen: this.state.note, noteClosed: !this.state.note,
      openNote: () => this.setState({ note: true }),
      saunaOpen: this.state.sauna, saunaClosed: !this.state.sauna,
      openSauna: () => this.setState({ sauna: true }),
      closeSauna: () => this.setState({ sauna: false }),
      saunaBox: 'display: flex; flex-direction: column; gap: 10px; padding: 14px 16px 16px; background: ' + p.s1 + '; box-shadow: inset 0 0 0 1px ' + p.line,
      saunaGrid: 'display: grid; grid-template-columns: 1fr; gap: 6px',
      rounds: [1, 2, 3, 4].map((n) => ({ label: String(n), on: this.state.rounds === n, style: t.opt(this.state.rounds === n), pick: () => this.setState({ rounds: n }) })),
      mins: [8, 10, 12, 15].map((n) => ({ label: String(n), on: this.state.mins === n, style: t.opt(this.state.mins === n), pick: () => this.setState({ mins: n }) })),
      noteLink: t.link + '; padding: 8px 0; color: ' + p.muted + '; align-self: flex-start',
      noteField: 'width: 100%; box-sizing: border-box; resize: none; padding: 10px 12px; border: 1px solid ' + p.idle + '; border-radius: ' + p.rs + 'px; background: ' + p.s1 + '; color: ' + p.text + '; font-family: inherit; font-size: 15px; line-height: 1.4; outline: none'
    };
  }
}
Component.prototype.__tpl = function (v) { return html`<div style=${v.t.root}>
  <div style=${v.scroll}>
    <div style=${v.head}>
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px">
        <span style=${v.t.label}>${v.dateLine}</span>
        <span style=${v.sync.style}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${v.sync.icon}></path></svg>
          <span>${v.sync.text}</span>
        </span>
      </div>
      <h1 style=${v.title}>Training erledigt.</h1>
      <span style=${v.lead}>${v.leadText}</span>
    </div>

    <div style=${v.statRow}>
      ${(v.stats || []).map((st) => html`
        <div style=${st.style}>
          <span style=${v.statNum}>${st.value}</span>
          <span style=${v.smallMuted}>${st.label}</span>
        </div>
      `)}
    </div>

    <div style=${v.listHead}>
      <span style=${v.t.label}>Übungen</span>
    </div>
    ${(v.rows || []).map((r) => html`
      <div style=${r.row}>
        <div style="display: flex; flex-direction: column; gap: 3px; min-width: 0">
          <span style=${v.exName}>${r.name}</span>
          <span style=${r.valStyle}>${r.value}</span>
          ${r.isRecord ? html`<span style=${v.smallMuted}>${r.before}</span>` : null}
        </div>
        ${r.isRecord ? html`<span style=${v.t.nowTag}>Rekord</span>` : null}
        <span style=${r.feelStyle}>${r.feel}</span>
      </div>
    `)}

    ${v.ciOpen ? html`
      <a href="R7_Checkin.dc.html" style=${v.ciCard}>
        <div style="display: flex; flex-direction: column; gap: 4px; min-width: 0">
          <span style=${v.ciTitle}>Check-in steht noch aus</span>
          <span style=${v.smallMuted}>3 kurze Fragen</span>
        </div>
        <span style=${v.ciGo}>Jetzt</span>
      </a>
    ` : null}

    <div style=${v.noteWrap}>
      ${v.saunaOpen ? html`
        <div style=${v.saunaBox}>
          <div style="display: flex; justify-content: space-between; align-items: center">
            <span style=${v.t.label}>Sauna</span>
            <button onClick=${v.closeSauna} style=${v.noteLink}>Entfernen</button>
          </div>
          <div style=${v.saunaGrid}>
            <span style=${v.smallMuted}>Gänge</span>
            <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px">
              ${(v.rounds || []).map((o) => html`
                <button onClick=${o.pick} aria-pressed=${o.on} style=${o.style}>${o.label}</button>
              `)}
            </div>
            <span style=${v.smallMuted}>Minuten je Gang</span>
            <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px">
              ${(v.mins || []).map((o) => html`
                <button onClick=${o.pick} aria-pressed=${o.on} style=${o.style}>${o.label}</button>
              `)}
            </div>
          </div>
        </div>
      ` : null}
      ${v.noteOpen ? html`
        <span style=${v.t.label}>Notiz</span>
        <textarea rows="3" aria-label="Notiz zum Training" value=${v.noteVal} onInput=${v.onNote} style=${v.noteField}></textarea>
      ` : null}
      <div style="display: flex; gap: 24px">
        ${v.noteClosed ? html`
          <button onClick=${v.openNote} style=${v.noteLink}>+ Notiz</button>
        ` : null}
        ${v.saunaClosed ? html`
          <button onClick=${v.openSauna} style=${v.noteLink}>+ Sauna</button>
        ` : null}
      </div>
    </div>
  </div>

  <div style=${v.t.footer}>
    <a href="R7_Overview.dc.html" onClick=${v.submit} style=${v.t.btn}>
      <span>Absenden</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12L20 4l-6 16-3-7zM11 13l9-9"></path></svg>
    </a>
  </div>
</div>`; };
Component.defaultProps = {"titel": "Titel normal"};
export default Component;
