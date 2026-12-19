import { useState } from "react";
import { createEnemies, createHero } from "./game/characters";
import CharacterStatus from "./components/CharacterStatus";
import { performSkill } from "./game/battle";

function App() {
  const [hero, setHero] = useState(createHero);
  const [enemies, setEnemies] = useState(createEnemies);

  function handleAttack() {
    const target = enemies.find((enemy) => enemy.hp > 0);
    if (target === undefined) {
      return;
    }

    const result = performSkill({ type: "attack" }, hero, target);
    setEnemies(enemies.map((enemy) => (enemy === target ? result.target : enemy)));
    setHero(result.user);
  }

  return (
    <main>
      <h1>React TS RPG</h1>
      <CharacterStatus character={hero} />
      <button onClick={handleAttack}>たたかう</button>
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