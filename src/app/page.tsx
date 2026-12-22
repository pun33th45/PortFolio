import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Contact, { Footer } from "@/components/Contact";
import ChatLauncher from "@/components/ChatLauncher";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ChatLauncher />
    </>
  );
}
