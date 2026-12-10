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

const ITEMS = {
  w: { name: 'Aufwärmen', short: 'Aufwärmen', muscle: 'Crosstrainer 5 min + Mobilität', icon: 'warm', label: 'Crosstrainer' },
  e1: { name: 'Crunch an der Bauchmaschine', short: 'Bauchmaschine', muscle: 'Bauch gerade · Bauch schräg', icon: 'abs', label: 'Bauchmaschine', isNew: true },
  e2: { name: 'Brustpresse', short: 'Brustpresse', muscle: 'Brust · Trizeps', icon: 'press', label: 'Brustpresse' },
  e3: { name: 'Latzug', short: 'Latzug', muscle: 'Rücken breit · Bizeps', icon: 'lat', label: 'Latzug' },
  e4: { name: 'Schulterdrücken an der Maschine', short: 'Schulterdrücken', muscle: 'Schulter vorn · Trizeps', icon: 'shoulder', label: 'Schulterpresse' },
  e5: { name: 'Rudern am Kabel', short: 'Rudern', muscle: 'Rücken Mitte · hintere Schulter', icon: 'row', label: 'Kabelzug' },
  e6: { name: 'Seitheben am Kabel', short: 'Seitheben', muscle: 'Schulter seitlich', icon: 'cable', label: 'Kabelzug' }
};
// In the phone app today's plan comes from the app's store (window.__fit); the canvas shows this demo.
const FIT = () => (typeof window !== 'undefined' && window.__fit) || null;
const itemOf = (id, P) => {
  if (id === 'w' || !P) return ITEMS[id];
  const u = FIT().uebungen[id], z = P.ex[id].ziel;
  return { name: u.name, short: u.kurz, muscle: u.linie, icon: u.icon, label: u.geraet, isNew: z.grund === 'neu' };
};
const ICONS = {
  db: 'M8 24h32M10 17v14M15 15v18M33 15v18M38 17v14',
  legext: 'M36 40V8M32 10h8v14h-8zM8 40h20M17 40v-9M10 31h14M11 31V15M24 31l11-6M33 25l3 4',
  warm: 'M10 40h28M18 40l5-12M30 40l-5-12M21 28h6M24 28V16M24 12a2 2 0 1 0 0.01 0M16 20l8-4 8 4',
  bench: 'M8 40h32M15 40l4-10M33 40l-3-10M12 31l22-13M28 10h12M28 7v6M40 7v6',
  press: 'M38 40V8M34 10h8v14h-8zM10 40h16M18 40v-9M12 31h12M12 31l-2-15M10 18h18',
  shoulder: 'M38 40V8M34 10h8v14h-8zM10 40h16M18 40v-8M12 32h12M12 32V14M8 9v8M20 9v8M8 13h12',
  cable: 'M12 40V8h24v32M24 8v3M22 13a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M24 15v13M20 28h8M8 40h32',
  cable2: 'M12 40V8h24v32M24 8v3M22 13a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M24 15v11M21 26l3 4 3-4M8 40h32',
  dip: 'M12 40V18M36 40V18M12 18h9M27 18h9M8 40h8M32 40h8M16 30h16',
  abs: 'M38 40V8M34 10h8v14h-8zM8 40h18M17 40v-9M11 31h12M12 31c0-7 2-12 7-15M16 18h12M19 9a2.5 2.5 0 1 0 0.01 0M8 26h6',
  lat: 'M38 40V8M34 10h8v14h-8zM10 40h16M18 40v-9M12 31h12M13 31V17M15 10a2.5 2.5 0 1 0 0.01 0M5 6h18M13 18l-6-12M13 18l8-12',
  row: 'M38 40V8M34 10h8v14h-8zM6 40h22M14 40v-6M10 34h10M12 34l4-16M16 12a2.5 2.5 0 1 0 0.01 0M16 22h10M26 22h8'
};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const P = FIT() ? FIT().plan() : null;
    this.state = { order: P ? ['w'].concat(P.order) : ['w', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6'], reorder: false, coachOpen: false, dragId: null, dragDy: 0 };
    this.demoPause = props && props.pause === 'Läuft' ? Date.now() + 38000 : 0;
  }
  // a pause between sets keeps running while you look at the plan: shown in the top bar
  pauseInfo(now) {
    const pb = Number(this.props.pauseBis || this.demoPause || 0);
    if (!pb || now - pb > 10 * 60000) return null;
    const over = now >= pb;
    const sec = over ? Math.floor((now - pb) / 1000) : Math.ceil((pb - now) / 1000);
    return { over, text: (over ? 'Pause vorbei +' : 'Pause ') + Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0') };
  }
  componentDidMount() { this.__tick = setInterval(() => { if (this.pauseInfo(Date.now())) this.setState({ clockNow: Date.now() }); }, 500); }
  componentWillUnmount() { clearInterval(this.__tick); }
  move(id, dir) {
    const o = this.state.order.slice();
    const i = o.indexOf(id), j = i + dir;
    if (j < 1 || j >= o.length) return;
    o[i] = o[j]; o[j] = id;
    this.setState({ order: o });
  }
  startDrag(id, e) {
    if (e.preventDefault) e.preventDefault();
    const el = e.currentTarget;
    try { el.setPointerCapture(e.pointerId); } catch (err) {}
    const row = el.closest ? el.closest('[data-row]') : null;
    this.drag = { id, y: e.clientY, h: row ? row.offsetHeight : 84 };
    this.setState({ dragId: id, dragDy: 0 });
  }
  moveDrag(id, e) {
    const d = this.drag;
    if (!d || d.id !== id) return;
    let dy = e.clientY - d.y;
    const o = this.state.order, i = o.indexOf(id);
    if (dy > d.h * 0.55 && i < o.length - 1) { this.move(id, 1); d.y += d.h; dy -= d.h; }
    else if (dy < -d.h * 0.55 && i > 1) { this.move(id, -1); d.y -= d.h; dy += d.h; }
    const lim = d.h * 0.6;
    if (i === o.length - 1 && dy > lim) dy = lim;
    if (i === 1 && dy < -lim) dy = -lim;
    this.setState({ dragDy: dy });
  }
  endDrag() {
    this.drag = null;
    this.setState({ dragId: null, dragDy: 0 });
    if (FIT()) FIT().reihenfolge(this.state.order.filter((id) => id !== 'w'));
  }
  renderVals() { return caseFix(this.vals(), this.props.titel); }
  vals() {
    const pause = this.pauseInfo(Date.now());
    const t = makeTheme('M', 'R7', this.props.akzent ?? 'Lime');
    const p = t.p, s = this.state;
    const P = FIT() ? FIT().plan() : null;
    const done = { w: true };
    if (P) P.order.forEach((id) => { if (P.ex[id].fertig) done[id] = true; });
    const order = s.order;
    const nDone = order.filter((id) => done[id]).length;
    const cur = order.find((id) => !done[id]);
    const ci = order.indexOf(cur);
    const last = order.length - 1;
    const hrefOf = (id) => P && id !== 'w' ? t.prefix + 'Detail.dc.html?u=' + P.order.indexOf(id) : t.prefix + 'Detail.dc.html';
    const detailHref = cur ? hrefOf(cur) : t.prefix + 'Done.dc.html';
    const rows = order.map((id, i) => {
      const it = itemOf(id, P);
      const isDone = !!done[id], isNow = id === cur;
      const content = t.A
        ? 'display: flex; align-items: center; gap: 12px; padding: 10px 12px 10px 10px; margin-bottom: 8px; background: ' + p.s1 + '; border-radius: 18px; text-decoration: none; color: inherit; min-width: 0' + (isNow ? '; box-shadow: inset 0 0 0 1.5px ' + p.acc : '') + (s.dragId === id ? '; background: ' + p.s2 : '')
        : 'display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid ' + (t.C ? '#3A3A3A' : p.line) + '; text-decoration: none; color: inherit; min-width: 0';
      return {
        name: it.name, muscle: it.muscle, icon: ICONS[it.icon], iconLabel: 'Miniatur: ' + it.label,
        iconStroke: isNow ? p.acc : (isDone ? p.muted : p.text),
        done: isDone, isNow, isNew: !!it.isNew, hasTag: isDone || isNow || !!it.isNew,
        href: s.reorder ? '#' : id === 'w' && P ? '#' : hrefOf(id),
        rowStyle: 'display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 6px; padding: 0 ' + (t.A ? '16px' : '20px') + ' 0 ' + (t.A ? '16px' : '20px') + (s.dragId === id ? '; position: relative; z-index: 3; transform: translateY(' + Math.round(s.dragDy) + 'px); background: ' + (t.A ? 'transparent' : p.s2) + '; box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55)' + (t.A ? '' : ', inset 0 0 0 1px ' + p.acc) : ''),
        content,
        nameStyle: 'hyphens: auto; overflow-wrap: anywhere; font-size: 17px; line-height: 1.25; font-weight: ' + p.w + '; color: ' + (isDone ? p.muted : (isNow && !t.A ? p.acc : p.text)),
        movable: s.reorder && id !== 'w',
        moveBox: 'display: flex; align-items: center; padding-left: 4px' + (t.A ? '; margin-bottom: 8px' : '; border-bottom: 1px solid ' + (t.C ? '#3A3A3A' : p.line)),
        pdown: (e) => this.startDrag(id, e),
        pmove: (e) => this.moveDrag(id, e),
        pup: () => this.endDrag(),
        key: (e) => { if (e.key === 'ArrowUp') { e.preventDefault(); this.move(id, -1); } else if (e.key === 'ArrowDown') { e.preventDefault(); this.move(id, 1); } },
        dragLabel: it.short + ' verschieben. Ziehen oder Pfeiltasten nutzen.'
      };
    });
    return {
      t: Object.assign({}, t, { noIcons: !t.icons }),
      coachIcon: this.props.coachIcon !== 'Ohne',
      backStyle: t.iconBtn + '; justify-self: center',
      centerText: pause ? pause.text : 'Heute',
      centerLabel: 'text-align: center; ' + t.label + (pause ? '; color: ' + p.acc + '; font-family: ' + p.num + '; letter-spacing: 0; text-transform: none; font-size: 13px' : ''),
      scroll: 'flex: 1; overflow-y: auto; scrollbar-width: none; display: flex; flex-direction: column; padding-bottom: 120px',
      pct: String(Math.round(nDone / order.length * 100)),
      donutAria: Math.round(nDone / order.length * 100) + ' Prozent erledigt',
      donutTrack: p.s2, donutColor: p.acc,
      donutDash: (2 * Math.PI * 28 * nDone / order.length).toFixed(1) + ' ' + (2 * Math.PI * 28).toFixed(1),
      donutText: 'position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-family: ' + p.num + '; font-size: 15px; font-weight: 600',
      donutUnit: 'font-size: 11px; color: ' + p.muted + '; margin-left: 1px',
      rows,
      reorder: s.reorder, notReorder: !s.reorder,
      reorderLabel: s.reorder ? 'Bearbeiten beenden' : 'Reihenfolge bearbeiten',
      editBtn: 'height: 44px; min-width: 44px; display: inline-flex; align-items: center; justify-content: flex-start; padding: 0 6px 0 3px; margin: -14px 0; border: 0; background: transparent; cursor: pointer; color: ' + (s.reorder ? p.acc : p.muted),
      doneLabel: 'font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: ' + p.acc,
      headStyle: 'padding: 16px 20px; display: flex; justify-content: space-between; align-items: center; gap: 16px',
      titleStyle: 'margin: 0; font-size: 24px; font-weight: 800; line-height: 1.08; text-transform: uppercase; letter-spacing: -0.005em',
      endRow: 'display: flex; justify-content: center; padding: 18px 20px 0',
      endLink: 'font-size: 13px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: ' + p.muted + '; text-decoration: underline; text-underline-offset: 3px; padding: 10px 0',
      toggleReorder: () => this.setState({ reorder: !s.reorder }),
      doneText: nDone + ' von ' + order.length + ' erledigt',
      nextShort: cur ? itemOf(cur, P).short : 'Abschluss',
      planTitle: P ? P.titel : 'Oberkörper · Bauch',
      planMeta: P ? 'Aufwärmen + ' + P.order.length + ' Übungen · ca. ' + FIT().profil().dauer + ' min' : 'Aufwärmen + 6 Übungen · ca. 60 min',
      planCoach: P ? (() => {
        const g = P.order.map((id) => P.ex[id].ziel.grund);
        const nNeu = g.filter((x) => x === 'neu').length, nUp = g.filter((x) => x === 'mehr' || x === 'wdh').length;
        if (nNeu === g.length) return 'Die Gewichte sind geschätzt. Pass sie nach dem ersten Satz unter „Anpassen“ an, ab dann plant die App mit deinen Werten.';
        const neuN = P.order.filter((id) => P.ex[id].ziel.grund === 'neu').map((id) => FIT().uebungen[id].kurz);
        return (nUp ? 'Bei ' + (nUp === 1 ? 'einer Übung' : nUp + ' Übungen') + ' geht es heute nach oben.' : 'Heute gleiche Gewichte wie letztes Mal, Ziel sind saubere Sätze.') + (neuN.length ? ' Neu: ' + neuN.join(', ') + '.' : '');
      })() : 'Neu ist die Bauchmaschine. Dein Rumpf stand drei Wochen still, deshalb kommt sie an den Anfang. Die Beine haben heute Pause.',
      detailHref,
      edgeTrack: 'position: absolute; left: ' + (t.A ? 5 : 0) + 'px; top: ' + (t.A ? 4 : 0) + 'px; bottom: ' + (t.A ? 12 : 0) + 'px; width: ' + (t.A ? 3 : 2) + 'px; border-radius: 2px; background: ' + (t.A ? p.s2 : p.idle) + '; z-index: 1',
      edgeFill: 'width: 100%; border-radius: 2px; background: ' + p.acc + '; height: ' + ((ci + 0.5) / order.length * 100).toFixed(1) + '%',
      listHead: 'display: flex; justify-content: space-between; align-items: center; padding: 16px 20px 8px',
      hintStyle: 'margin: 0 20px 12px; font-size: 13px; line-height: 1.4; color: ' + p.muted,
      muscleStyle: 'font-size: 13px; color: ' + p.muted,
      handleStyle: 'width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border: 0; background: transparent; color: ' + p.muted + '; cursor: grab; touch-action: none; padding: 0',
      moveBtn: 'width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: ' + (t.A ? 12 : t.p.rs) + 'px; border: ' + (t.A ? '0' : '1px solid ' + p.idle) + '; background: ' + (t.A ? p.s2 : 'transparent') + '; color: ' + p.text + '; cursor: pointer'
    };
  }
}
Component.prototype.__tpl = function (v) { return html`<div style=${v.t.root}>
  <div style=${v.t.topbar}>
    <a href="R7_Overview.dc.html" aria-label="Zurück zur Übersicht" style=${v.backStyle}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>
    </a>
    <span role="timer" aria-live="off" style=${v.centerLabel}>${v.centerText}</span>
    <span></span>
  </div>
  <div style=${v.scroll}>
    <div style=${v.headStyle}>
      <div style="display: flex; flex-direction: column; gap: 4px; min-width: 0">
        <h1 style=${v.titleStyle}>${v.planTitle}</h1>
        <span style=${v.t.meta}>${v.planMeta}</span>
      </div>
      <div role="img" aria-label=${v.donutAria} style="position: relative; width: 68px; height: 68px; flex-shrink: 0">
        <svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true">
          <circle cx="34" cy="34" r="28" fill="none" stroke=${v.donutTrack} stroke-width="7"></circle>
          <circle cx="34" cy="34" r="28" fill="none" stroke=${v.donutColor} stroke-width="7" stroke-dasharray=${v.donutDash} transform="rotate(-90 34 34)"></circle>
        </svg>
        <span style=${v.donutText}>${v.pct}<span style=${v.donutUnit}>%</span></span>
      </div>
    </div>

    <div style=${v.t.cbWrap}>
      <div style=${v.t.cbBubble}>
        <span style=${v.t.cbTail}></span>
        <span style=${v.t.cbByRow}>${v.coachIcon ? html`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${v.t.coachD}></path></svg>` : null}<span style=${v.t.cbBy}>Coach</span></span>
        <p style=${v.t.cbText}>${v.planCoach}</p>
      </div>
    </div>

    <div style=${v.listHead}>
      <div style="display: flex; align-items: center; gap: 2px">
        <span style=${v.t.label}>Ablauf</span>
        <button onClick=${v.toggleReorder} aria-label=${v.reorderLabel} aria-pressed=${v.reorder} style=${v.editBtn}>
          ${v.notReorder ? html`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4zM13.5 6.5l4 4"></path></svg>` : null}
          ${v.reorder ? html`<span style=${v.doneLabel}>Fertig</span>` : null}
        </button>
      </div>
    </div>
    ${v.reorder ? html`
      <div style=${v.hintStyle}>Halte die drei Striche gedrückt und zieh die Übung an ihren Platz. Das Aufwärmen bleibt am Anfang.</div>
    ` : null}

    <div style="position: relative; display: flex; flex-direction: column">
      <div aria-hidden="true" style=${v.edgeTrack}><div style=${v.edgeFill}></div></div>
      ${(v.rows || []).map((r) => html`
        <div data-row="1" style=${r.rowStyle}>
          <a href=${r.href} style=${r.content}>
            <div style=${v.t.thumb}>
              <svg width="36" height="36" viewBox="0 0 48 48" fill="none" stroke=${r.iconStroke} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label=${r.iconLabel}><path d=${r.icon}></path></svg>
            </div>
            <div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px">
              ${r.hasTag ? html`
                <div style="display: flex; gap: 6px">
                  ${r.isNow ? html`<span style=${v.t.nowTag}>Jetzt</span>` : null}
                  ${r.isNew ? html`<span style=${v.t.newTag}>Neu</span>` : null}
                  ${r.done ? html`<span style=${v.t.mutedTag}>Erledigt</span>` : null}
                </div>
              ` : null}
              <span style=${r.nameStyle}>${r.name}</span>
              <span style=${v.muscleStyle}>${r.muscle}</span>
            </div>
            ${v.notReorder ? html`
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#71717A" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
            ` : null}
          </a>
          ${r.movable ? html`
            <div style=${r.moveBox}>
              <button onPointerDown=${r.pdown} onPointerMove=${r.pmove} onPointerUp=${r.pup} onPointerCancel=${r.pup} onKeyDown=${r.key} aria-label=${r.dragLabel} style=${v.handleStyle}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 8h14M5 12h14M5 16h14"></path></svg>
              </button>
            </div>
          ` : null}
        </div>
      `)}
    </div>
    <div style=${v.endRow}>
      <a href="R7_Done.dc.html" style=${v.endLink}>Training beenden</a>
    </div>
  </div>

  <div style=${v.t.footer}>
    <a href=${v.detailHref} style=${v.t.btn}>
      <span>Weiter: ${v.nextShort}</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
    </a>
  </div>
</div>`; };
Component.defaultProps = {"titel": "Titel normal", "coachIcon": "Mit"};
export default Component;
