import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { PracticeAreas } from "@/components/sections/PracticeAreas";
import { Testimonials } from "@/components/sections/Testimonials";
import { Fees } from "@/components/sections/Fees";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

import { LegalBotWidget } from "@/components/features/LegalBotWidget";
import { CustomCursor } from "@/components/features/CustomCursor";
import { config } from "@/config";

export function Home() {
    return (
        <main className="bg-[#030303] text-white relative selection:bg-[#C6A87C] selection:text-black">
            <Navbar />
            <Hero />
            <PracticeAreas />
            <Testimonials />
            <Fees />
            <Contact />
            <Footer />

            {/* Active Features */}
            <LegalBotWidget
                webhookUrl={config.chatbot.webhookUrl}
                clientId={config.landingClientId}
            />
            <CustomCursor />
        </main>
    );
}