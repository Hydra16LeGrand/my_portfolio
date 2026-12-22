import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";
import RevealObserver from "@/components/reveal-observer";
import SmoothScroll from "@/components/smooth-scroll";

const fraunces = Fraunces({
    subsets: ["latin", "latin-ext"],
    axes: ["SOFT", "opsz"],
    variable: "--font-fraunces",
    display: "swap",
});

const figtree = Figtree({
    subsets: ["latin", "latin-ext"],
    variable: "--font-figtree",
    display: "swap",
});

const plexMono = IBM_Plex_Mono({
    subsets: ["latin"],
    weight: ["400", "500"],
    variable: "--font-plex-mono",
    display: "swap",
});

const title = "Amara Baradji · Architecte IA à Abidjan";
const description =
    "Je mène les projets IA du besoin métier à la mise en service : agents IA, traitement de documents, RAG et architecture Azure, avec un humain au bon endroit.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "Architecte IA",
        "AI Engineer",
        "Agents IA",
        "RAG",
        "Azure",
        "Azure AI Foundry",
        "Traitement de documents",
        "Abidjan",
        "Côte d'Ivoire",
    ],
    authors: [{ name: "Amara Baradji" }],
    openGraph: {
        title,
        description,
        type: "website",
        locale: "fr_FR",
    },
};

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#fbf6ee" },
        { media: "(prefers-color-scheme: dark)", color: "#14201c" },
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="fr"
            suppressHydrationWarning
            className={`${fraunces.variable} ${figtree.variable} ${plexMono.variable}`}
        >
            <body className="antialiased">
                <a
                    href="#contenu"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
                >
                    Aller au contenu
                </a>
                <Providers>{children}</Providers>
                <SmoothScroll />
                <RevealObserver />
            </body>
        </html>
    );
}
