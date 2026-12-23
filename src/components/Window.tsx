import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
    className?: string;
};

function Window({ children, className = "" }: Props) {
    return (
        <section className={`rounded-xl border-4 border-white bg-night p-4 ${className}`}>
            {children}
        </section>
    );
}

export default Window;