import type { Character, Skill } from "./types";

export type ActionResult = {
    user: Character;
    target: Character;
    messages: string[];
};

export function performSkill(skill: Skill, user: Character, target: Character): ActionResult {
    switch (skill.type) {
        case "attack":
            return attackTarget(user, target);
        case "magic": {
            if (user.mp < skill.mpCost) {
                return {
                    user: user, //user: user →　user,と省略してもいい
                    target: target,
                    messages: [
                        `${user.name} はMPが足りない！`,
                    ],
                };
            }
            const damage = skill.power;
            const newUser = { ...user, mp: user.mp - skill.mpCost };
            const newTarget = { ...target, hp: Math.max(0, target.hp - damage) };
            return {
                user: newUser,
                target: newTarget,
                messages: [
                    `${user.name} の${skill.name}！ ${target.name}に${damage}のダメージ`,
                    `${target.name} の残りHP: ${newTarget.hp}`,
                    `${user.name} の残りMP: ${user.mp}`,
                ],
            };
        }
        case "heal": {
            // 回復魔法
            if (user.mp < skill.mpCost) {
                return {
                    user: user,
                    target: target,
                    messages: [
                        `${user.name} はMPが足りない！`,
                    ],
                };
            }
            const restore = skill.amount;
            const newUser = { ...user, hp: Math.min(user.maxHp, user.hp + restore), mp: user.mp - skill.mpCost };
            const healed = newUser.hp - user.hp;

            return {
                user: newUser,
                target: target,
                messages: [
                    `${user.name}はHPを${healed}回復した`,
                    `${user.name} の残りMP: ${newUser.mp}`,
                ],
            };
        }
    }
}

function attackTarget(attacker: Character, target: Character): ActionResult {
    const damage = attacker.attack;
    const newTarget = { ...target, hp: Math.max(0, target.hp - damage) };
    return {
        user: attacker,
        target: newTarget,
        messages: [
            `${attacker.name} の攻撃！ ${target.name}に${damage}のダメージ`,
            `${target.name} の残りHP: ${newTarget.hp}`,
        ],
    };
}

// function magicTarget(attacker: Character, target: Character): ActionResult {
//     if (attacker.mp < skill.mpCost) {
//         return {
//             user: attacker,
//             target: target,
//             messages: [
//                 `${attacker.name} はMPが足りない！`,
//             ],
//         };
//     }
//     const damage = attacker.magicPower;
//     const newTarget = { ...target, hp: Math.max(0, target.hp - damage) };
//     return {
//         user: attacker,
//         target: newTarget,
//         messages: [
//             `${attacker.name} の魔法攻撃！ ${target.name}に${damage}のダメージ`,
//             `${target.name} の残りHP: ${newTarget.hp}`,
//         ],
//     };
// }