"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const subscribe = () => () => {};

// Vrai seulement dans le navigateur : évite un écart entre le rendu serveur et le client.
function useIsClient() {
    return useSyncExternalStore(subscribe, () => true, () => false);
}

export default function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const isClient = useIsClient();
    const isDark = isClient && resolvedTheme === "dark";

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Passer au thème clair" : "Passer au thème sombre"}
            className="inline-flex size-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-sand hover:text-ink"
        >
            {isClient ? isDark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" /> : null}
        </button>
    );
}
