import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { ATTRS, compareRound } from '../rules.mjs';

const source = await readFile(new URL('../cards.js', import.meta.url), 'utf8');
const { CARDS } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
const byId = new Map(CARDS.map(card => [card.id, card]));

test('pain follows typical presentation and systemic involvement is presented first', () => {
  assert.equal(CARDS.length, 62);
  assert.ok(CARDS.every(card => [0, 1].includes(card.stats.dor)));
  assert.equal(byId.get('lp_erosivo').stats.dor, 1);
  assert.equal(byId.get('mucocele').stats.dor, 0);
  assert.equal(byId.get('lipoma').stats.dor, 0);
  assert.equal(ATTRS[0].key, 'sistemico');
  assert.equal(ATTRS.at(-1).key, 'dor');
});

test('systemic involvement is worth three points when present', () => {
  assert.ok(CARDS.every(card => [0, 3].includes(card.stats.sistemico)));
  assert.equal(byId.get('lupus').stats.sistemico, 3);
  assert.equal(byId.get('lp_erosivo').stats.sistemico, 0);
  assert.match(ATTRS[0].hint, /0 or 3/);
});

test('systemic involvement wins when the chosen pain attribute ties', () => {
  const result = compareRound(byId.get('mucocele'), byId.get('lupus'), 'dor');
  assert.equal(result.v1, 0);
  assert.equal(result.v2, 0);
  assert.equal(result.winner, -1);
  assert.equal(result.usedSystemicTieBreak, true);
});

test('a higher chosen attribute wins before systemic involvement is considered', () => {
  const result = compareRound(byId.get('ameloblastoma'), byId.get('sialoadenite'), 'complexo');
  assert.equal(result.winner, 1);
  assert.equal(result.usedSystemicTieBreak, false);
});

test('a tie remains a tie when systemic involvement also matches', () => {
  const result = compareRound(byId.get('mucocele'), byId.get('estomatite_protetica'), 'dor');
  assert.equal(result.winner, 0);
  assert.equal(result.usedSystemicTieBreak, false);
});

test('systemic attribute ties do not gain a hidden pain bonus', () => {
  const result = compareRound(byId.get('lipoma'), byId.get('lp_erosivo'), 'sistemico');
  assert.equal(result.winner, 0);
});

test('all card comparisons are symmetric and do not change card data', () => {
  const before = JSON.stringify(CARDS);
  for (const a of CARDS) for (const b of CARDS) for (const { key } of ATTRS) {
    assert.equal(compareRound(a, b, key).winner + compareRound(b, a, key).winner, 0);
  }
  assert.equal(JSON.stringify(CARDS), before);
});

const multiplayerSource = await readFile(new URL('../mp.js', import.meta.url), 'utf8');
const revealSource = multiplayerSource.slice(
  multiplayerSource.indexOf('async function reveal(){'),
  multiplayerSource.indexOf('async function nextRound(){'),
);

async function revealRoom(p1Card, p2Card, extras = true) {
  const room = {
    phase: 'chosen', chosenAttr: 'dor', turn: 'p1', status: 'playing',
    p1: { name: 'Alice', deck: [p1Card, ...(extras ? ['lipoma'] : [])], wins: 2 },
    p2: { name: 'Bob', deck: [p2Card, ...(extras ? ['hemangioma'] : [])], wins: 3 },
  };
  let update;
  const ctx = {
    db: {}, currentRoomId: 'TEST', cardById: byId, compareRound,
    doc: () => 'room-ref',
    runTransaction: async (_db, callback) => callback({
      get: async () => ({ data: () => room }),
      update: (_ref, fields) => { update = JSON.parse(JSON.stringify(fields)); },
    }),
  };
  vm.runInNewContext(revealSource + '\nthis.runReveal = reveal;', ctx);
  await ctx.runReveal();
  return update;
}

test('multiplayer reveal awards tied cards and the turn to either systemic winner', async () => {
  for (const p1Wins of [true, false]) {
    const first = p1Wins ? 'lupus' : 'mucocele';
    const second = p1Wins ? 'mucocele' : 'lupus';
    const update = await revealRoom(first, second);
    const winner = p1Wins ? 'p1' : 'p2';
    const loser = p1Wins ? 'p2' : 'p1';
    assert.equal(update[`${winner}.deck`].length, 3);
    assert.equal(update[`${loser}.deck`].length, 1);
    assert.equal(update[`${winner}.wins`], p1Wins ? 3 : 4);
    assert.equal(update[`${loser}.wins`], p1Wins ? 3 : 2);
    assert.equal(update.turn, winner);
    assert.match(update.lastResult, /won on systemic involvement/);
    assert.equal(update.lastReveal.p1CardId, first);
    assert.equal(update.lastReveal.p2CardId, second);
    assert.equal(update.phase, 'resolved');
  }
});

