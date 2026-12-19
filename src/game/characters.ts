import type { Character, CharacterOptions } from "./types";

export function createCharacter(options: CharacterOptions): Character {
    return { ...options, maxHp: options.hp, maxMp: options.mp };
}

export function createHero(): Character {
    return createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 });
}

export function createEnemies(): Character[] {
    return [
        createCharacter({ name: "スライム", hp: 60, mp: 30, attack: 10 }),
        createCharacter({ name: "メタルスライム", hp: 100, mp: 30, attack: 5 }),
        createCharacter({ name: "ドラゴン", hp: 100, mp: 50, attack: 25 })
    ];
}