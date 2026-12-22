import test from 'node:test';
import assert from 'node:assert/strict';
import { dealMatch } from '../dealing.mjs';
const catalog = Array.from({ length: 62 }, (_, i) => `card-${i}`);

test('each match deals 30 different cards and the full collection rotates before reuse', () => {
  let state = {};
  const seen = new Set();
  for (let match = 0; match < 3; match++) {
    const deal = dealMatch(catalog, state);
    assert.equal(deal.deck.length, 30);
    assert.equal(new Set(deal.deck).size, 30);
    if (match < 2) for (const id of deal.deck) assert.ok(!seen.has(id));
    if (match === 2) for (const id of catalog.filter(id => !seen.has(id))) assert.ok(deal.deck.includes(id));
    deal.deck.forEach(id => seen.add(id));
    state = JSON.parse(JSON.stringify(deal.state));
  }
  assert.equal(seen.size, 62);
});

test('new cards join the pending rotation and removed cards cannot be dealt', () => {
  const first = dealMatch(catalog);
  const updated = catalog.filter(id => id !== 'card-61').concat('new-imaging-card');
  const next = dealMatch(updated, first.state);
  assert.ok(!next.deck.includes('card-61'));
  assert.ok(!next.state.remaining.includes('card-61'));
  assert.ok([...next.deck, ...next.state.remaining].includes('new-imaging-card'));
});

test('many match cycles keep valid unique decks including a 30-card catalog', () => {
  for (const ids of [catalog, catalog.slice(0, 30)]) {
    let state = {};
    for (let i = 0; i < 100; i++) {
      const result = dealMatch(ids, state);
      assert.equal(result.deck.length, 30);
      assert.equal(new Set(result.deck).size, 30);
      assert.ok(result.deck.every(id => ids.includes(id)));
      state = result.state;
    }
  }
});
