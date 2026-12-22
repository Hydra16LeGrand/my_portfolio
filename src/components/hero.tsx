import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import portrait from "../../public/images/amara-baradji-portrait.jpg";
import { keyFacts, profile } from "@/content/site";

export default function Hero() {
    return (
        <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
            <div className="mx-auto grid max-w-6xl gap-14 px-5 pt-14 pb-16 sm:px-8 md:pt-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-24 lg:pb-20">
                <div className="lg:col-span-7">
                    <p className="eyebrow mb-6 text-lagoon">
                        Bonjour, je suis {profile.name} · {profile.role}
                    </p>
                    <h1
                        id="hero-title"
                        className="text-[2.6rem] leading-[1.04] font-semibold sm:text-6xl lg:text-[4.1rem]"
                    >
                        Je mène les projets IA{" "}
                        <span className="highlight">du besoin métier à la mise en service.</span>
                    </h1>
                    <p className="mt-7 max-w-xl text-lg text-ink-soft sm:text-xl sm:leading-relaxed">
                        J&apos;aide les équipes à confier à l&apos;IA le travail répétitif : lire des documents,
                        vérifier des données, faire avancer un dossier d&apos;un outil à l&apos;autre. Je conçois ces
                        solutions sur Azure, avec une règle simple : l&apos;IA fait ce qu&apos;elle sait bien faire, et
                        un humain valide quand elle hésite. J&apos;ai aussi{" "}
                        <strong className="font-semibold text-ink">dirigé une équipe de 6 développeurs</strong>.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <a href="#projets" className="btn btn-primary">
                            Voir mes projets
                            <ArrowDown aria-hidden="true" className="size-4" />
                        </a>
                        <a href="#contact" className="btn btn-ghost">
                            M&apos;écrire
                        </a>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[21rem] lg:col-span-5 lg:mr-4 lg:ml-auto">
                    <div className="photo-frame -rotate-2">
                        <Image
                            src={portrait}
                            alt={`Portrait de ${profile.name}`}
                            placeholder="blur"
                            priority
                            sizes="(min-width: 1024px) 21rem, 19rem"
                            className="h-auto w-full"
                        />
                    </div>
                    <span className="sticker absolute -top-4 -left-3 inline-flex items-center gap-1.5 rotate-[-6deg] sm:-left-8">
                        <MapPin aria-hidden="true" className="size-3.5 text-terra" />
                        Abidjan, Côte d&apos;Ivoire
                    </span>
                    <span className="sticker absolute -right-2 bottom-8 rotate-[4deg] bg-sun text-[#1d2b27] sm:-right-6">
                        IA générative depuis 2023
                    </span>
                </div>
            </div>

            <div className="mx-auto max-w-6xl px-5 pb-6 sm:px-8">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t-2 border-ink pt-8 lg:grid-cols-4">
                    {keyFacts.map((fact) => (
                        <div key={fact.value} className="flex flex-col gap-1.5">
                            <dt className="font-display text-4xl font-semibold tracking-tight text-terra sm:text-[2.75rem]">
                                {fact.value}
                            </dt>
                            <dd className="text-sm leading-snug text-ink-soft">{fact.label}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
