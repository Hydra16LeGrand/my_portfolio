import SiteHeader from "@/components/site-header";
import Hero from "@/components/hero";
import Approach from "@/components/approach";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import Certifications from "@/components/certifications";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Assistant from "@/components/assistant";
import { isAssistantConfigured } from "@/lib/assistant-config";

export default function Home() {
    return (
        <>
            <SiteHeader />
            <main id="contenu">
                <Hero />
                <Approach />
                <Projects />
                <Experience />
                <Skills />
                <Certifications />
                <Contact />
            </main>
            <Footer />
            {/* Affiché seulement si la clé d'API est configurée au build. */}
            {isAssistantConfigured() ? <Assistant /> : null}
        </>
    );
}
