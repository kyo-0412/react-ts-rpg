import type { Character } from "../game/types";
import Window from "./Window";
import StatusBar from "./StatusBar";

type Props = {
    hero: Character;
};

function HeroStatus({ hero }: Props) {
    return (
        <Window>
            <h2 className="text-xl">{hero.name}</h2>
            <div className="mt-3 flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                        <span>HP</span>
                        <span>{hero.hp} / {hero.maxHp}</span>
                    </div>
                    <StatusBar value={hero.hp} max={hero.maxHp} kind="hp" />
                </div>
                <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                        <span>MP</span>
                        <span>{hero.mp} / {hero.maxMp}</span>
                    </div>
                    <StatusBar value={hero.mp} max={hero.maxMp} kind="mp" />
                </div>
            </div>
        </Window>
    );
}

export default HeroStatus;