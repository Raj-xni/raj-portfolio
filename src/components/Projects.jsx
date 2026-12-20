import ProjectCard from './ProjectCard.jsx';

export default function Projects() {
  return (
    // The divider (Figma: Rectangle 11, 1440px — the full page width, not
    // the 1278px content column) has to live on this full-bleed wrapper,
    // not the padded inner container below. Keeping it on the padded
    // container cut it short before the hero portrait's bleed/right edge.
    <section id="projects" className="border-t border-divider/20">
      <div className="mx-auto max-w-[1278px] px-6 py-16 sm:px-10 sm:py-24">
        <h2 className="font-pixel text-4xl text-white sm:text-[31px]">Projects.</h2>

        <div className="mt-10 flex flex-col gap-16 sm:mt-16 sm:gap-24 md:gap-36">
          <ProjectCard number="01" reverse={false} />
          <ProjectCard number="02" reverse={true} />
          <ProjectCard number="03" reverse={false} />
        </div>

        <p className="mt-14 text-center font-pixel text-xl text-white sm:mt-24 sm:text-[25px] md:mt-32">
          More projects on the way.
        </p>
      </div>
    </section>
  );
}
