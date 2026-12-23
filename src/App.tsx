import { useEffect, useReducer, useRef } from "react";
// import CharacterStatus from "./components/CharacterStatus";
import { attack, fire, cure } from "./game/skills";
import { createInitialState, gameReducer } from "./game/gameReducer";
import HeroStatus from "./components/HeroStatus";
import EnemyCard from "./components/EnemyCard";

function App() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState);
  const { hero, enemies, log } = state;
  const isWin = enemies.every((enemy) => enemy.hp <= 0);
  const isLose = hero.hp <= 0;
  const isGameOver = isWin || isLose;

  const logRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const element = logRef.current;
    if (element === null) {
      return;
    }
    element.scrollTop = element.scrollHeight;
  }, [log]);

  return (
    <main className="min-h-screen bg-night font-pixel text-white p-4 md:p-6">
      <h1>勇者の冒険</h1>
      {isWin && <p>勝利！</p>}
      {isLose && <p>全滅…</p>}
      <HeroStatus hero={hero} />
      <button onClick={() => dispatch({ type: "skill", skill: attack })} disabled={isGameOver}>たたかう</button>
      <button onClick={() => dispatch({ type: "skill", skill: fire })} disabled={isGameOver}>ファイア</button>
      <button onClick={() => dispatch({ type: "skill", skill: cure })} disabled={isGameOver}>ケアル</button>
      {isGameOver && <button onClick={() => dispatch({ type: "restart" })}>もう一度遊ぶ</button>}

      <ul>
        {enemies.map((enemy) => (
          <li key={enemy.name}>
            <EnemyCard enemy={enemy} />
          </li>
        ))}
      </ul>
      <h2>バトルログ</h2>
      <ul ref={logRef} style={{ maxHeight: 200, overflowY: "auto" }}>
        {log.map((message, index) => (
          <li key={index}>{message}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;