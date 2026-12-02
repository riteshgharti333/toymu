import { Suspense } from "react";
import About from "./_components/site/About";
import CommunityVoices from "./_components/site/CommunityVoices";
import Gallery from "./_components/site/Gallery";
import Hero from "./_components/site/Hero";
import Impact from "./_components/site/Impact";
import News from "./_components/site/News";
import Partners from "./_components/site/Partners";
import Projects from "./_components/site/Projects";
import WorkingSectors from "./_components/site/WorkingSectors";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <WorkingSectors />
      <Projects />
      <Impact />
      <News />
      <Gallery />
      <Partners />
      <Suspense
        fallback={<div className="min-h-[520px] animate-pulse bg-mist/40" />}
      >
        <CommunityVoices />
      </Suspense>
    </>
  );
}
