import { ArrowUp } from "lucide-react";
import { profile } from "@/content/site";

export default function Footer() {
    return (
        <footer className="border-t-2 border-ink">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-ink-soft sm:px-8">
                <p>
                    © {new Date().getFullYear()} {profile.name} · {profile.role} à Abidjan
                </p>
                <a href="#top" className="inline-flex items-center gap-1.5 font-medium hover:text-ink">
                    Haut de page
                    <ArrowUp aria-hidden="true" className="size-4" />
                </a>
            </div>
        </footer>
    );
}
