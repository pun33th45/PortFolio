import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import FeaturedReveal from "@/components/FeaturedReveal";
import Experience from "@/components/Experience";
import Contact, { Footer } from "@/components/Contact";
import ChatLauncher from "@/components/ChatLauncher";
import IntroGate from "@/components/intro/IntroGate";
import IntroCover from "@/components/intro/IntroCover";
import { introRun, introScript } from "@/components/intro/introScript";

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <IntroCover />
      <IntroGate />
      <Nav />
      <main>
        <Hero />
        {/* Runs the intro as soon as the h1 above is parsed (see introScript.ts). */}
        <script dangerouslySetInnerHTML={{ __html: introRun }} />
        <FeaturedReveal />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ChatLauncher />
    </>
  );
}
