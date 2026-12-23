import type { Character, CharacterOptions } from "./types";
import { createCharacter } from "./characters";
import enemiesData from "../data/enemies.json";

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
    return data.filter(isCharacterOptions).map(createCharacter);
}

export function createEnemies(): Character[] {
    return parseEnemies(enemiesData);
}