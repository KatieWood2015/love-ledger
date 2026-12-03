import { useState, useEffect, useRef } from "react";
import { createGame, updateGame, subscribeToGame, deleteGame, generateGameCode } from "./lib/gameStore";
import { getWeekBounds } from "./lib/constants";
import Landing from "./pages/Landing";
import SetupScreen from "./pages/SetupScreen";
import JoinScreen from "./pages/JoinScreen";
import RulesScreen from "./pages/RulesScreen";
import PlayerSelect from "./pages/PlayerSelect";
import Game from "./pages/Game";

const LS_GAME = "love-ledger-gameId";
const LS_ME = "love-ledger-me";

export default function App() {
  const [screen, setScreen] = useState("loading");
  const [gameId, setGameId] = useState(() => localStorage.getItem(LS_GAME));
  const [gameState, setGameState] = useState(null);
  const [me, setMe] = useState(() => localStorage.getItem(LS_ME));
  const unsubRef = useRef(null);

  useEffect(() => {
    if (!gameId) { setScreen("landing"); return; }

    const unsub = subscribeToGame(gameId, (data) => {
      if (data) {
        setGameState(data);
        setScreen((prev) => prev === "rules" ? "rules" : localStorage.getItem(LS_ME) ? "game" : "player-select");
      } else {
        localStorage.removeItem(LS_GAME);
        setGameId(null);
        setScreen("landing");
      }
    });
    unsubRef.current = unsub;
    return () => unsub();
  }, [gameId]);

  const handleCreate = async ({ p1, p2, p1Email, p2Email, categories }) => {
    const code = generateGameCode();
    const week = getWeekBounds();
    const initialState = {
      player1: p1, player2: p2, categories,
      contacts: { [p1]: { email: p1Email }, [p2]: { email: p2Email } },
      colors: { c1: "pink", c2: "blue" },
      weekKey: week.key,
      tasks: Object.fromEntries(categories.map((c) => [c, []])),
      recurringTasks: [],
      scores: { [p1]: 0, [p2]: 0 },
      completedChallenge: null,
      pastWeeks: [],
    };
    await createGame(code, initialState);
    localStorage.setItem(LS_GAME, code);
    setGameId(code);
    // subscription will fire and set gameState; show rules before player-select
    setScreen("rules");
  };

  const handleJoin = (code) => {
    localStorage.setItem(LS_GAME, code);
    setGameId(code);
  };

  const handlePlayerSelect = async (name, c1, c2) => {
    const updated = { ...gameState, colors: { c1, c2 } };
    await updateGame(gameId, updated);
    localStorage.setItem(LS_ME, name);
    setMe(name);
    setScreen("game");
  };

  const handleUpdate = (newState) => updateGame(gameId, newState);

  const handleReset = async () => {
    await deleteGame(gameId);
    localStorage.removeItem(LS_GAME);
    localStorage.removeItem(LS_ME);
    setGameId(null);
    setMe(null);
    setGameState(null);
    setScreen("landing");
  };

  const handleSwitchPlayer = () => {
    localStorage.removeItem(LS_ME);
    setMe(null);
    setScreen("player-select");
  };

  if (screen === "loading") {
    return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", fontFamily: "'Outfit',sans-serif", color: "#bbb", fontSize: 14 }}>Loading...</div>;
  }
  if (screen === "landing") return <Landing onCreate={() => setScreen("setup")} onJoin={() => setScreen("join")} />;
  if (screen === "setup") return <SetupScreen onSetup={handleCreate} />;
  if (screen === "join") return <JoinScreen onJoin={handleJoin} onBack={() => setScreen("landing")} />;
  if (screen === "rules") return <RulesScreen onContinue={() => setScreen("player-select")} />;
  if (screen === "player-select") return <PlayerSelect p1Name={gameState.player1} p2Name={gameState.player2} gameId={gameId} onSelect={handlePlayerSelect} />;
  return <Game gameState={gameState} me={me} onUpdate={handleUpdate} onReset={handleReset} onSwitchPlayer={handleSwitchPlayer} />;
}
