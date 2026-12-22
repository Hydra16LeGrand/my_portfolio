import Reveal from "@/components/reveal";

type SectionHeadingProps = {
    index: string;
    label: string;
    title: React.ReactNode;
    intro?: React.ReactNode;
    id?: string;
};

// En-tête commun aux sections : numéro et étiquette en mono, titre en Fraunces.
export default function SectionHeading({ index, label, title, intro, id }: SectionHeadingProps) {
    return (
        <Reveal className="mb-12 max-w-3xl md:mb-16">
            <p className="eyebrow mb-4 flex items-center gap-3 text-terra">
                <span>{index}</span>
                <span aria-hidden="true" className="h-px w-8 bg-terra/50" />
                <span className="text-ink-soft">{label}</span>
            </p>
            <h2 id={id} className="text-[2.1rem] leading-[1.1] font-semibold sm:text-5xl">
                {title}
            </h2>
            {intro ? <p className="mt-5 text-lg text-ink-soft">{intro}</p> : null}
        </Reveal>
    );
}
