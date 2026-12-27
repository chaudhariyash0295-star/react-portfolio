const contactCards = [
  { icon: '📧', title: 'Email Me', description: "Let's connect through email.", label: 'Send Email', href: 'mailto:yash.ljcca@gmail.com', external: false },
  { icon: '💼', title: 'LinkedIn', description: 'Connect with me professionally.', label: 'Visit LinkedIn', href: 'https://www.linkedin.com/in/yash-chaudhari-9a4699322', external: true },
  { icon: '💻', title: 'GitHub', description: 'Explore my coding projects.', label: 'Visit GitHub', href: 'https://github.com/chaudhariyash0295-star', external: true },
]

function Contact() {
  return (
    <section id="contact" className="scroll-mt-[76px] bg-sky-50 px-[7%] py-[65px] text-center md:px-[12%] md:py-[90px] dark:bg-[#0b1220]">
      <p className="mb-5 text-xs font-medium tracking-[3px] text-sky-500">GET IN TOUCH</p>
      <h2 className="mb-6 text-[29px] font-bold text-sky-500 md:text-[35px]">Contact Me</h2>
      <p className="mx-auto max-w-[700px] leading-[1.9] text-slate-600 dark:text-slate-400">
        Have a project or opportunity? Let's connect and work together.
      </p>
      <div className="mx-auto mt-10 grid max-w-[1100px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {contactCards.map((card) => (
          <div key={card.title} className="rounded-[16px] border border-slate-200 bg-white px-5 py-[35px] transition hover:-translate-y-2 hover:border-sky-400 hover:shadow-[0_10px_30px_rgba(56,189,248,0.12)] dark:border-[#263954] dark:bg-[#111c30]">
            <div className="mb-[18px] text-[42px]">{card.icon}</div>
            <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">{card.title}</h3>
            <p className="mb-[22px] text-sm text-slate-600 dark:text-slate-400">{card.description}</p>
            {card.href ? (
              <a
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                className="inline-block rounded-lg border border-sky-500 px-5 py-2.5 text-sky-600 no-underline transition hover:bg-sky-400 hover:text-[#080d1a] dark:text-sky-400"
              >
                {card.label}
              </a>
            ) : (
              <span className="inline-block rounded-lg border border-slate-300 px-5 py-2.5 text-sm text-slate-400 dark:border-slate-700 dark:text-slate-500">
                {card.label}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Contact
