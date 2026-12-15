
export type Character = {
    name: string;
    hp: number;
    maxHp: number
    mp: number;
    maxMp: number;
    attack: number;
}

export type CharacterOptions = {
    name: string;
    hp: number;
    mp: number;
    attack: number;
};

export type Skill =
    | { type: "attack" }
    | { type: "magic"; name: string; mpCost: number; power: number }
    | { type: "heal"; mpCost: number; amount: number };
