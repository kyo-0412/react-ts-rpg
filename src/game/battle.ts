import type { Character, Skill } from "./types";
import { blizzard } from "./skills";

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
                    `${user.name} の残りMP: ${newUser.mp}`,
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
                    `${user.name} はHPを ${healed} 回復した`,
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

function chooseEnemySkill(enemy: Character): Skill {
    // 30%→ 魔法攻撃
    if (Math.random() < 0.3 && blizzard.type === "magic" && enemy.mp >= blizzard.mpCost) {
        return blizzard;
    }
    //  70%→ 通常攻撃
    return { type: "attack" };
}

export type EnemyTurnResult = {
    hero: Character;
    enemies: Character[];
    messages: string[];
};

export function enemyTurn(enemies: Character[], hero: Character): EnemyTurnResult {
    let currentHero = hero;
    const newEnemies: Character[] = [];
    const messages: string[] = [];

    for (const enemy of enemies) {
        if (enemy.hp <= 0 || currentHero.hp <= 0) {
            newEnemies.push(enemy);
            continue;
        }
        const skill = chooseEnemySkill(enemy);
        const result = performSkill(skill, enemy, currentHero);
        currentHero = result.target;
        newEnemies.push(result.user);
        messages.push(...result.messages);
    }

    return { hero: currentHero, enemies: newEnemies, messages };
}