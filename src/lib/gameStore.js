import { doc, setDoc, onSnapshot, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";

export function generateGameCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export async function createGame(gameId, state) {
  await setDoc(doc(db, "games", gameId), state);
}

export async function updateGame(gameId, state) {
  await setDoc(doc(db, "games", gameId), state);
}

export function subscribeToGame(gameId, callback) {
  return onSnapshot(doc(db, "games", gameId), (snap) => {
    callback(snap.exists() ? snap.data() : null);
  });
}

export async function deleteGame(gameId) {
  await deleteDoc(doc(db, "games", gameId));
}
