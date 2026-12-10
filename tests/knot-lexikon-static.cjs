/* Schutztest: Knotenkarten bleiben erhalten, Detailansichten enthalten keine Medienvorschau. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '..', 'js', 'knot-lexikon.js'), 'utf8');
const detailStart = source.indexOf('function detail(knot) {');
const detailEnd = source.indexOf('function route(', detailStart);
const detail = detailStart >= 0 && detailEnd > detailStart ? source.slice(detailStart, detailEnd) : '';

assert.ok(detail, 'Detailansicht nicht gefunden');
assert.equal((source.match(/\['(?:Grundknoten|Haken & Köder|Schnüre verbinden|Geflochtene & Vorfächer|Schlaufen & Montagen|Spezialknoten)'/g) || []).length, 6,
  'Die sechs Knotenkategorien müssen erhalten bleiben');
assert.match(source, /<strong>\$\{esc\(k\.name\)\}<\/strong><small>\$\{esc\(k\.use\)\}<\/small>/,
  'Karten müssen Knotennamen und Einsatzzweck enthalten');
assert.match(detail, /palomarknoten-schrittfolge\.png/,
  'Das gelieferte Bild muss beim Palomarknoten angezeigt werden');
assert.doesNotMatch(detail, /palomarOverview\(knot\)|player\(knot\)|mount\(/,
  'Die Detailansicht darf keine Abspielvorschau oder Schrittbilder einbinden');

console.log('OK: 6 Kategorien mit Knotenkarten; Detailansichten ohne Vorschau und Schrittbilder.');
