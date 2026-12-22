import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import Flow from "@/components/flow";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { caseStudies, lessons, moreProjects, sideProjects, type CaseStudy, type SideProject } from "@/content/projects";

function CaseStudyBlock({ study }: { study: CaseStudy }) {
    const titleId = `${study.id}-title`;
    return (
        <article aria-labelledby={titleId} className="border-t-2 border-ink pt-8 md:pt-10">
            <Reveal>
                <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
                    <div>
                        <h3 id={titleId} className="text-4xl font-semibold sm:text-5xl">
                            {study.name}
                        </h3>
                        <p className="mt-2 font-display text-xl text-ink-soft italic sm:text-2xl">{study.tagline}</p>
                    </div>
                    <span className="eyebrow rounded-full bg-lagoon-soft px-3 py-1 text-lagoon">{study.status}</span>
                </div>
            </Reveal>

            <Reveal className="mb-10">
                <Flow steps={study.flow} note={study.flowNote} label={`Étapes de traitement : ${study.name}`} />
            </Reveal>

            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <Reveal className="lg:col-span-5">
                    <p className="text-lg leading-relaxed">{study.summary}</p>
                    <div className="mt-6 rounded-xl border-l-4 border-terra bg-terra-soft/60 px-5 py-4">
                        <p className="eyebrow mb-2 text-terra">Mon rôle</p>
                        <p className="text-ink-soft">{study.role}</p>
                    </div>
                    <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6">
                        {study.highlights.map((item) => (
                            <div key={item.value} className="border-t border-line pt-3">
                                <dt className="font-display text-3xl font-semibold tracking-tight text-terra">
                                    {item.value}
                                </dt>
                                <dd className="mt-1 text-sm leading-snug text-ink-soft">{item.label}</dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>

                <Reveal className="lg:col-span-7" delay={0.08}>
                    <h4 className="eyebrow mb-4 text-ink-soft">{study.featuresTitle}</h4>
                    <ul className="space-y-3.5">
                        {study.features.map((feature) => (
                            <li key={feature} className="flex gap-3">
                                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-lagoon" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                    <h4 className="eyebrow mt-8 mb-3 text-ink-soft">Technologies</h4>
                    <ul className="flex flex-wrap gap-2" aria-label={`Technologies : ${study.name}`}>
                        {study.stack.map((tech) => (
                            <li key={tech} className="tag">
                                {tech}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </article>
    );
}

function SideProjectBody({ project }: { project: SideProject }) {
    return (
        <>
            <div className="md:col-span-3">
                <p className="eyebrow text-terra">{project.year}</p>
                <p className="mt-1 text-sm text-ink-soft">{project.kind}</p>
                {project.badge ? (
                    <span className="eyebrow mt-3 inline-block rounded-full bg-sun px-2.5 py-1 text-[0.7rem] text-[#1d2b27]">
                        {project.badge}
                    </span>
                ) : null}
            </div>
            <div className="md:col-span-9">
                <h4 className="font-display text-2xl font-semibold">{project.name}</h4>
                <p className="mt-2 text-ink-soft">{project.description}</p>
                {project.highlights ? (
                    <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                        {project.highlights.map((item) => (
                            <div key={item.value}>
                                <dt className="font-display text-2xl font-semibold text-terra">
                                    {item.value}
                                </dt>
                                <dd className="text-sm leading-snug text-ink-soft">{item.label}</dd>
                            </div>
                        ))}
                    </dl>
                ) : null}
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <ul className="flex flex-wrap gap-2" aria-label={`Technologies : ${project.name}`}>
                        {project.stack.map((tech) => (
                            <li key={tech} className="tag">
                                {tech}
                            </li>
                        ))}
                    </ul>
                    {project.links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link inline-flex items-center gap-1 text-[0.95rem]"
                        >
                            {link.label}
                            <ArrowUpRight aria-hidden="true" className="size-4" />
                            <span className="sr-only"> (nouvel onglet)</span>
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
}

export default function Projects() {
    return (
        <section
            id="projets"
            aria-labelledby="projets-title"
            className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28"
        >
            <SectionHeading
                id="projets-title"
                index="02"
                label="Projets"
                title="Deux plateformes qui mettent l'IA au travail."
                intro="Je les ai conçues et je les fais évoluer en mission. Elles lisent des documents de logistique et de facturation, et coordonnent des agents IA avec les outils déjà en place."
            />

            <div className="space-y-20 md:space-y-28">
                {caseStudies.map((study) => (
                    <CaseStudyBlock key={study.id} study={study} />
                ))}
            </div>

            <Reveal className="mt-20 rounded-2xl bg-ink px-6 py-8 text-paper sm:px-10 sm:py-10 md:mt-28">
                <h3 className="text-2xl font-semibold sm:text-3xl">Ce que ces deux projets m&apos;ont appris</h3>
                <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                    {lessons.map((lesson) => (
                        <li key={lesson} className="flex gap-3">
                            <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-sun" />
                            <span className="text-paper/90">{lesson}</span>
                        </li>
                    ))}
                </ul>
            </Reveal>

            <div className="mt-24 md:mt-32">
                <Reveal>
                    <h3 className="text-3xl font-semibold sm:text-4xl">Autres réalisations</h3>
                    <p className="mt-3 max-w-2xl text-ink-soft">
                        Missions chez Progistack, recherche et projets personnels, de 2021 à aujourd&apos;hui : RAG,
                        fine-tuning, MCP et données.
                    </p>
                </Reveal>

                <ul className="mt-10 divide-y divide-line border-y border-line">
                    {sideProjects.map((project) => (
                        <li key={project.name}>
                            <Reveal className="grid gap-4 py-8 md:grid-cols-12 md:gap-8">
                                <SideProjectBody project={project} />
                            </Reveal>
                        </li>
                    ))}
                </ul>

                <details className="group mt-8">
                    <summary className="btn btn-ghost cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">Voir plus de projets ({moreProjects.length})</span>
                        <span className="hidden group-open:inline">Masquer les autres projets</span>
                        <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="mt-8 divide-y divide-line border-y border-line">
                        {moreProjects.map((project) => (
                            <li key={project.name} className="grid gap-4 py-8 md:grid-cols-12 md:gap-8">
                                <SideProjectBody project={project} />
                            </li>
                        ))}
                    </ul>
                </details>
            </div>
        </section>
    );
}
