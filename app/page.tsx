import { Hero } from "../components/sections/hero";
import { PageTransition } from "../components/layout/page-transition";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
    </PageTransition>
  );
}