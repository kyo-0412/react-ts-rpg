type Props = {
    name: string;
    className?: string;
};

function EnemySprite({ name, className = "" }: Props) {
    if (name === "ドラゴン") {
        return (
            <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
                <path d="M64 76 Q86 80 90 66 Q92 56 84 58 Q88 66 78 70 Q70 72 62 70 Z" fill="#15803d" stroke="#ffffff" strokeWidth="1.5" />
                <path d="M40 46 L6 16 L14 32 L3 34 L15 44 L7 52 L32 56 Z" fill="#14532d" stroke="#ffffff" strokeWidth="1.5" />
                <path d="M60 46 L94 16 L86 32 L97 34 L85 44 L93 52 L68 56 Z" fill="#14532d" stroke="#ffffff" strokeWidth="1.5" />
                <path d="M40 46 L14 32 M38 50 L15 44 M60 46 L86 32 M62 50 L85 44" stroke="#22c55e" strokeWidth="1" />
                <path d="M36 52 Q30 72 40 86 L60 86 Q70 72 64 52 Q50 42 36 52 Z" fill="#16a34a" stroke="#ffffff" strokeWidth="1.5" />
                <path d="M43 56 Q40 72 45 84 L55 84 Q60 72 57 56 Q50 52 43 56 Z" fill="#fde68a" />
                <path d="M43 62 L57 62 M42 68 L58 68 M43 74 L57 74 M44 80 L56 80" stroke="#ca8a04" strokeWidth="1" />
                <path d="M38 84 L32 93 L36 91 L38 95 L41 91 L44 93 L45 86 Z" fill="#15803d" stroke="#ffffff" strokeWidth="1" />
                <path d="M62 84 L68 93 L64 91 L62 95 L59 91 L56 93 L55 86 Z" fill="#15803d" stroke="#ffffff" strokeWidth="1" />
                <path d="M44 50 L45 36 L55 36 L56 50 Z" fill="#16a34a" stroke="#ffffff" strokeWidth="1.5" />
                <path d="M38 18 L27 3 L43 13 Z" fill="#fde68a" stroke="#ffffff" strokeWidth="1" />
                <path d="M62 18 L73 3 L57 13 Z" fill="#fde68a" stroke="#ffffff" strokeWidth="1" />
                <path d="M50 9 L63 16 L66 29 L58 41 L42 41 L34 29 L37 16 Z" fill="#16a34a" stroke="#ffffff" strokeWidth="1.5" />
                <path d="M37 23 L47 27 M63 23 L53 27" stroke="#052e16" strokeWidth="2.5" />
                <path d="M40 27 L47 29 L46 32 L40 30 Z" fill="#ef4444" />
                <path d="M60 27 L53 29 L54 32 L60 30 Z" fill="#ef4444" />
                <circle cx="46" cy="35" r="1" fill="#052e16" />
                <circle cx="54" cy="35" r="1" fill="#052e16" />
                <path d="M43 38 L57 38" stroke="#052e16" strokeWidth="1.5" />
                <path d="M45 38 L46 42 L47 38 Z M55 38 L54 42 L53 38 Z" fill="#ffffff" />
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