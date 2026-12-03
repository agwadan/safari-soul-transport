import type { Metadata } from "next";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import SafariSoulStandard from "@/components/home/SafariSoulStandard";
import FleetShowcase from "@/components/home/FleetShowcase";
import MobilityServices from "@/components/home/MobilityServices";
import HowItWorks from "@/components/home/HowItWorks";
import TrustCredentials from "@/components/home/TrustCredentials";
import { getKesToUsdRate } from "@/app/lib/exchange-rate";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const businessStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://airport.safarisoul.africa/#organization",
      name: "SafariSoul",
      url: "https://airport.safarisoul.africa/",
      description:
        "Airport transfer and chauffeur services in Kenya and Uganda.",
      email: "info@safarisoul.africa",
      telephone: ["+254792485814", "+256705530039"],
    },
    {
      "@type": "TaxiService",
      "@id": "https://airport.safarisoul.africa/#airport-transfers",
      name: "SafariSoul Airport Transfers",
      url: "https://airport.safarisoul.africa/",
      provider: { "@id": "https://airport.safarisoul.africa/#organization" },
      areaServed: [
        { "@type": "Country", name: "Kenya" },
        { "@type": "Country", name: "Uganda" },
      ],
    },
  ],
};

export default async function Page() {
  const kesToUsd = await getKesToUsdRate();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <TopBar />
      <Header />
      <main>
        <Hero kesToUsd={kesToUsd} />
        <SafariSoulStandard />
        <FleetShowcase kesToUsd={kesToUsd} />
        <MobilityServices />
        <HowItWorks />
        {/* <TrustCredentials /> */}
      </main>
      <Footer />
    </>
  );
}
