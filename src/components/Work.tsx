import ProjectIndex from "./ProjectIndex";
import WorkReel from "./WorkReel";
import { SectionHeading } from "./ui";

export default function Work() {
  return (
    <section id="work">
      <WorkReel />
      <div id="work-list" className="mx-auto max-w-page scroll-mt-16 px-5 py-10 sm:px-8 md:py-14">
        <SectionHeading title="Selected work" intro="Retrieval, voice, vision and test automation. Each project opens on GitHub." />
        <ProjectIndex />
      </div>
    </section>
  );
}
