type RevealProps = {
    children: React.ReactNode;
    className?: string;
    delay?: number;
};

// Bloc qui apparaît en douceur au premier passage dans l'écran.
// Le contenu reste visible sans JavaScript : c'est RevealObserver qui active l'effet.
export default function Reveal({ children, className, delay = 0 }: RevealProps) {
    const style = delay ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties) : undefined;
    return (
        <div data-reveal="" className={className} style={style}>
            {children}
        </div>
    );
}
