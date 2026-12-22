import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Contact, { Footer } from "@/components/Contact";
import ChatLauncher from "@/components/ChatLauncher";
import IntroGate from "@/components/intro/IntroGate";
import DevToggle from "@/components/DevToggle";
import { introScript } from "@/components/intro/introScript";

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      {/* Static first frame of the intro (shown only while data-intro is play/run); the real page is underneath. */}
      <div id="intro-cover" className="fixed inset-0 z-[55] items-end justify-end bg-paper p-5">
        <button className="rounded-full border border-rule bg-paper/90 px-4 py-2 text-sm text-muted shadow-soft">Skip intro</button>
      </div>
      <IntroGate />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ChatLauncher />
      {process.env.NODE_ENV === "development" && <DevToggle />}
    </>
  );
}
