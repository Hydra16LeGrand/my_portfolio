"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) return;
        const timer = window.setTimeout(() => setCopied(false), 2000);
        return () => window.clearTimeout(timer);
    }, [copied]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
        } catch {
            // Presse-papiers indisponible : l'adresse reste visible et sélectionnable.
        }
    };

    return (
        <>
            <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-sm font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
                {copied ? <Check aria-hidden="true" className="size-3.5 text-lagoon" /> : <Copy aria-hidden="true" className="size-3.5" />}
                {copied ? "Copiée" : "Copier"}
            </button>
            <span role="status" className="sr-only">
                {copied ? "Adresse email copiée" : ""}
            </span>
        </>
    );
}
