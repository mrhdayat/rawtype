"use client";

import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Hero from "@/components/Hero";
import VerticalStory from "@/components/VerticalStory";
import ProjectGallery from "@/components/ProjectGallery";
import BrutalistForm from "@/components/BrutalistForm";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="min-h-screen relative">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {!isLoading && (
        <div className="w-full flex flex-col">
          <Hero />
          <VerticalStory />
          <ProjectGallery />
          <BrutalistForm />
          <Footer />
        </div>
      )}
    </main>
  );
}
