function ProjectCard({ project }) {
  return (
    <article className="rounded-[18px] border border-slate-200 bg-white p-[22px] text-left shadow-sm transition hover:-translate-y-2 hover:border-sky-400 hover:shadow-[0_12px_30px_rgba(56,189,248,0.12)] md:p-7 dark:border-[#263954] dark:bg-[#111c30]">
      <div className="mb-[22px] flex h-[150px] items-center justify-center rounded-xl bg-sky-50 text-[65px] dark:bg-[#1b2b45]">
        {project.icon}
      </div>
      <h3 className="mb-3 text-[21px] font-bold text-slate-900 dark:text-white">{project.title}</h3>
      <p className="text-sm leading-[1.8] text-slate-600 dark:text-slate-400">{project.description}</p>
      <div className="my-5 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span key={technology} className="rounded-md bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 dark:bg-[#1e3450] dark:text-sky-400">
            {technology}
          </span>
        ))}
      </div>
      {project.liveUrl || project.repositoryUrl ? (
        <div className="flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg bg-sky-400 px-5 py-3 font-semibold text-[#080d1a] no-underline transition hover:-translate-y-1 hover:bg-sky-500"
            >
              View Project
            </a>
          )}
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg border border-sky-500 px-5 py-3 font-semibold text-sky-600 no-underline transition hover:-translate-y-1 hover:bg-sky-400 hover:text-[#080d1a] dark:text-sky-400"
            >
              GitHub
            </a>
          )}
        </div>
      ) : null}
    </article>
  )
}

export default ProjectCard
