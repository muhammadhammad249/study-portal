"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/student/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/layout/ChatWidget";
import Hero from "@/components/home/Hero";
import FeatureStrip from "@/components/home/FeatureStrip";
import HowItWorks from "@/components/home/HowItWorks";
import WhyUs from "@/components/home/WhyUs";
import DataSection from "@/components/home/DataSection";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";
import BookingFlowModal from "@/components/student/BookingFlowModal";
import CloudBrowserView from "@/components/browser/CloudBrowserView";

export default function HomeClient({
  user,
  application,
  session,
}) {
  const searchParams = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showBrowserView, setShowBrowserView] = useState(false);
  const [browserState, setBrowserState] = useState(() => ({
    centres: application?.centres || [],
    startDate: application?.startDate || "",
    endDate: application?.endDate || "",
    foundSlot: session?.foundSlot || null,
    uniqueToken: session?.uniqueToken || "",
    sharePath: "",
    alertsActive: session?.status === "ACTIVE",
  }));

  useEffect(() => {
    if (searchParams?.get("start") === "1") {
      const timer = setTimeout(() => setIsModalOpen(true), 0);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  const handleLaunched = (launchedData) => {
    setIsModalOpen(false);
    setBrowserState({
      centres: launchedData.centres || [],
      startDate: launchedData.startDate || "",
      endDate: launchedData.endDate || "",
      foundSlot: launchedData.foundSlot || null,
      uniqueToken: launchedData.session?.uniqueToken || "",
      sharePath: launchedData.sharePath || "",
      alertsActive: true,
    });
    setShowBrowserView(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-main)]">
      <Navbar
        hasActiveSession={browserState.alertsActive}
        onGetStarted={() => setIsModalOpen(true)}
      />

      <main className="flex-1">
        {showBrowserView ? (
          <CloudBrowserView
            centres={browserState.centres}
            startDate={browserState.startDate}
            endDate={browserState.endDate}
            foundSlot={browserState.foundSlot}
            uniqueToken={browserState.uniqueToken}
            sharePath={browserState.sharePath}
            alertsActive={browserState.alertsActive}
            onStopAlerts={() =>
              setBrowserState((prev) => ({ ...prev, alertsActive: false }))
            }
            onClose={() => setShowBrowserView(false)}
          />
        ) : (
          <>
            <Hero onStart={() => setIsModalOpen(true)} />
            <FeatureStrip />
            <HowItWorks />
            <WhyUs />
            <DataSection />
            <FAQ />
            <CTA onStart={() => setIsModalOpen(true)} />
          </>
        )}
      </main>

      <Footer />
      <ChatWidget />

      <BookingFlowModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={user}
        initialApplication={application}
        onLaunched={handleLaunched}
      />
    </div>
  );
}
