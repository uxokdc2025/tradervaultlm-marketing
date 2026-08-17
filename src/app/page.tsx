import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { FeatureSections } from "@/components/feature-sections";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <FeatureSections />
      </main>
      <Footer />
    </div>
  );
}
