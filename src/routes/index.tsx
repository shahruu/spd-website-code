import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/lib/anim";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { Publications } from "@/components/site/Publications";
import { Industries } from "@/components/site/Industries";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saurav Publishers and Distribution — Publishing, Distribution & Supply" },
      { name: "description", content: "SPD delivers books, educational resources, scientific publications and institutional supply solutions across Bangladesh and beyond." },
      { property: "og:title", content: "Saurav Publishers and Distribution" },
      { property: "og:description", content: "Publishing • Distribution • Import • Export • Supply" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Publications />
        <Industries />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
