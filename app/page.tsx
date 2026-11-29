"use client";

import Nav from "@/components/site/Nav";
import Contact from "@/components/site/Contact";
import {
  Hero,
  ServiceIndex,
  CourseCreators,
  MetaAds,
  AISystems,
  LocalSEO,
  Process,
  FAQ,
  Footer,
} from "@/components/site/Sections";
import { SiteProvider, useReveal, useSite } from "@/components/site/ui";

export default function Home() {
  return <SiteProvider><HomeContent /></SiteProvider>;
}

function HomeContent() {
  const { locale } = useSite();
  useReveal(locale);

  return (
    <>
      <a className="skip-link" href="#main">
        {locale === "tr" ? "İçeriğe atla" : "Skip to content"}
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <ServiceIndex />
        <CourseCreators />
        <MetaAds />
        <AISystems />
        <LocalSEO />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
