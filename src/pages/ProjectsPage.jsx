import projects from "../data/projects";

export default function ProjectsPage() {
  return (
    <section className="min-h-screen bg-slate-900 px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-4 text-4xl font-bold text-cyan-400">
          My Projects
        </h1>

        <p className="mb-8 text-slate-300">
          Explore my development projects and technologies.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-xl border border-slate-700 bg-slate-800 p-6"
            >
              <div className="mb-3 text-4xl">
                {project.icon}
              </div>

              <h2 className="mb-3 text-2xl font-bold text-cyan-400">
                {project.title}
              </h2>

              <p className="mb-4 text-slate-300">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-slate-700 px-3 py-1 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-cyan-400 underline"
                >
                  Live Demo
                </a>
              )}

              {project.repositoryUrl && (
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 ml-4 inline-block text-cyan-400 underline"
                >
                  GitHub
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}