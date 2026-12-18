import type { Character, CharacterOptions } from "./types";
import { createCharacter } from "./characters";

function isCharacterOptions(value: unknown): value is CharacterOptions {
    return (
        typeof value === "object" &&
        value !== null &&
        "name" in value && typeof value.name === "string" &&
        "hp" in value && typeof value.hp === "number" &&
        "mp" in value && typeof value.mp === "number" &&
        "attack" in value && typeof value.attack === "number"
    );
}

export function parseEnemies(data: unknown): Character[] {
    if (!Array.isArray(data)) {
        throw new Error("enemies.json は配列で書いてください");
    }

    // 1. data の中から、正しい形（CharacterOptions）のものだけを取り出す
    // const filteredData = data.filter(isCharacterOptions);
    // 2. それぞれを createCharacter で Character にして返す
    // const enemies = filteredData.map(createCharacter);
    // return enemies;
    //  簡略版↓
    return data.filter(isCharacterOptions).map(createCharacter);
}