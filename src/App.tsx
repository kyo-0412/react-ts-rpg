import { createHero } from "./game/characters";
import CharacterStatus from "./components/CharacterStatus";

function App() {
  const hero = createHero();
  return (
    <main>
      <h1>React TS RPG</h1>
      <CharacterStatus character={hero} />
    </main>
  );
}

export default App;