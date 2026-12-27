import projects from '../data/projects'
import ProjectCard from './ProjectCard'

function Projects() {
  return (
    <section id="projects" className="scroll-mt-[76px] px-[7%] py-[65px] text-center md:px-[12%] md:py-[90px]">
      <p className="mb-5 text-xs font-medium tracking-[3px] text-sky-500">MY RECENT WORK</p>
      <h2 className="mb-6 text-[29px] font-bold text-sky-500 md:text-[35px]">My Projects</h2>
      <p className="mx-auto max-w-[700px] leading-[1.9] text-slate-600 dark:text-slate-400">
        My featured Hackathon project.
      </p>
      <div className="mx-auto mt-10 grid max-w-[500px] grid-cols-1 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
