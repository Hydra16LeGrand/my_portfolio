import { ArrowUpRight, FileText } from "lucide-react";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { certificates, education, inProgress } from "@/content/certifications";

export default function Certifications() {
    return (
        <section id="certifications" aria-labelledby="certifications-title" className="bg-sand">
            <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
                <SectionHeading
                    id="certifications-title"
                    index="05"
                    label="Certifications et formation"
                    title="J'apprends en continu, Azure en tête."
                />

                <div className="grid gap-8 lg:grid-cols-2">
                    <Reveal className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                        <h3 className="mb-5 text-2xl font-semibold">En préparation</h3>
                        <ul className="space-y-4">
                            {inProgress.map((item) => (
                                <li key={item.title} className="flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <p className="font-semibold">{item.title}</p>
                                        <p className="text-sm text-ink-soft">{item.issuer}</p>
                                    </div>
                                    <span className="eyebrow rounded-full bg-sun px-2.5 py-1 text-[0.7rem] text-[#1d2b27]">
                                        En préparation
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>

                    <Reveal className="rounded-2xl border border-line bg-surface p-6 sm:p-7" delay={0.06}>
                        <h3 className="mb-5 text-2xl font-semibold">Formation</h3>
                        <ul className="space-y-4">
                            {education.map((item) => (
                                <li key={item.title} className="flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <p className="font-semibold">{item.title}</p>
                                        <p className="text-sm text-ink-soft">{item.issuer}</p>
                                    </div>
                                    {item.date ? <span className="eyebrow text-ink-soft">{item.date}</span> : null}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>

                <Reveal className="mt-12">
                    <h3 className="mb-2 text-2xl font-semibold">Certificats obtenus</h3>
                    <p className="mb-6 text-ink-soft">Cliquez sur un certificat pour ouvrir le justificatif.</p>
                    <ul className="grid gap-x-10 border-t border-line sm:grid-cols-2">
                        {certificates.map((item) => {
                            const content = (
                                <>
                                    <FileText aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-lagoon" />
                                    <span className="flex-1">
                                        <span className="block font-medium">{item.title}</span>
                                        <span className="block text-sm text-ink-soft">
                                            {item.issuer}
                                            {item.date ? ` · ${item.date}` : ""}
                                        </span>
                                    </span>
                                </>
                            );
                            return (
                                <li key={item.title} className="border-b border-line">
                                    {item.pdf ? (
                                        <a
                                            href={item.pdf}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex gap-3 py-4 transition-colors hover:text-terra"
                                        >
                                            {content}
                                            <ArrowUpRight
                                                aria-hidden="true"
                                                className="mt-0.5 size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                            />
                                            <span className="sr-only"> (PDF, nouvel onglet)</span>
                                        </a>
                                    ) : (
                                        <div className="flex gap-3 py-4">
                                            {content}
                                            <span className="eyebrow mt-1 shrink-0 text-[0.7rem] text-muted">
                                                Sur demande
                                            </span>
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}
