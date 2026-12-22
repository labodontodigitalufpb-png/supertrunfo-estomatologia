export const MATCH_CARD_COUNT = 20;

// Keep the pending catalog order between matches; shuffle only a new cycle.
export function dealMatch(cardIds, previous = {}, random = Math.random) {
  const catalog = [...new Set(cardIds)];
  if (catalog.length < MATCH_CARD_COUNT) throw new Error('At least 20 cards are required.');
  const shuffle = values => {
    const result = values.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };
  const known = new Set(Array.isArray(previous.catalog) ? previous.catalog : []);
  let remaining = [...new Set(Array.isArray(previous.remaining) ? previous.remaining : [])]
    .filter(id => catalog.includes(id) && known.has(id));
  remaining.push(...shuffle(catalog.filter(id => !known.has(id))));
  const selected = remaining.splice(0, MATCH_CARD_COUNT);
  if (selected.length < MATCH_CARD_COUNT) {
    const nextCycle = shuffle(catalog);
    const additions = nextCycle.filter(id => !selected.includes(id))
      .slice(0, MATCH_CARD_COUNT - selected.length);
    selected.push(...additions);
    remaining = nextCycle.filter(id => !additions.includes(id));
  }
  return { deck: shuffle(selected), state: { catalog, remaining } };
}
