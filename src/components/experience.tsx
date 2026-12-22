import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { jobs } from "@/content/experience";

export default function Experience() {
    return (
        <section id="parcours" aria-labelledby="parcours-title" className="bg-sand">
            <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
                <SectionHeading
                    id="parcours-title"
                    index="03"
                    label="Parcours"
                    title="Du logiciel métier à l'architecture IA."
                    intro="Six ans à construire des outils pour des équipes métier : d'abord des applications et des processus dans l'ERP, puis la data, puis l'IA."
                />

                <ol className="border-t-2 border-ink">
                    {jobs.map((job) => (
                        <li key={job.period} className="border-b border-line">
                            <Reveal className="grid gap-3 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                                <div className="md:col-span-3">
                                    <p className="eyebrow text-ink-soft">{job.period}</p>
                                    {job.current ? (
                                        <p className="eyebrow mt-2 inline-flex items-center gap-2 text-lagoon">
                                            <span aria-hidden="true" className="size-2 rounded-full bg-lagoon" />
                                            Poste actuel
                                        </p>
                                    ) : null}
                                </div>
                                <div className="md:col-span-9">
                                    <h3 className="text-2xl font-semibold sm:text-[1.7rem]">{job.title}</h3>
                                    {job.company ? <p className="mt-1 font-medium text-terra">{job.company}</p> : null}
                                    <ul className="mt-4 space-y-2.5">
                                        {job.points.map((point) => (
                                            <li key={point} className="flex gap-3 text-ink-soft">
                                                <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-ink-soft" />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    {job.tags ? (
                                        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Mots-clés">
                                            {job.tags.map((tag) => (
                                                <li key={tag} className="tag">
                                                    {tag}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : null}
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
