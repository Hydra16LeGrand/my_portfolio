import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { azureGroups, languages, skillGroups } from "@/content/skills";

export default function Skills() {
    return (
        <section
            id="competences"
            aria-labelledby="competences-title"
            className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28"
        >
            <SectionHeading
                id="competences-title"
                index="04"
                label="Compétences"
                title="Ce que je sais faire, outil par outil."
                intro="Azure d'abord : j'y conçois, déploie et administre les solutions que je livre. Puis l'IA générative, la donnée et l'ingénierie qui les rendent fiables."
            />

            <Reveal className="rounded-2xl border-2 border-ink bg-surface p-6 sm:p-8">
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-3xl font-semibold">Microsoft Azure</h3>
                    <p className="eyebrow text-lagoon">Concevoir · déployer · administrer</p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {azureGroups.map((group) => (
                        <div key={group.title}>
                            <h4 className="eyebrow mb-3 border-b border-line pb-2 text-terra">{group.title}</h4>
                            <ul className="space-y-1.5">
                                {group.items.map((item) => (
                                    <li key={item} className="text-[0.975rem]">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Reveal>

            <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
                {skillGroups.map((group, index) => (
                    <Reveal key={group.title} delay={(index % 2) * 0.06}>
                        <h3 className="mb-4 text-2xl font-semibold">{group.title}</h3>
                        <ul className="flex flex-wrap gap-2">
                            {group.items.map((item) => (
                                <li key={item} className="tag">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                ))}
                <Reveal>
                    <h3 className="mb-4 text-2xl font-semibold">Langues</h3>
                    <ul className="space-y-1.5">
                        {languages.map((language) => (
                            <li key={language.name}>
                                <span className="font-semibold">{language.name}</span>
                                <span className="text-ink-soft"> · {language.level}</span>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}
