import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Products from "@/components/Products";
import Services from "@/components/Services";
import WhyMysoft from "@/components/WhyMysoft";
import Projects from "@/components/Projects";
import Trust from "@/components/Trust";
import FinalCTA from "@/components/FinalCTA";

export const metadata = {
  title: "Mysoft Accueil",
  description:
    "Mysoft conçoit des solutions technologiques et accompagne les organisations dans leur transformation numérique.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Mysoft — Solutions technologiques",
    description:
      "Mysoft conçoit des solutions technologiques et accompagne les organisations dans leur transformation numérique.",
    url: "https://www.mysoft-inc.com",
    siteName: "Mysoft",
    locale: "fr_CD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mysoft — Solutions technologiques",
    description:
      "Des solutions technologiques pour accompagner la transformation numérique.",
  },
};

// Le contenu (services, projets) vient de Convex : page rendue à chaque visite.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Hero />

      <Stats />

      <Products />

      <Services />

      <WhyMysoft />

      <Projects />

      <Trust />

      <FinalCTA />
    </>
  );
}