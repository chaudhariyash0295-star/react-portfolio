const skills = [
  ['🌐', 'HTML5', 'Building structured and semantic web pages.'],
  ['🎨', 'CSS3', 'Creating beautiful and responsive designs.'],
  ['⚡', 'JavaScript', 'Adding interactive features to websites.'],
  ['⚛️', 'React', 'Building modern component-based interfaces.'],
]

function Skills() {
  return (
    <section id="skills" className="scroll-mt-[76px] px-[7%] py-[65px] text-center md:px-[12%] md:py-[90px]">
      <p className="mb-5 text-xs font-medium tracking-[3px] text-sky-500">WHAT I KNOW</p>
      <h2 className="mb-6 text-[29px] font-bold text-sky-500 md:text-[35px]">My Technical Skills</h2>
      <p className="mx-auto max-w-[700px] leading-[1.9] text-slate-600 dark:text-slate-400">
        Technologies I use to create modern and responsive websites.
      </p>
      <div className="mt-10 grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-4">
        {skills.map(([icon, name, description]) => (
          <div key={name} className="rounded-[16px] border border-slate-200 bg-white px-5 py-[35px] transition hover:-translate-y-2 hover:border-sky-400 hover:shadow-[0_10px_30px_rgba(56,189,248,0.12)] dark:border-[#263954] dark:bg-[#111c30]">
            <div className="mb-5 text-[42px]">{icon}</div>
            <h3 className="mb-3 text-[21px] font-bold text-sky-600 dark:text-sky-400">{name}</h3>
            <p className="text-sm leading-[1.7] text-slate-600 dark:text-slate-400">{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
