"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CaptureSection from "@/components/CaptureSection";
import VaultSection from "@/components/VaultSection";
import ReplaySection from "@/components/ReplaySection";
import RestoreSection from "@/components/RestoreSection";
import ConnectSection from "@/components/ConnectSection";
import SpecsSection from "@/components/SpecsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import WaitlistSection from "@/components/WaitlistSection";

export default function Home() {
  return (
    <main className="relative bg-black">
      <Navbar />
      <HeroSection />
      <CaptureSection />
      <VaultSection />
      <ReplaySection />
      <RestoreSection />
      <ConnectSection />
      <SpecsSection />
      <TestimonialsSection />
      <WaitlistSection />
    </main>
  );
}
