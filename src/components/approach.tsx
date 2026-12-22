import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { approach } from "@/content/site";

export default function Approach() {
    return (
        <section aria-labelledby="approche-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
            <SectionHeading
                id="approche-title"
                index="01"
                label="Ma façon de travailler"
                title="Une IA utile, c'est d'abord un besoin bien compris."
            />
            <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
                {approach.map((item, index) => (
                    <li key={item.step}>
                        <Reveal delay={index * 0.08} className="h-full border-t border-line pt-6">
                            <p className="eyebrow mb-3 text-terra">{item.step}</p>
                            <h3 className="mb-3 text-2xl font-semibold">{item.title}</h3>
                            <p className="text-ink-soft">{item.text}</p>
                        </Reveal>
                    </li>
                ))}
            </ol>
        </section>
    );
}
