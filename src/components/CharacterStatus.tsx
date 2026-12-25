import type { Character } from "../game/types";

type Props = {
    character: Character;
};

function CharacterStatus({ character }: Props) {
    return (
        <div>
            <h2>{character.name}</h2>
            <p>HP: {character.hp} / {character.maxHp}</p>
            <p>MP: {character.mp} / {character.maxMp}</p>
        </div>
    );
}

export default CharacterStatus;