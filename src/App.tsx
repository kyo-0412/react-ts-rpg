import { useReducer } from "react";
import { createInitialState, gameReducer } from "./game/gameReducer";
import HeroStatus from "./components/HeroStatus";
import EnemyCard from "./components/EnemyCard";
import CommandMenu from "./components/CommandMenu";
import BattleLog from "./components/BattleLog";

function App() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState);
  const { hero, enemies, log } = state;
  const isWin = enemies.every((enemy) => enemy.hp <= 0);
  const isLose = hero.hp <= 0;
  const isGameOver = isWin || isLose;

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-4 p-4 font-pixel text-white md:p-6">
      <h1 className="text-2xl tracking-widest text-red-500 md:text-3xl">勇者の冒険</h1>

      <ul className="grid grid-cols-3 gap-2 border-b-2 border-dashed border-slate-700 pb-4 md:flex md:justify-center md:gap-14">
        {enemies.map((enemy) => (
          <li key={enemy.name} className="md:w-40">
            <EnemyCard enemy={enemy} />
          </li>
        ))}
      </ul>

      {isGameOver && (
        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-center md:gap-6">
          <p className="text-2xl text-yellow-400">{isWin ? "勝利！" : "全滅…"}</p>
          <button
            type="button"
            onClick={() => dispatch({ type: "restart" })}
            className="min-h-12 rounded-xl border-4 border-white px-6 text-lg hover:bg-yellow-400 hover:text-night"
          >
            もう一度遊ぶ
          </button>
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-[16rem_13rem_1fr] md:gap-4">
        <div className="md:order-3">
          <BattleLog log={log} />
        </div>
        <div className="md:order-1">
          <HeroStatus hero={hero} />
        </div>
        <div className="md:order-2">
          <CommandMenu
            onSelect={(skill) => dispatch({ type: "skill", skill })}
            disabled={isGameOver}
          />
        </div>
      </div>
    </main>
  );
}

export default App;