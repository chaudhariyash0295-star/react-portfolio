import { useState } from 'react'

function Hero() {
  const [profilePhotoLoaded, setProfilePhotoLoaded] = useState(false)

  return (
    <section id="home" className="flex min-h-[85vh] flex-col-reverse items-center justify-center gap-12 px-[7%] py-[70px] text-center md:px-[12%] lg:flex-row lg:justify-between lg:text-left [background:radial-gradient(circle_at_80%_40%,#dbeafe,#f8fafc_55%)] dark:[background:radial-gradient(circle_at_80%_40%,#172b50,#080d1a_55%)]">
      <div className="max-w-[650px] animate-[fadeUp_1s_ease]">
        <p className="mb-5 text-xs font-medium tracking-[3px] text-sky-500">WELCOME TO MY PORTFOLIO</p>
        <h1 className="mb-2 text-[38px] font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-[62px] dark:text-white">
          Hi, I'm <span className="text-sky-500">Yash Chaudhari</span>
        </h1>
        <h2 className="mb-5 text-[21px] font-semibold text-slate-600 sm:text-[27px] dark:text-slate-300">Frontend Web Developer</h2>
        <p className="mb-8 leading-[1.9] text-slate-600 dark:text-slate-400">
          I create beautiful, responsive and user-friendly websites using modern web technologies.
        </p>
        <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
          <a href="#projects" className="inline-block rounded-lg bg-sky-400 px-6 py-3 font-semibold text-[#080d1a] no-underline transition hover:-translate-y-1 hover:bg-sky-500 hover:shadow-[0_8px_25px_rgba(56,189,248,0.33)]">
            View My Work
          </a>
        </div>
      </div>

      <div className="text-center animate-[fadeUp_1.2s_ease]">
        <div className="relative flex h-[170px] w-[170px] items-center justify-center overflow-hidden rounded-full border-[7px] border-sky-100 bg-gradient-to-br from-sky-400 to-blue-900 shadow-[0_0_45px_rgba(56,189,248,0.35)] sm:h-[200px] sm:w-[200px] md:h-[260px] md:w-[260px]">
          {!profilePhotoLoaded && (
            <span className="text-5xl font-extrabold text-white sm:text-[60px] md:text-[75px]">YC</span>
          )}
          <img
            src={`${import.meta.env.BASE_URL}profile.webp`}
            alt="Yash Chaudhari"
            className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
            onLoad={() => setProfilePhotoLoaded(true)}
            onError={(event) => {
              setProfilePhotoLoaded(false)
              event.currentTarget.style.display = 'none'
            }}
          />
        </div>
        <div className="mt-5">
          <h3 className="text-[22px] font-bold text-slate-900 dark:text-white">Yash Chaudhari</h3>
          <p className="text-sm text-sky-600 dark:text-sky-400">Frontend Developer</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
