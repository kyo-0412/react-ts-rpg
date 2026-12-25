import type { Skill } from "../game/types";
import { attack, fire, cure } from "../game/skills";
import CommandButton from "./CommandButton";

type Props = {
    onSelect: (skill: Skill) => void;
    disabled: boolean;
};

function costLabel(skill: Skill): string | undefined {
    if (skill.type === "attack") {
        return undefined;
    }
    return `MP ${skill.mpCost}`;
}

function CommandMenu({ onSelect, disabled }: Props) {
    return (
        <div className="grid grid-cols-3 gap-2 md:flex md:flex-col md:gap-1 md:rounded-xl md:border-4 md:border-white md:p-3">
            <CommandButton label="たたかう" onClick={() => onSelect(attack)} disabled={disabled} />
            <CommandButton label="ファイア" cost={costLabel(fire)} onClick={() => onSelect(fire)} disabled={disabled} />
            <CommandButton label="ケアル" cost={costLabel(cure)} onClick={() => onSelect(cure)} disabled={disabled} />
        </div>
    );
}

export default CommandMenu;