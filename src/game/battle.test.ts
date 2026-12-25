import { describe, test, expect } from "vitest";
import { performSkill } from "./battle";
import { createCharacter } from "./characters";
import { attack } from "./skills";

describe("performSkill", () => {
    test("たたかうと、敵のHPが攻撃力の分だけ減る", () => {
        // 準備
        const hero = createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 });
        const slime = createCharacter({ name: "スライム", hp: 60, mp: 30, attack: 10 });

        // 実行
        const result = performSkill(attack, hero, slime);

        // 確認
        expect(result.target.hp).toBe(10);
    });
});