type Props = {
    value: number;
    max: number;
    kind: "hp" | "mp";
};

function StatusBar({ value, max, kind }: Props) {
    const percent = Math.round((value / max) * 100);
    const isLow = kind === "hp" && percent <= 30;
    const barColor = kind === "mp" ? "bg-blue-400" : isLow ? "bg-red-400" : "bg-green-400";

    return (
        <div className="h-3 w-full border-2 border-white bg-slate-800">
            <div className={`h-full ${barColor}`} style={{ width: `${percent}%` }} />
        </div>
    );
}

export default StatusBar;