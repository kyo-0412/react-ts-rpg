import { useState } from "react";
import { createEnemies, createHero } from "./game/characters";
import CharacterStatus from "./components/CharacterStatus";
import { performSkill, enemyTurn } from "./game/battle";
import type { Skill } from "./game/types";
import { fire, cure } from "./game/skills";

function App() {
  const [hero, setHero] = useState(createHero);
  const [enemies, setEnemies] = useState(createEnemies);

  function handleSkill(skill: Skill) {
    const target = enemies.find((enemy) => enemy.hp > 0);
    if (target === undefined) {
      return;
    }

    // 勇者の行動
    const result = performSkill(skill, hero, target);
    const enemiesAfterAttack = enemies.map((enemy) => (enemy === target ? result.target : enemy));

    // 敵の行動
    const enemyResult = enemyTurn(enemiesAfterAttack, result.user);

    // まとめて画面に反映
    setEnemies(enemyResult.enemies);
    setHero(enemyResult.hero);
  }

  function handleRestart() {
    setHero(createHero());
    setEnemies(createEnemies());
  }

  const isWin = enemies.every((enemy) => enemy.hp <= 0);
  const isLose = hero.hp <= 0;
  const isGameOver = isWin || isLose;

  return (
    <main>
      <h1>React TS RPG</h1>
      {isWin && <p>勝利！</p>}
      {isLose && <p>全滅…</p>}
      <CharacterStatus character={hero} />

      <button onClick={() => handleSkill({ type: "attack" })} disabled={isGameOver}>たたかう</button>
      <button onClick={() => handleSkill(fire)} disabled={isGameOver}>ファイア</button>
      <button onClick={() => handleSkill(cure)} disabled={isGameOver}>ケアル</button>
      {isGameOver && <button onClick={handleRestart}>もう一度遊ぶ</button>}

      <ul>
        {enemies.map((enemy) => (
          <li key={enemy.name}>
            <CharacterStatus character={enemy} />
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;