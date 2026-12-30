"use client";

import { EditorialHeroShowcase } from "@/components/EditorialHeroShowcase";
import { Services } from "@/components/Services";
import { Especialistas } from "@/components/Especialistas";
import { Testimonials } from "@/components/Testimonials";
import { LocationMap } from "@/components/LocationMap";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      <EditorialHeroShowcase />
      <Services />
      <Especialistas />
      <Testimonials />
      <LocationMap />
      <Footer />
    </div>
  );
}
