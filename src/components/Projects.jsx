import ProjectCard from './ProjectCard.jsx';

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-[1278px] border-t border-divider/20 px-6 py-24 sm:px-10"
    >
      <h2 className="font-pixel text-[31px] text-white">Projects.</h2>

      <div className="mt-16 flex flex-col gap-24 md:gap-36">
        <ProjectCard number="01" reverse={false} />
        <ProjectCard number="02" reverse={true} />
        <ProjectCard number="03" reverse={false} />
      </div>

      <p className="mt-24 text-center font-pixel text-[25px] text-white md:mt-32">
        More projects on the way.
      </p>
    </section>
  );
}
