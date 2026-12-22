import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Archive from "@/components/Archive";
import Contact, { Footer } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Archive />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
