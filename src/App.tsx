import { createEnemies, createHero } from "./game/characters";
import CharacterStatus from "./components/CharacterStatus";

function App() {
  const hero = createHero();
  const enemies = createEnemies();
  return (
    <main>
      <h1>React TS RPG</h1>
      <CharacterStatus character={hero} />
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