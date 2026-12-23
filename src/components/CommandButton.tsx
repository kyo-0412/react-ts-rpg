type Props = {
    label: string;
    cost?: string;
    onClick: () => void;
    disabled: boolean;
};

function CommandButton({ label, cost, onClick, disabled }: Props) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className="group flex min-h-16 flex-col items-center justify-center rounded-xl border-4 border-white text-lg enabled:hover:bg-yellow-400 enabled:hover:text-night disabled:opacity-40 md:min-h-12 md:flex-row md:justify-between md:rounded-none md:border-0 md:px-2 md:text-xl md:enabled:hover:bg-transparent md:enabled:hover:text-yellow-400"
        >
            <span>
                <span className="hidden md:inline md:invisible md:group-hover:visible">▶ </span>
                {label}
            </span>
            {cost && <span className="text-xs text-slate-300">{cost}</span>}
        </button>
    );
}

export default CommandButton;