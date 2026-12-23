type Props = {
    name: string;
    className?: string;
};

function EnemySprite({ name, className = "" }: Props) {
    if (name === "ドラゴン") {
        return (
            <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
                <path d="M14 30 L4 10 L26 24 Z" fill="#15803d" stroke="#ffffff" strokeWidth="2" />
                <path d="M66 30 L76 10 L54 24 Z" fill="#15803d" stroke="#ffffff" strokeWidth="2" />
                <ellipse cx="40" cy="54" rx="24" ry="20" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
                <circle cx="40" cy="28" r="15" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
                <path d="M30 16 L27 6 L34 14 Z" fill="#fde68a" />
                <path d="M50 16 L53 6 L46 14 Z" fill="#fde68a" />
                <circle cx="34" cy="27" r="3" fill="#facc15" />
                <circle cx="46" cy="27" r="3" fill="#facc15" />
                <ellipse cx="40" cy="58" rx="12" ry="10" fill="#bbf7d0" />
            </svg>
        );
    }

    const color = name === "メタルスライム" ? "#9ca3af" : "#3b82f6";

    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
            <path
                d="M32 6 C40 18 56 30 56 44 C56 55 46 60 32 60 C18 60 8 55 8 44 C8 30 24 18 32 6 Z"
                fill={color}
                stroke="#ffffff"
                strokeWidth="2"
            />
            <circle cx="24" cy="38" r="5" fill="#ffffff" />
            <circle cx="40" cy="38" r="5" fill="#ffffff" />
            <circle cx="25" cy="39" r="2.5" fill="#05050f" />
            <circle cx="41" cy="39" r="2.5" fill="#05050f" />
            <path d="M24 48 Q32 54 40 48" fill="none" stroke="#05050f" strokeWidth="2" />
        </svg>
    );
}

export default EnemySprite;