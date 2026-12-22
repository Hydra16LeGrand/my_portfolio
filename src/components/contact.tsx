import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import ContactForm from "@/components/contact-form";
import CopyEmail from "@/components/copy-email";
import Reveal from "@/components/reveal";
import { profile } from "@/content/site";

const channels = [
    { label: "WhatsApp", detail: profile.phone, href: profile.whatsapp, icon: MessageCircle },
    { label: "LinkedIn", detail: "amara-baradji", href: profile.linkedin, icon: Linkedin },
    { label: "GitHub", detail: "Hydra16LeGrand", href: profile.github, icon: Github },
];

export default function Contact() {
    return (
        <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
                <Reveal className="lg:col-span-5">
                    <p className="eyebrow mb-4 flex items-center gap-3 text-terra">
                        <span>06</span>
                        <span aria-hidden="true" className="h-px w-8 bg-terra/50" />
                        <span className="text-ink-soft">Contact</span>
                    </p>
                    <h2 id="contact-title" className="text-[2.1rem] leading-[1.1] font-semibold sm:text-5xl">
                        Parlons de <span className="highlight">votre projet</span>.
                    </h2>
                    <p className="mt-5 text-lg text-ink-soft">
                        Un projet IA, un poste ou une simple question : écrivez-moi, je réponds sous 24&nbsp;h.
                    </p>

                    <div className="mt-8 rounded-xl border border-line bg-surface p-5">
                        <p className="eyebrow mb-2 flex items-center gap-2 text-ink-soft">
                            <Mail aria-hidden="true" className="size-3.5" />
                            Email
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <a href={`mailto:${profile.email}`} className="link text-lg break-all">
                                {profile.email}
                            </a>
                            <CopyEmail email={profile.email} />
                        </div>
                    </div>

                    <ul className="mt-4 divide-y divide-line border-y border-line">
                        {channels.map((channel) => (
                            <li key={channel.label}>
                                <a
                                    href={channel.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center gap-3 py-3.5 transition-colors hover:text-terra"
                                >
                                    <channel.icon aria-hidden="true" className="size-[18px] text-lagoon" />
                                    <span className="font-semibold">{channel.label}</span>
                                    <span className="text-ink-soft">{channel.detail}</span>
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="ml-auto size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                    <span className="sr-only"> (nouvel onglet)</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                <Reveal className="lg:col-span-7" delay={0.08}>
                    <div className="relative rounded-2xl border-2 border-ink bg-surface p-6 shadow-[8px_8px_0_var(--terra)] sm:p-8">
                        <h3 className="mb-1 text-2xl font-semibold">Écrivez-moi ici</h3>
                        <p className="mb-6 text-ink-soft">Le message arrive directement dans ma boîte mail.</p>
                        <ContactForm email={profile.email} />
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
