import type { Character, CharacterOptions } from "./types";

export function createCharacter(options: CharacterOptions): Character {
    return { ...options, maxHp: options.hp, maxMp: options.mp };
}

export function createHero(): Character {
    return createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 });
}