# Oral Cards • Oral Medicine Card Game

## 1) Arquivos
- index.html
- styles.css
- cards.js
- mp.js
- rules.mjs

## 2) Firebase (obrigatório)
No Firebase Console:
1. Crie um projeto
2. Authentication → Sign-in method → **Anonymous** → Enable
3. Firestore Database → Create database

Depois:
- Project settings → Your apps → Web app → copie o `firebaseConfig`
- Cole no arquivo **mp.js** nos campos `COLE_AQUI`.

## 3) Rodar localmente (não use duplo clique)
Use um servidor local:
### Opção A: VS Code + extensão Live Server
- Abra a pasta
- Botão direito em index.html → Open with Live Server

### Opção B: Python
Na pasta do projeto:
```bash
python -m http.server 8000
```
Acesse: http://localhost:8000

## 4) Publicar online
- Netlify (arrastar e soltar a pasta) OU
- GitHub Pages OU
- Firebase Hosting

## 5) Como jogar
1) Jogador 1 cria sala e copia o código.
2) Jogador 2 entra com o código.
3) O jogador da vez escolhe o atributo.
4) Clique em Revelar.
5) Clique em Próxima rodada.

Modo competitivo:
- Antes do reveal, cada jogador vê apenas a própria carta.
- Após o reveal, ambos veem o confronto (snapshot da rodada).

## 6) Updated game balance
- Pain scores the typical presentation: 0 = generally painless, 1 = characteristically painful. Intensity gives no additional points.
- Systemic involvement scores 0 or 3 according to the typical disease profile; see SCORING.md.
- The higher chosen attribute still wins. If it ties, systemic involvement decides the round.
- If the chosen attribute and systemic involvement both tie, each player keeps their card.
- Systemic involvement is shown first; pain is shown last.
- These are game balance values, not clinical severity scores.

Validation: node --test tests/rules.test.mjs

## Match size and collection rotation
Each new room uses 30 cards (15 per player) from the 62-card collection.
The room creator's browser saves the pending shuffled collection. Subsequent
rooms use remaining cards before a new cycle starts, with no duplicate card IDs
within a match. Newly added cards enter the pending rotation. Existing rooms
keep their original decks. Clearing browser storage resets this sequence;
rotation is independent across browsers and devices.
Validation: node --test tests/*.test.mjs

## Typical-presentation scores
All 62 cards follow the same educational rubric. See SCORING.md for the
53 shared disease profiles, final score matrix, phenotype assumptions and sources.
Both players should reload between matches to use the updated scores.
