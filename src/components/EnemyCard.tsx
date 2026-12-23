import type { Character } from "../game/types";
import EnemySprite from "./EnemySprite";
import StatusBar from "./StatusBar";

type Props = {
    enemy: Character;
};

function EnemyCard({ enemy }: Props) {
    const isDefeated = enemy.hp <= 0;
    const spriteSize = enemy.name === "ドラゴン" ? "size-20 md:size-30" : "size-18 md:size-24";

    return (
        <div className={`flex flex-col items-center gap-1 ${isDefeated ? "opacity-30" : ""}`}>
            <div className="flex h-20 items-end md:h-30">
                <EnemySprite name={enemy.name} className={spriteSize} />
            </div>
            <p className="text-sm md:text-lg">{enemy.name}</p>
            <StatusBar value={enemy.hp} max={enemy.maxHp} kind="hp" />
            <p className="text-xs text-slate-300 md:text-sm">
                HP {enemy.hp} / {enemy.maxHp}
            </p>
        </div>
    );
}

export default EnemyCard;