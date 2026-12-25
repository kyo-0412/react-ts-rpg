import { describe, test, expect } from "vitest";
import { parseEnemies } from "./enemies";

describe("parseEnemies", () => {
    test("正しい形の敵だけをキャラクターにする", () => {
        const data = [
            { name: "スライム", hp: 60, mp: 30, attack: 10 },
            { name: "こわれたデータ", hp: "60", mp: 30, attack: 10 },
        ];

        const enemies = parseEnemies(data);

        expect(enemies).toHaveLength(1);
        expect(enemies[0]).toEqual({ name: "スライム", hp: 60, maxHp: 60, mp: 30, maxMp: 30, attack: 10 });
    });

    test("配列でなければエラーになる", () => {
        expect(() => parseEnemies({ name: "スライム" })).toThrow();
    });
});