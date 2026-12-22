// Educational scores for typical disease presentations; not a validated clinical scale.
// Criteria and phenotype assumptions: SCORING.md.
export const ATTRS = [
  { key:"sistemico", label:"🌍 Systemic involvement", hint:"(0 or 3 · tie-break priority)" },
  { key:"complexo", label:"🏥 Complex treatment", hint:"(0–2)" },
  { key:"prognostico", label:"🔮 Prognosis", hint:"(0–3)" },
  { key:"multiplas", label:"🔁 Multiple lesions", hint:"(0/1)" },
  { key:"dor", label:"😖 Pain", hint:"(0 or 1 · typical presentation)" },
];

export function compareRound(card1, card2, attr){
  const v1 = card1.stats[attr];
  const v2 = card2.stats[attr];
  const systemic1 = card1.stats.sistemico;
  const systemic2 = card2.stats.sistemico;
  const usedSystemicTieBreak = v1 === v2 && systemic1 !== systemic2;
  return {
    v1, v2, systemic1, systemic2, usedSystemicTieBreak,
    winner: Math.sign(usedSystemicTieBreak ? systemic1 - systemic2 : v1 - v2),
  };
}
