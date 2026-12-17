"use client";

import { useCallback, useState } from "react";

import { AboutPanchshil } from "@/components/features/home/AboutPanchshil";
import { Amenities } from "@/components/features/home/Amenities";
import { Closing } from "@/components/features/home/Closing";
import { Connectivity } from "@/components/features/home/Connectivity";
import { Ecosystem } from "@/components/features/home/Ecosystem";
import { FloorPlans } from "@/components/features/home/FloorPlans";
import { Hero } from "@/components/features/home/Hero";
import { Residences } from "@/components/features/home/Residences";
import { VillaDiscovery } from "@/components/features/home/VillaDiscovery";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ShowcaseDialog } from "@/components/layout/ShowcaseDialog";
import { SiteVisitDialog } from "@/components/layout/SiteVisitDialog";
import { Toast } from "@/components/ui/Toast";
import { homeContent } from "@/data/home";

interface ToastMessage {
  title: string;
  description: string;
}

export function HomePage() {
  const [showcase, setShowcase] = useState(false);
  const [siteVisit, setSiteVisit] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const openShowcase = useCallback(() => setShowcase(true), []);
  const openVisit = useCallback(() => setSiteVisit(true), []);
  const clearToast = useCallback(() => setToast(null), []);
  const showToast = useCallback((title: string, description: string) => {
    setToast({ title, description });
  }, []);

  return (
    <>
      <Header onShowcase={openShowcase} />
      <main id="top">
        <Hero data={homeContent.hero} />
        <Ecosystem data={homeContent.ecosystem} />
        <VillaDiscovery data={homeContent.villa} />
        <Residences data={homeContent.residences} />
        <Amenities data={homeContent.amenities} />
        <FloorPlans data={homeContent.plans} />
        <Connectivity data={homeContent.connectivity} />
        <AboutPanchshil data={homeContent.legacy} />
        <Closing data={homeContent.closing} onShowcase={openShowcase} onSiteVisit={openVisit} />
      </main>
      <Footer data={homeContent.footer} />
      <ShowcaseDialog open={showcase} onClose={() => setShowcase(false)} onSuccess={showToast} />
      <SiteVisitDialog open={siteVisit} onClose={() => setSiteVisit(false)} onSuccess={showToast} />
      {toast ? (
        <Toast title={toast.title} description={toast.description} onDone={clearToast} />
      ) : null}
    </>
  );
}
