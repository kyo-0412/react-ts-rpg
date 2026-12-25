import { describe, test, expect, vi, afterEach } from "vitest";
import { performSkill, enemyTurn } from "./battle";
import { createCharacter } from "./characters";
import { attack, fire, cure } from "./skills";

describe("performSkill", () => {
    test("たたかうと、敵のHPが攻撃力の分だけ減る", () => {
        const hero = createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 });
        const slime = createCharacter({ name: "スライム", hp: 60, mp: 30, attack: 10 });

        const result = performSkill(attack, hero, slime);

        expect(result.target.hp).toBe(10);
    });

    test("敵のHPは0より下にならない", () => {
        const hero = createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 });
        const slime = createCharacter({ name: "スライム", hp: 30, mp: 30, attack: 10 });

        const result = performSkill(attack, hero, slime);

        expect(result.target.hp).toBe(0);
    });

    test("ファイアで敵のHPが40減り、自分のMPが15減る", () => {
        const hero = createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 });
        const slime = createCharacter({ name: "スライム", hp: 60, mp: 30, attack: 10 });

        const result = performSkill(fire, hero, slime);

        expect(result.target.hp).toBe(20);
        expect(result.user.mp).toBe(85);
    });

    test("MPが足りないときは、何も変わらない", () => {
        const hero = createCharacter({ name: "勇者", hp: 150, mp: 5, attack: 50 });
        const slime = createCharacter({ name: "スライム", hp: 60, mp: 30, attack: 10 });

        const result = performSkill(fire, hero, slime);

        expect(result.user).toEqual(hero);
        expect(result.target).toEqual(slime);
        expect(result.messages).toContain("勇者 はMPが足りない！");
    });

    test("ケアルでHPが回復し、最大HPを超えない", () => {
        const hero = { ...createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 }), hp: 120 };
        const slime = createCharacter({ name: "スライム", hp: 60, mp: 30, attack: 10 });

        const result = performSkill(cure, hero, slime);

        expect(result.user.hp).toBe(150);
        expect(result.user.mp).toBe(90);
    });

    test("元のキャラクターは書き換えない", () => {
        const hero = createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 });
        const slime = createCharacter({ name: "スライム", hp: 60, mp: 30, attack: 10 });

        performSkill(attack, hero, slime);

        expect(slime.hp).toBe(60);
    });
});

describe("enemyTurn", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    test("生きている敵が順番に攻撃し、勇者のHPが減る", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.9);
        const hero = createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 });
        const enemies = [
            createCharacter({ name: "スライム", hp: 60, mp: 30, attack: 10 }),
            createCharacter({ name: "ドラゴン", hp: 100, mp: 50, attack: 25 }),
        ];

        const result = enemyTurn(enemies, hero);

        expect(result.hero.hp).toBe(115);
        expect(result.enemies).toHaveLength(2);
    });

    test("倒れている敵は攻撃しない", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.9);
        const hero = createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 });
        const enemies = [
            { ...createCharacter({ name: "スライム", hp: 60, mp: 30, attack: 10 }), hp: 0 },
            createCharacter({ name: "ドラゴン", hp: 100, mp: 50, attack: 25 }),
        ];

        const result = enemyTurn(enemies, hero);

        expect(result.hero.hp).toBe(125);
    });

    test("勇者が倒れたら、残りの敵は攻撃しない", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.9);
        const hero = { ...createCharacter({ name: "勇者", hp: 150, mp: 100, attack: 50 }), hp: 10 };
        const enemies = [
            createCharacter({ name: "スライム", hp: 60, mp: 30, attack: 10 }),
            createCharacter({ name: "ドラゴン", hp: 100, mp: 50, attack: 25 }),
        ];

        const result = enemyTurn(enemies, hero);

        expect(result.hero.hp).toBe(0);
        expect(result.messages).toHaveLength(2);
    });
});