test('a full tie rotates both decks and alternates the turn', async () => {
  const update = await revealRoom('mucocele', 'estomatite_protetica');
  assert.deepEqual(update['p1.deck'], ['lipoma', 'mucocele']);
  assert.deepEqual(update['p2.deck'], ['hemangioma', 'estomatite_protetica']);
  assert.equal(update['p1.wins'], 2);
  assert.equal(update['p2.wins'], 3);
  assert.equal(update.turn, 'p2');
  assert.match(update.lastResult, /Tie: chosen attribute/);
});

test('a systemic tie-break can finish the game', async () => {
  const update = await revealRoom('lupus', 'mucocele', false);
  assert.equal(update.status, 'finished');
  assert.deepEqual(update['p1.deck'], ['lupus', 'mucocele']);
  assert.deepEqual(update['p2.deck'], []);
  assert.match(update.lastResult, /Game over/);
});

test('imaging expansion preserves source identities and provides local assets', async () => {
  const exams = CARDS.filter(card => card.imageKind === 'exam');
  assert.equal(exams.length, 17);
  assert.equal(new Set(CARDS.map(card => card.id)).size, CARDS.length);
  assert.deepEqual(exams.map(card => card.imageSource.card), [40,44,46,49,51,52,53,56,59,62,63,64,65,67,68,69,70]);
  for (const card of exams) {
    assert.ok(card.imageSource.page >= 1 && card.imageSource.page <= 5);
    assert.equal(card.scoreBasis, 'typical-presentation-v1');
    assert.match(card.examType, /Computed tomography|Panoramic radiograph/);
    for (const { key } of ATTRS) assert.ok(Number.isInteger(card.stats[key]));
    assert.ok((await readFile(new URL(`../${card.image}`, import.meta.url))).length > 1000);
  }
});

test('every card uses the same typical-presentation rubric and legal score ranges', () => {
  for (const card of CARDS) {
    assert.equal(card.scoreBasis, 'typical-presentation-v1');
    assert.ok(card.clinicalProfile);
    assert.ok([0, 1].includes(card.stats.dor));
    assert.ok([0, 1].includes(card.stats.multiplas));
    assert.ok([0, 3].includes(card.stats.sistemico));
    assert.ok([0, 1, 2].includes(card.stats.complexo));
    assert.ok([0, 1, 2, 3].includes(card.stats.prognostico));
  }
});

test('clinical, imaging and duplicate cards share scores for the same disease', () => {
  const profiles = new Map();
  for (const card of CARDS) {
    if (profiles.has(card.clinicalProfile)) {
      assert.deepEqual(card.stats, profiles.get(card.clinicalProfile), card.id);
    } else {
      profiles.set(card.clinicalProfile, card.stats);
    }
  }
  assert.equal(profiles.size, 53);
  for (const [clinical, imaging] of [
    ['sialolitiase', 'exam_52'], ['queratocisto', 'exam_63'],
    ['ameloblastoma', 'exam_65'], ['mixoma', 'exam_68'],
  ]) assert.deepEqual(byId.get(clinical).stats, byId.get(imaging).stats);
});

test('localized or syndromic possibilities do not automatically award systemic or multiple points', () => {
  for (const id of ['candidose', 'sialoadenite', 'actinomicose', 'cme', 'cce', 'leishmaniose']) {
    assert.equal(byId.get(id).stats.sistemico, 0, id);
  }
  for (const id of ['hemangioma', 'neurofibroma', 'leucoplasia', 'queratocisto', 'exam_63', 'exam_49', 'exam_67']) {
    assert.equal(byId.get(id).stats.multiplas, 0, id);
  }
  for (const id of ['mucocele', 'estomatite_protetica', 'ameloblastoma', 'exam_65', 'exam_67', 'exam_53']) {
    assert.equal(byId.get(id).stats.dor, 0, id);
  }
  assert.equal(byId.get('exam_44').stats.complexo, 0);
  assert.equal(byId.get('exam_46').stats.complexo, 0);
  assert.equal(byId.get('exam_67').stats.prognostico, 2);
  assert.equal(byId.get('exam_56').stats.prognostico, 3);
});
