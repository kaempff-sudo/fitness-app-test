// Übungsbibliothek und Startplan. Animationen: 4×4-Sprites (16 Posen) aus fünf Blickwinkeln, Look C.
// gruppen: Muskelgruppen der Körperkarte, h = Hauptmuskel, n = hilft mit.
const sp = (id) => [0, 1, 2, 3, 4].map((v) => 'assets/ex/' + id + '-v' + v + '.webp');

export const UEBUNGEN = {
  chest: {
    info: 'Du drückst die Griffe vor der Brust nach vorn. Rücken und Kopf bleiben an der Lehne, die Brust macht die Arbeit.',
    name: 'Brustpresse', kurz: 'Brustpresse', geraet: 'Brustpresse', icon: 'press', linie: 'Brust · Trizeps',
    haupt: 'Großer Brustmuskel', neben: 'Trizeps', gruppen: { ch: 'h', tri: 'n', sh: 'n' },
    phasen: ['Start', 'Drücken · ausatmen', 'Halten', 'Zurück · einatmen'],
    aria: 'Brustpresse: die Arme drücken die Griffe nach vorn, Brust rot markiert',
    start: { saetze: 3, wdh: 12, kg: 50, pause: 90 }, schritt: 2.5, wdhMax: 15,
    howto: [
      ['Einstellen.', 'Sitz so einstellen, dass die Griffe auf Höhe der mittleren Brust sind. Rücken und Kopf an der Lehne, Füße fest am Boden.'],
      ['Drücken.', 'Ausatmen und die Griffe in etwa 1 Sekunde nach vorn drücken, bis die Arme fast gestreckt sind. Die Ellbogen nicht durchdrücken.'],
      ['Halten.', 'Kurz die Brust anspannen. Die Schultern bleiben unten und hinten an der Lehne.'],
      ['Zurück.', 'Einatmen und in 2 bis 3 Sekunden zurückführen, bis die Hände etwa auf Brusthöhe sind. Das Gewicht nicht ablegen.']
    ]
  },
  lat: {
    info: 'Du ziehst die Stange von oben zur Brust. Der Rücken zieht, die Arme sind nur die Haken.',
    name: 'Latzug', kurz: 'Latzug', geraet: 'Latzug', icon: 'lat', linie: 'Rücken breit · Bizeps',
    haupt: 'Breiter Rückenmuskel', neben: 'Bizeps', gruppen: { la: 'h', ub: 'n', bi: 'n' },
    phasen: ['Start', 'Ziehen · ausatmen', 'Halten', 'Zurück · einatmen'],
    aria: 'Latzug: die Stange wird zur oberen Brust gezogen, breiter Rückenmuskel rot markiert',
    start: { saetze: 3, wdh: 12, kg: 55, pause: 90 }, schritt: 2.5, wdhMax: 15,
    howto: [
      ['Einstellen.', 'Knie unter die Polster klemmen. Die Stange etwas weiter als schulterbreit greifen, den Oberkörper leicht nach hinten neigen.'],
      ['Ziehen.', 'Ausatmen und die Stange zur oberen Brust ziehen. Die Ellbogen zeigen nach unten, die Schulterblätter gehen nach unten und zusammen.'],
      ['Halten.', 'Unten kurz halten. Nicht mit dem Oberkörper nach hinten schwingen.'],
      ['Zurück.', 'Einatmen und die Arme in 2 bis 3 Sekunden nach oben strecken, bis der Rücken lang wird.']
    ]
  },
  press: {
    info: 'Du drückst die Hanteln von den Schultern über den Kopf. Der Rücken bleibt an der Lehne, der Bauch ist fest.',
    name: 'Schulterdrücken mit Kurzhanteln', kurz: 'Schulterdrücken', geraet: 'Kurzhanteln', icon: 'shoulder', linie: 'Schulter vorn · Trizeps',
    haupt: 'Vorderer Schultermuskel', neben: 'Trizeps', gruppen: { sh: 'h', tri: 'n' }, jeHand: true,
    phasen: ['Start', 'Drücken · ausatmen', 'Halten', 'Senken · einatmen'],
    aria: 'Schulterdrücken: die Hanteln werden über den Kopf gedrückt, Schulter rot markiert',
    start: { saetze: 3, wdh: 10, kg: 14, pause: 90 }, schritt: 2, wdhMax: 12,
    howto: [
      ['Einstellen.', 'Lehne fast senkrecht stellen. Die Hanteln auf Schulterhöhe, Handflächen nach vorn, Unterarme senkrecht. Das Gewicht gilt je Hand.'],
      ['Drücken.', 'Ausatmen und die Hanteln über dem Kopf nach oben drücken, bis die Arme fast gestreckt sind.'],
      ['Halten.', 'Oben kurz halten. Der Rücken bleibt an der Lehne, kein Hohlkreuz.'],
      ['Senken.', 'Einatmen und die Hanteln in 2 bis 3 Sekunden zurück auf Schulterhöhe senken.']
    ]
  },
  row: {
    info: 'Du ziehst den Griff im Sitzen zum Bauch. Der Oberkörper bleibt ruhig, die Schulterblätter arbeiten.',
    name: 'Rudern sitzend am Kabel', kurz: 'Rudern', geraet: 'Kabelzug', icon: 'row', linie: 'Rücken Mitte · hintere Schulter',
    haupt: 'Mittlerer Rücken', neben: 'Bizeps, hintere Schulter', gruppen: { ub: 'h', la: 'h', bi: 'n', sh: 'n' },
    phasen: ['Start', 'Ziehen · ausatmen', 'Halten', 'Zurück · einatmen'],
    aria: 'Rudern: der Griff wird zum Bauch gezogen, Rücken rot markiert',
    start: { saetze: 3, wdh: 12, kg: 45, pause: 90 }, schritt: 2.5, wdhMax: 15,
    howto: [
      ['Einstellen.', 'Füße an die Fußstützen, Knie leicht gebeugt. Den Griff mit gestreckten Armen fassen, Oberkörper aufrecht.'],
      ['Ziehen.', 'Ausatmen und den Griff zum Bauch ziehen. Die Ellbogen bleiben nah am Körper, die Schulterblätter gehen zusammen.'],
      ['Halten.', 'Kurz halten, die Brust bleibt offen. Nicht nach hinten lehnen.'],
      ['Zurück.', 'Einatmen und die Arme in 2 bis 3 Sekunden nach vorn strecken, ohne den Rücken rund zu machen.']
    ]
  },
  lateral: {
    info: 'Du hebst die Hanteln seitlich bis auf Schulterhöhe. Langsam und ohne Schwung, die Schultern bleiben tief.',
    name: 'Seitheben mit Kurzhanteln', kurz: 'Seitheben', geraet: 'Kurzhanteln', icon: 'db', linie: 'Schulter seitlich',
    haupt: 'Seitlicher Schultermuskel', neben: 'Trapez', gruppen: { sh: 'h', tr: 'n' }, jeHand: true,
    phasen: ['Start', 'Heben · ausatmen', 'Halten', 'Senken · einatmen'],
    aria: 'Seitheben: die Arme werden seitlich bis Schulterhöhe gehoben, Schulter rot markiert',
    start: { saetze: 3, wdh: 15, kg: 6, pause: 60 }, schritt: 1, wdhMax: 20,
    howto: [
      ['Einstellen.', 'Aufrecht stehen, Füße hüftbreit. Die Hanteln neben dem Körper, Ellbogen leicht gebeugt. Das Gewicht gilt je Hand.'],
      ['Heben.', 'Ausatmen und die Arme seitlich bis auf Schulterhöhe heben. Die Ellbogen führen die Bewegung.'],
      ['Halten.', 'Oben kurz halten. Die Schultern nicht zu den Ohren ziehen.'],
      ['Senken.', 'Einatmen und in 2 bis 3 Sekunden langsam senken. Kein Schwung aus dem Oberkörper.']
    ]
  },
  crunch: {
    info: 'Du rollst den Oberkörper gegen das Gewicht nach vorn ein. Das Becken bleibt auf dem Sitz, die Arme halten nur die Rolle.',
    name: 'Crunch an der Bauchmaschine', kurz: 'Bauchmaschine', geraet: 'Bauchmaschine', icon: 'abs', linie: 'Bauch gerade · Bauch schräg',
    haupt: 'Gerader Bauchmuskel', neben: 'Schräge Bauchmuskeln', gruppen: { ab: 'h', ob: 'n' },
    phasen: ['Start', 'Einrollen · ausatmen', 'Halten', 'Zurück · einatmen'],
    aria: 'Crunch: der Oberkörper rollt an der Bauchmaschine nach vorn ein, Bauchmuskeln rot markiert',
    start: { saetze: 3, wdh: 15, kg: 30, pause: 60 }, schritt: 2.5, wdhMax: 20,
    howto: [
      ['Einstellen.', 'Sitz so hoch stellen, dass die Rolle auf der oberen Brust liegt. Füße unter die Fußrolle, Rücken an die Lehne.'],
      ['Einrollen.', 'Ausatmen und das Brustbein Richtung Becken ziehen, in etwa 1 Sekunde. Nicht mit den Armen drücken und keinen Schwung holen.'],
      ['Halten.', 'Unten eine Sekunde fest anspannen. Der Po bleibt auf dem Sitz, der Kopf folgt einfach der Bewegung.'],
      ['Zurück.', 'Einatmen und in 2 bis 3 Sekunden langsam aufrichten. Das Gewicht kurz vor dem Aufsetzen wieder abfangen.']
    ]
  },
  legext: {
    info: 'Du streckst im Sitzen die Beine gegen die Rolle. Nur das Knie bewegt sich, der Po bleibt auf dem Sitz.',
    name: 'Beinstrecker', kurz: 'Beinstrecker', geraet: 'Beinstrecker', icon: 'legext', linie: 'Oberschenkel vorn',
    haupt: 'Vorderer Oberschenkel', neben: '', gruppen: { qu: 'h' },
    phasen: ['Start', 'Strecken · ausatmen', 'Halten', 'Zurück · einatmen'],
    aria: 'Beinstrecker: die Beine werden gestreckt, vorderer Oberschenkel rot markiert',
    start: { saetze: 3, wdh: 12, kg: 40, pause: 60 }, schritt: 2.5, wdhMax: 15,
    howto: [
      ['Einstellen.', 'Lehne so stellen, dass die Knie auf Höhe der Drehachse sind. Die Rolle liegt vorn auf dem Unterschenkel, knapp über dem Fuß.'],
      ['Strecken.', 'Ausatmen und die Beine in etwa 1 Sekunde strecken. Mit den Händen an den Griffen festhalten.'],
      ['Halten.', 'Oben kurz den Oberschenkel anspannen. Der Po bleibt auf dem Sitz.'],
      ['Zurück.', 'Einatmen und in 2 bis 3 Sekunden beugen. Das Gewicht kurz vor dem Aufsetzen abfangen.']
    ]
  },
  fly: {
    info: 'Du führst die Griffe in einem weiten Bogen vor der Brust zusammen. Die Arme bleiben leicht gebeugt, wie beim Umarmen.',
    name: 'Kabel-Crossover', kurz: 'Crossover', geraet: 'Kabelzug', icon: 'cable2', linie: 'Brust · Schulter vorn',
    haupt: 'Großer Brustmuskel', neben: 'Vordere Schulter', gruppen: { ch: 'h', sh: 'n' }, jeSeite: true,
    phasen: ['Start', 'Zusammenführen · ausatmen', 'Halten', 'Zurück · einatmen'],
    aria: 'Kabel-Crossover: die Griffe werden vor der Brust zusammengeführt, Brust rot markiert',
    start: { saetze: 3, wdh: 12, kg: 12.5, pause: 60 }, schritt: 2.5, wdhMax: 15,
    howto: [
      ['Einstellen.', 'Die Rollen etwa auf Schulterhöhe stellen. Mittig stehen, ein Fuß leicht vor, Oberkörper etwas nach vorn. Das Gewicht gilt je Seite.'],
      ['Zusammenführen.', 'Ausatmen und die Griffe in einem Bogen vor der Brust zusammenführen. Die Ellbogen bleiben leicht gebeugt.'],
      ['Halten.', 'Kurz die Brust anspannen. Die Schultern bleiben unten.'],
      ['Zurück.', 'Einatmen und die Arme in 2 bis 3 Sekunden öffnen, bis ein leichter Zug in der Brust kommt.']
    ]
  },
  facepull: {
    info: 'Du ziehst das Seil zum Gesicht und öffnest dabei die Arme. Das stärkt die hintere Schulter und hält die Schultern gerade.',
    name: 'Face Pull am Seil', kurz: 'Face Pull', geraet: 'Kabelzug', icon: 'cable', linie: 'Hintere Schulter · oberer Rücken',
    haupt: 'Hintere Schulter', neben: 'Oberer Rücken', gruppen: { sh: 'h', ub: 'n', tr: 'n' },
    phasen: ['Start', 'Ziehen · ausatmen', 'Halten', 'Zurück · einatmen'],
    aria: 'Face Pull: das Seil wird zum Gesicht gezogen, hintere Schulter rot markiert',
    start: { saetze: 3, wdh: 15, kg: 20, pause: 60 }, schritt: 2.5, wdhMax: 20,
    howto: [
      ['Einstellen.', 'Die Rolle etwa auf Kopfhöhe stellen und das Seil mit beiden Händen greifen. Einen Schritt zurückgehen.'],
      ['Ziehen.', 'Ausatmen und das Seil zum Gesicht ziehen. Die Ellbogen gehen hoch und nach außen, die Hände enden neben den Ohren.'],
      ['Halten.', 'Kurz die Schulterblätter zusammendrücken.'],
      ['Zurück.', 'Einatmen und die Arme in 2 bis 3 Sekunden nach vorn strecken.']
    ]
  },
  curl: {
    info: 'Du beugst die Arme mit den Hanteln zur Schulter. Die Ellbogen bleiben an der Seite, der Oberkörper ist ruhig.',
    name: 'Bizeps-Curl mit Kurzhanteln', kurz: 'Bizeps-Curl', geraet: 'Kurzhanteln', icon: 'db', linie: 'Bizeps · Unterarm',
    haupt: 'Bizeps', neben: 'Unterarm', gruppen: { bi: 'h', fa: 'n' }, jeHand: true,
    phasen: ['Start', 'Beugen · ausatmen', 'Halten', 'Senken · einatmen'],
    aria: 'Bizeps-Curl: die Hanteln werden zur Schulter gebeugt, Bizeps rot markiert',
    start: { saetze: 3, wdh: 12, kg: 10, pause: 60 }, schritt: 1, wdhMax: 15,
    howto: [
      ['Einstellen.', 'Aufrecht stehen, die Hanteln neben dem Körper, Handflächen nach vorn. Das Gewicht gilt je Hand.'],
      ['Beugen.', 'Ausatmen und die Hanteln zur Schulter beugen. Die Ellbogen bleiben an der Seite.'],
      ['Halten.', 'Oben kurz anspannen. Die Handgelenke bleiben gerade.'],
      ['Senken.', 'Einatmen und in 2 bis 3 Sekunden senken, bis die Arme fast gestreckt sind. Kein Schwung.']
    ]
  },
  pushdown: {
    info: 'Du drückst das Seil nach unten, bis die Arme gestreckt sind. Nur die Unterarme bewegen sich.',
    name: 'Trizepsdrücken am Seil', kurz: 'Trizepsdrücken', geraet: 'Kabelzug', icon: 'cable2', linie: 'Trizeps',
    haupt: 'Trizeps', neben: '', gruppen: { tri: 'h' },
    phasen: ['Start', 'Strecken · ausatmen', 'Halten', 'Zurück · einatmen'],
    aria: 'Trizepsdrücken: das Seil wird nach unten gedrückt, Trizeps rot markiert',
    start: { saetze: 3, wdh: 12, kg: 22.5, pause: 60 }, schritt: 2.5, wdhMax: 15,
    howto: [
      ['Einstellen.', 'Die Rolle ganz oben, das Seil greifen. Aufrecht stehen, Oberkörper leicht nach vorn, die Ellbogen an der Seite.'],
      ['Strecken.', 'Ausatmen und das Seil nach unten drücken, bis die Arme gestreckt sind. Unten die Enden leicht auseinanderziehen.'],
      ['Halten.', 'Kurz den Trizeps anspannen. Die Ellbogen bleiben still.'],
      ['Zurück.', 'Einatmen und in 2 bis 3 Sekunden zurück, bis die Unterarme etwa waagerecht sind.']
    ]
  }
};
Object.keys(UEBUNGEN).forEach((id) => { UEBUNGEN[id].id = id; UEBUNGEN[id].sprites = sp(id); });

export const AUFWAERMEN = { name: 'Aufwärmen', kurz: 'Aufwärmen', linie: 'Laufband oder Crosstrainer 5 min + Mobilität', icon: 'warm', geraet: 'Cardio' };

// Startplan: zwei Einheiten im Wechsel an den Trainingstagen
export const EINHEITEN = [
  { typ: 'A', titel: 'Oberkörper · Bauch', ex: ['chest', 'lat', 'press', 'row', 'lateral', 'crunch'] },
  { typ: 'B', titel: 'Beine · Arme', ex: ['legext', 'fly', 'facepull', 'curl', 'pushdown', 'crunch'] }
];
