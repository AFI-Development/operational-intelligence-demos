import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const local = new URL('./Transaction_Intent_Classification_Review.html', import.meta.url);
const repo = new URL('./transaction-intent-classification-review.html', import.meta.url);
const html = fs.readFileSync(fs.existsSync(local) ? local : repo, 'utf8');
const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const context = vm.createContext({});
vm.runInContext(code + ';globalThis.test={CASES,OPTIONS,totals,makeCsv,csvCell}', context);
const { CASES, OPTIONS, totals, makeCsv, csvCell } = context.test;
const reference = Object.fromEntries(CASES.map(c => [c.id, {choice:c.expected, evidence:c.evidence.map(e=>e[0]), note:'Synthetic review'}]));

test('12 distinct fictional cases and 36 distinct source records', ()=>{
  assert.equal(CASES.length,12);
  assert.equal(new Set(CASES.map(c=>c.id)).size,12);
  assert.equal(new Set(CASES.flatMap(c=>c.evidence.map(e=>e[0]))).size,36);
  assert.ok(CASES.every(c=>c.amount>0 && c.evidence.length===3 && OPTIONS[c.expected]));
});
test('authored reference totals and hold exposure', ()=>{
  const t=totals(CASES,reference);
  assert.equal(t.gross,14200);assert.equal(t.reviewed,12);assert.equal(t.matches,12);
  assert.equal(t.holds,3);assert.equal(t.holdValue,1590);
});
test('empty and mismatched selections are counted correctly', ()=>{
  assert.equal(totals(CASES,{}).reviewed,0);
  const first=CASES[0]; const t=totals(CASES,{[first.id]:{choice:'hold',note:'test',evidence:[]}});
  assert.equal(t.matches,0);assert.equal(t.holds,1);assert.equal(t.holdValue,2400);
});
test('CSV limits records and protects formula-leading notes; quotes escaped', ()=>{
  assert.equal(makeCsv(CASES,reference).split('\r\n').length,13);
  assert.equal(makeCsv(CASES,{}).split('\r\n').length,1);
  assert.equal(csvCell('=1+1'),'"\'=1+1"');assert.equal(csvCell('a"b'),'"a""b"');
  assert.equal(csvCell('  @SUM(1,2)'), '"\'  @SUM(1,2)"');
});
