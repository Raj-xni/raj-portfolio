import ProjectCard from './ProjectCard.jsx';

export default function Projects() {
  return (
    // The divider (Figma: Rectangle 11, 1440px — the full page width, not
    // the 1278px content column) has to live on this full-bleed wrapper,
    // not the padded inner container below. Keeping it on the padded
    // container cut it short before the hero portrait's bleed/right edge.
    <section id="projects" className="border-t border-divider/20">
      <div className="mx-auto max-w-[1278px] px-6 py-24 sm:px-10">
        <h2 className="font-pixel text-[31px] text-white">Projects.</h2>

        <div className="mt-16 flex flex-col gap-24 md:gap-36">
          <ProjectCard number="01" reverse={false} />
          <ProjectCard number="02" reverse={true} />
          <ProjectCard number="03" reverse={false} />
        </div>

        <p className="mt-24 text-center font-pixel text-[25px] text-white md:mt-32">
          More projects on the way.
        </p>
      </div>
    </section>
  );
}
