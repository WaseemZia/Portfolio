import { Hero } from "@/components/sections/Hero";
import { Expertise } from "@/components/sections/Expertise";
import { WorkIntro } from "@/components/sections/WorkIntro";
import { Featured } from "@/components/sections/Featured";
import { Collection } from "@/components/sections/Collection";
import { CtaBand } from "@/components/sections/CtaBand";
import { Experience } from "@/components/sections/Experience";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Expertise />
      <WorkIntro />
      <Featured />
      <Collection />
      <CtaBand />
      <Experience />
      <About />
      <Contact />
    </>
  );
}
