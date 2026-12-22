
import type { Skill } from "./types";
export const attack: Skill = { type: "attack" };
export const fire: Skill = { type: "magic", name: "ファイア", mpCost: 15, power: 40 };
export const cure: Skill = { type: "heal", mpCost: 10, amount: 50 };
export const blizzard: Skill = { type: "magic", name: "ブリザド", mpCost: 15, power: 30 };
