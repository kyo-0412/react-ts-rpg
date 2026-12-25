import { describe, test, expect, vi, afterEach } from "vitest";
import { gameReducer, createInitialState } from "./gameReducer";
import { attack } from "./skills";

describe("gameReducer", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    test("skill：勇者の行動と敵の反撃で1ターン進み、ログが増える", () => {
        vi.spyOn(Math, "random").mockReturnValue(0.9);
        const state = createInitialState();

        const next = gameReducer(state, { type: "skill", skill: attack });

        expect(next.enemies[0].hp).toBe(10);
        expect(next.hero.hp).toBe(110);
        expect(next.log.length).toBeGreaterThan(0);
    });

    test("restart：最初の状態に戻る", () => {
        const state = { ...createInitialState(), log: ["何かのログ"] };

        const next = gameReducer(state, { type: "restart" });

        expect(next).toEqual(createInitialState());
    });
});