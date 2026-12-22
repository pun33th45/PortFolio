import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import ChatLauncher from "@/components/ChatLauncher";
import IntroGate from "@/components/intro/IntroGate";
import IntroCover from "@/components/intro/IntroCover";
import { introRun, introScript } from "@/components/intro/introScript";

// After a mouse or touch click on a new-tab link, drop its focus. Otherwise, coming back to this tab
// with a keyboard shortcut (Ctrl+W, Ctrl+Tab) makes Chrome draw a keyboard focus ring on it.
// Keyboard activation (click detail 0) keeps focus where it is.
const blurNewTabLinks = `addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[target="_blank"]');if(a&&e.detail)a.blur()},true)`;

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <script dangerouslySetInnerHTML={{ __html: blurNewTabLinks }} />
      <IntroCover />
      <IntroGate />
      <Nav />
      <main>
        <Hero />
        {/* Runs the intro as soon as the h1 above is parsed (see introScript.ts). */}
        <script dangerouslySetInnerHTML={{ __html: introRun }} />
        <Work />
        <Experience />
      </main>
      <Contact />
      <ChatLauncher />
    </>
  );
}
