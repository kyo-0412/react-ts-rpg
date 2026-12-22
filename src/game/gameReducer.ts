import type { Character, Skill } from "./types";
import { performSkill, enemyTurn } from "./battle";
import { createHero } from "./characters";
import { createEnemies } from "./enemies";

export type GameState = {
    hero: Character;
    enemies: Character[];
    log: string[];
};

export type GameAction =
    | { type: "skill"; skill: Skill }
    | { type: "restart" };

export function createInitialState(): GameState {
    return { hero: createHero(), enemies: createEnemies(), log: [] };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case "skill": {
            const target = state.enemies.find((enemy) => enemy.hp > 0);
            if (target === undefined) {
                return state;
            }

            // 勇者の行動
            const result = performSkill(action.skill, state.hero, target);
            const enemiesAfterAttack = state.enemies.map((enemy) => (enemy === target ? result.target : enemy));

            // 敵の行動
            const enemyResult = enemyTurn(enemiesAfterAttack, result.user);

            // 新しい状態を返す
            return {
                hero: enemyResult.hero,
                enemies: enemyResult.enemies,
                log: [...state.log, ...result.messages, ...enemyResult.messages],
            };
        }
        case "restart":
            return createInitialState();
    }
}