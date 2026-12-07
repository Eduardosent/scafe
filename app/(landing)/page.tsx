import { Events, ExperiencesSection, Footer, GallerySection, Hero, ReservationSection, SpotlightSection } from "@/components/landing";

export default function Home() {
    return (
        <>
            <Hero />
            <SpotlightSection />
            <ExperiencesSection />
            <GallerySection />
            <Events />
            <ReservationSection />
            <Footer />
        </>
    )
}