import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-auth.js";
import {
  getFirestore, doc, setDoc, getDoc, updateDoc, onSnapshot, runTransaction, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";

import { CARDS } from "./cards.js?v=20261222-match30";
import { dealMatch } from "./dealing.mjs?v=20261222-match30";
import { ATTRS, compareRound } from "./rules.mjs?v=20261222-match30";

/**
 * ✅ COLE AQUI o firebaseConfig do seu app Web (Firebase Console → Project settings → Web app)
 * Exemplo:
 * const firebaseConfig = { apiKey:"...", authDomain:"...", projectId:"...", ... };
 */
const firebaseConfig = {
 apiKey: "AIzaSyCHteTJvNY1ytenJ3tKjH2Sb9wF6BgMkdc",
  authDomain: "supertrunfo-estomatologia.firebaseapp.com",
  projectId: "supertrunfo-estomatologia",
  storageBucket: "supertrunfo-estomatologia.firebasestorage.app",
  messagingSenderId: "824328841058",
  appId: "1:824328841058:web:4e2661239e1aa294a5ae3b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const $ = (id)=>document.getElementById(id);

const ROTATION_KEY = "oral-cards-deck-rotation-v1";
let rotationState = {};
try { rotationState = JSON.parse(localStorage.getItem(ROTATION_KEY)) || {}; } catch {}

const cardById = new Map(CARDS.map(c=>[c.id,c]));

function makeRoomCode(){
  // evita letras/números parecidos
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s="";
  for(let i=0;i<4;i++) s += chars[Math.floor(Math.random()*chars.length)];
  return s;
}

function rarityBadge(r){
  const map = {
    common: {txt:"COMMON 🟢", cls:"r-common"},
    uncommon: {txt:"UNCOMMON 🔵", cls:"r-uncommon"},
    rare: {txt:"RARE 🟣", cls:"r-rare"},
    veryrare: {txt:"VERY RARE 🟠", cls:"r-veryrare"},
    boss: {txt:"BOSS 🔴", cls:"r-boss"},
  };
  return map[r] || map.common;
}

function createCardHTML(card, hidden=false){
  if(!card) return `<div class="card-desc">No card.</div>`;
  if(hidden){
    return `
      <div class="card-head">
        <div>
          <div class="card-name">???</div>
          <div class="card-desc">Hidden card.</div>
        </div>
        <div class="badges"><span class="badge">—</span></div>
      </div>
      <div class="hidden-illustration" aria-hidden="true">?</div>
      <div class="stats">
        ${ATTRS.map(a=>`
          <div class="stat" data-attr="${a.key}">
            <div class="label">${a.label} <small>${a.hint}</small></div>
            <div class="value">?</div>
          </div>`).join("")}
      </div>
    `;
  }

  const rb = rarityBadge(card.rarity);
  const imageLabel = card.imageKind === "exam" ? card.examType : "AI-generated clinical illustration";
  const imageCaption = card.imageKind === "exam"
    ? `${imageLabel} • Supplied imaging PDF, p. ${card.imageSource.page} • Card ${card.imageSource.card} / Case ${card.imageSource.case}`
    : `AI-generated clinical illustration${card.imageSource ? (card.imageSource.page ? ` • Supplied atlas, p. ${card.imageSource.page}` : " • User-supplied image") : ""}`;
  return `
    <div class="card-head">
      <div>
        <div class="card-name">${card.name}</div>
        <div class="badges"><span class="badge">${card.category}</span></div>
      </div>
      <div class="badges"><span class="badge ${rb.cls}">${rb.txt}</span></div>
    </div>
    ${card.image ? `<figure class="lesion-figure">
      <a href="${card.image}" target="_blank" rel="noopener" aria-label="View ${imageLabel}: ${card.name}">
        <img class="lesion-image" src="${card.image}" alt="${imageLabel}: ${card.name}" width="960" height="720" loading="lazy" decoding="async" />
      </a>
      <figcaption>${imageCaption}</figcaption>
    </figure>` : `<p class="image-unavailable">Clinical illustration unavailable.</p>`}
    <div class="card-desc">${card.desc}</div>
    ${card.provisionalStats ? `<p class="muted">Provisional game scores; not supplied by the imaging answer key.</p>` : ""}
    <div class="stats">
      ${ATTRS.map(a=>`
        <div class="stat" data-attr="${a.key}">
          <div class="label">${a.label} <small>${a.hint}</small></div>
          <div class="value">${card.stats[a.key]}</div>
        </div>`).join("")}
    </div>
  `;
}

let currentRoomId = null;
let unsub = null;
let myUid = null;

async function ensureAuth(){
  const cred = await signInAnonymously(auth);
  myUid = cred.user.uid;
}

function showGame(roomId){
  $("lobby").classList.add("hidden");
  $("game").classList.remove("hidden");
  $("roomIdView").textContent = roomId;
}

function render(room){
  const meIsP1 = room.p1?.uid === myUid;
  const meIsP2 = room.p2?.uid === myUid;

  $("p1Name").textContent = room.p1?.name || "Player 1";
  $("p2Name").textContent = room.p2?.name || "Player 2";

  $("roundNo").textContent = String(room.round || 1);
  $("turnPlayer").textContent = room.turn === "p1" ? (room.p1?.name||"Player 1") : (room.p2?.name||"Player 2");
  $("chosenAttr").textContent = room.chosenAttr ? ATTRS.find(a=>a.key===room.chosenAttr).label : "—";
  $("resultText").textContent = room.lastResult || "—";

  $("totalCards").textContent = String((room.p1?.deck?.length || 0) + (room.p2?.deck?.length || 0));
  $("p1Count").textContent = String(room.p1?.deck?.length || 0);
  $("p2Count").textContent = String(room.p2?.deck?.length || 0);
  $("p1Wins").textContent = String(room.p1?.wins || 0);
  $("p2Wins").textContent = String(room.p2?.wins || 0);

  const phase = room.phase || "choose";
  const iAmTurn = (room.turn === "p1" && meIsP1) || (room.turn === "p2" && meIsP2);

  // ✅ Modo competitivo:
  // - antes do reveal: você vê só a sua carta
  // - após reveal (phase=resolved): ambos veem o snapshot da rodada (lastReveal)
  let p1Card = null, p2Card = null;

  if(phase === "resolved" && room.lastReveal){
    p1Card = cardById.get(room.lastReveal.p1CardId) || null;
    p2Card = cardById.get(room.lastReveal.p2CardId) || null;
  }else{
    p1Card = room.p1?.deck?.[0] ? cardById.get(room.p1.deck[0]) : null;
    p2Card = room.p2?.deck?.[0] ? cardById.get(room.p2.deck[0]) : null;
  }

  const hideP1 = (phase !== "resolved") && !meIsP1;
  const hideP2 = (phase !== "resolved") && !meIsP2;

  $("p1Card").innerHTML = createCardHTML(p1Card, hideP1);
  $("p2Card").innerHTML = createCardHTML(p2Card, hideP2);

  // botões de atributo (só habilita para quem está na vez)
  $("attrButtons").innerHTML = ATTRS.map(a=>{
    const disabled = !(phase==="choose" && iAmTurn);
    return `<button data-attr="${a.key}" ${disabled?"disabled":""}>${a.label} <span class="muted">${a.hint}</span></button>`;
  }).join("");

  document.querySelectorAll("#attrButtons button").forEach(btn=>{
    btn.addEventListener("click", async ()=>{
      const attr = btn.getAttribute("data-attr");
      await chooseAttr(attr);
    });
  });

  $("revealBtn").disabled = !(phase==="chosen");
  $("nextRoundBtn").disabled = !(phase==="resolved");

  $("hint").textContent =
    phase==="choose" ? (iAmTurn ? "Choose an attribute." : "Waiting for the other player to choose...") :
    phase==="chosen" ? "Click Reveal (either player can do this)." :
    phase==="resolved" ? "Click Next round (either player can do this)." :
    "—";
}

async function createRoom(){
  const name = $("playerName").value.trim() || "Player 1";
  const roomId = makeRoomCode();

  const deal = dealMatch(CARDS.map(c=>c.id), rotationState);
  const deck = deal.deck;
  const mid = Math.floor(deck.length/2);

  const roomRef = doc(db, "rooms", roomId);
  await setDoc(roomRef, {
    createdAt: serverTimestamp(),
    status: "waiting",
    round: 1,
    turn: "p1",
    phase: "choose",
    chosenAttr: null,
    lastResult: "",
    lastReveal: null,
    p1: { uid: myUid, name, deck: deck.slice(0, mid), wins: 0 },
    p2: { uid: null, name: "Player 2", deck: deck.slice(mid), wins: 0 },
  });

  rotationState = deal.state;
  try { localStorage.setItem(ROTATION_KEY, JSON.stringify(rotationState)); } catch {}
  openRoom(roomId);
}

async function joinRoom(){
  const name = $("playerName").value.trim() || "Player 2";
  const roomId = $("roomCode").value.trim().toUpperCase();
  if(!roomId) return;

  const roomRef = doc(db, "rooms", roomId);
  const snap = await getDoc(roomRef);
  if(!snap.exists()){
    $("lobbyMsg").textContent = "Room not found.";
    return;
  }

  const room = snap.data();
  if(room.p2?.uid && room.p2.uid !== myUid){
    $("lobbyMsg").textContent = "Room is full.";
    return;
  }

  await updateDoc(roomRef, {
    status: "playing",
    "p2.uid": myUid,
    "p2.name": name,
  });

  openRoom(roomId);
}

function openRoom(roomId){
  currentRoomId = roomId;
  showGame(roomId);

  const roomRef = doc(db, "rooms", roomId);
  if(unsub) unsub();
  unsub = onSnapshot(roomRef, (snap)=>{
    if(!snap.exists()) return;
    render(snap.data());
  });
}

async function chooseAttr(attr){
  const roomRef = doc(db, "rooms", currentRoomId);
  await runTransaction(db, async (tx)=>{
    const snap = await tx.get(roomRef);
    const room = snap.data();
    if(room.phase !== "choose") return;

    const isP1 = room.p1?.uid === myUid;
    const isP2 = room.p2?.uid === myUid;
    const iAmTurn = (room.turn==="p1" && isP1) || (room.turn==="p2" && isP2);
    if(!iAmTurn) return;

    tx.update(roomRef, { chosenAttr: attr, phase: "chosen" });
  });
}

async function reveal(){
  const roomRef = doc(db, "rooms", currentRoomId);
  await runTransaction(db, async (tx)=>{
    const snap = await tx.get(roomRef);
    const room = snap.data();
    if(room.phase !== "chosen") return;

    const attr = room.chosenAttr;

    const p1TopId = room.p1.deck[0];
    const p2TopId = room.p2.deck[0];
    const c1 = cardById.get(p1TopId);
    const c2 = cardById.get(p2TopId);

    const comparison = compareRound(c1, c2, attr);
    const { v1, v2, systemic1, systemic2, usedSystemicTieBreak } = comparison;

    let lastResult = "";
    let turn = room.turn;

    let p1Deck = room.p1.deck.slice();
    let p2Deck = room.p2.deck.slice();
    let p1Wins = room.p1.wins || 0;
    let p2Wins = room.p2.wins || 0;

    if(comparison.winner > 0){
      lastResult = usedSystemicTieBreak
        ? `✅ ${room.p1.name} won on systemic involvement (${systemic1} > ${systemic2}); chosen attribute tied (${v1} = ${v2}).`
        : `✅ ${room.p1.name} won (${v1} > ${v2}).`;
      p1Wins++;
      p1Deck.push(p1Deck.shift());
      p1Deck.push(p2Deck.shift());
      turn = "p1";
    } else if(comparison.winner < 0){
      lastResult = usedSystemicTieBreak
        ? `✅ ${room.p2.name} won on systemic involvement (${systemic2} > ${systemic1}); chosen attribute tied (${v1} = ${v2}).`
        : `✅ ${room.p2.name} won (${v2} > ${v1}).`;
      p2Wins++;
      p2Deck.push(p2Deck.shift());
      p2Deck.push(p1Deck.shift());
      turn = "p2";
    } else {
      lastResult = `🤝 Tie: chosen attribute (${v1} = ${v2}) and systemic involvement (${systemic1} = ${systemic2}).`;
      p1Deck.push(p1Deck.shift());
      p2Deck.push(p2Deck.shift());
      turn = (room.turn==="p1") ? "p2" : "p1";
    }

    const lastReveal = { p1CardId: p1TopId, p2CardId: p2TopId, attr, v1, v2 };

    let status = room.status;
    if(p1Deck.length === 0 || p2Deck.length === 0){
      status = "finished";
      lastResult += " 🏁 Game over!";
    }

    tx.update(roomRef, {
      status,
      lastReveal,
      "p1.deck": p1Deck, "p2.deck": p2Deck,
      "p1.wins": p1Wins, "p2.wins": p2Wins,
      turn,
      lastResult,
      phase: "resolved"
    });
  });
}

async function nextRound(){
  const roomRef = doc(db, "rooms", currentRoomId);
  await runTransaction(db, async (tx)=>{
    const snap = await tx.get(roomRef);
    const room = snap.data();

    if(room.phase !== "resolved") return;
    if(room.status === "finished") return;

    tx.update(roomRef, {
      round: (room.round || 1) + 1,
      chosenAttr: null,
      phase: "choose",
      lastResult: "",
      lastReveal: null
    });
  });
}

// Botão copiar código
$("copyRoom")?.addEventListener("click", async ()=>{
  const code = $("roomIdView").textContent.trim();
  try{
    await navigator.clipboard.writeText(code);
    $("gameMsg").textContent = `✅ Code ${code} copied!`;
    setTimeout(()=> $("gameMsg").textContent = "", 2000);
  }catch(e){
    const ta = document.createElement("textarea");
    ta.value = code;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    $("gameMsg").textContent = `✅ Code ${code} copied!`;
    setTimeout(()=> $("gameMsg").textContent = "", 2000);
  }
});

// UI hooks
$("createRoom").addEventListener("click", createRoom);
$("joinRoom").addEventListener("click", joinRoom);
$("revealBtn").addEventListener("click", reveal);
$("nextRoundBtn").addEventListener("click", nextRound);

// Start
await ensureAuth();
