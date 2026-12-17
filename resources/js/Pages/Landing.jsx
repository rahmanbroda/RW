import { Head } from '@inertiajs/react';
import Navbar from '@/components/landing/navbar';
import LandingFooter from '@/components/landing/footer';
import Hero from '@/components/landing/hero';
import RosterSection from '@/components/landing/profile';
import StructureSection from '@/components/landing/structure';
import { NewsSection, AnnouncementSection } from '@/components/landing/news';
import TransparencySection from '@/components/landing/transparency';
import EventsSection from '@/components/landing/events';
import EmergencySection from '@/components/landing/emergency';
import LoginSection from '@/components/landing/login';
import { rwProfile } from '@/data/landing';

function Landing() {
    return (
        <>
            <Head title={`Portal Warga ${rwProfile.name}`}>
                <meta
                    name="description"
                    content={`Portal resmi ${rwProfile.name}, ${rwProfile.kelurahan}. Informasi warga, transparansi kas RT/RW, layanan surat pengantar digital, dan agenda lingkungan.`}
                />
                <meta name="theme-color" content="#0f766e" />
                <link rel="manifest" href="/manifest.webmanifest" />
            </Head>

            <div className="flex min-h-svh flex-col">
                <Navbar rw={rwProfile} />
                <main className="flex-1">
                    <Hero />
                    <RosterSection />
                    <StructureSection />
                    <TransparencySection />
                    <NewsSection />
                    <AnnouncementSection />
                    <EventsSection />
                    <EmergencySection />
                    <LoginSection />
                </main>
                <LandingFooter />
            </div>
        </>
    );
}

export default Landing;
