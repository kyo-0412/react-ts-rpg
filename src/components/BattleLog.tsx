import { useEffect, useRef } from "react";
import Window from "./Window";

type Props = {
    log: string[];
};

function BattleLog({ log }: Props) {
    const logRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const element = logRef.current;
        if (element === null) {
            return;
        }
        element.scrollTop = element.scrollHeight;
    }, [log]);

    return (
        <Window className="flex flex-col">
            <h2 className="text-sm text-slate-400">バトルログ</h2>
            <ul ref={logRef} className="mt-2 flex h-48 flex-col gap-2 overflow-y-auto">
                {log.length === 0 && <li className="text-slate-500">コマンドを選んでください</li>}
                {log.map((message, index) => (
                    <li key={index} className={index === log.length - 1 ? "text-white" : "text-slate-400"}>
                        {message}
                    </li>
                ))}
            </ul>
        </Window>
    );
}

export default BattleLog;