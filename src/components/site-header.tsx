"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";
import { navigation, profile } from "@/content/site";

export default function SiteHeader() {
    const [open, setOpen] = useState(false);

    // Échap referme le menu mobile
    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
                <a href="#top" className="group flex items-baseline gap-2 whitespace-nowrap" onClick={() => setOpen(false)}>
                    <span className="font-display text-xl font-semibold tracking-tight">{profile.name}</span>
                    <span aria-hidden="true" className="size-2 rounded-full bg-terra transition-transform group-hover:scale-125" />
                </a>

                <nav aria-label="Navigation principale" className="hidden lg:block">
                    <ul className="flex items-center gap-1">
                        {navigation.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    className="rounded-md px-3 py-2 text-[0.95rem] text-ink-soft transition-colors hover:bg-sand hover:text-ink"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-1">
                    <ThemeToggle />
                    <button
                        type="button"
                        className="inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand lg:hidden"
                        aria-expanded={open}
                        aria-controls="menu-mobile"
                        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                        onClick={() => setOpen((value) => !value)}
                    >
                        {open ? <X className="size-5" /> : <Menu className="size-5" />}
                    </button>
                </div>
            </div>

            <nav
                id="menu-mobile"
                aria-label="Navigation mobile"
                hidden={!open}
                className="border-t border-line bg-paper lg:hidden"
            >
                <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
                    {navigation.map((item) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="flex items-center justify-between rounded-md px-2 py-3 text-lg font-medium text-ink hover:bg-sand"
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
