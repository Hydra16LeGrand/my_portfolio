import { ArrowDown, ArrowRight, UserRound } from "lucide-react";
import type { FlowStep } from "@/content/projects";

type FlowProps = {
    steps: FlowStep[];
    note: string;
    label: string;
};

// Schéma du parcours d'un traitement : vertical sur téléphone, horizontal sur grand écran.
export default function Flow({ steps, note, label }: FlowProps) {
    return (
        <figure className="rounded-2xl border border-line bg-sand p-5 sm:p-6">
            <ol aria-label={label} className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
                {steps.map((step, index) => (
                    <li key={step.title} className="flex flex-col items-stretch lg:flex-1 lg:flex-row lg:items-center">
                        <div
                            className={`flex-1 rounded-xl border p-3.5 lg:h-full ${
                                step.human
                                    ? "border-ink bg-sun text-[#1d2b27]"
                                    : "border-line bg-surface text-ink"
                            }`}
                        >
                            <p className="flex items-center gap-1.5 text-[0.95rem] font-semibold leading-tight">
                                {step.human ? <UserRound aria-hidden="true" className="size-4 shrink-0" /> : null}
                                {step.title}
                            </p>
                            <p
                                className={`mt-1 text-[0.8125rem] leading-snug ${
                                    step.human ? "text-[#1d2b27]/80" : "text-ink-soft"
                                }`}
                            >
                                {step.detail}
                            </p>
                        </div>
                        {index < steps.length - 1 ? (
                            <span aria-hidden="true" className="flex justify-center py-0.5 text-muted lg:px-1 lg:py-0">
                                <ArrowDown className="size-4 lg:hidden" />
                                <ArrowRight className="hidden size-4 lg:block" />
                            </span>
                        ) : null}
                    </li>
                ))}
            </ol>
            <figcaption className="mt-4 text-sm text-ink-soft">{note}</figcaption>
        </figure>
    );
}
