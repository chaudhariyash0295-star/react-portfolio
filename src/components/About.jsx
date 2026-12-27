function About() {
  return (
    <section id="about" className="scroll-mt-[76px] px-[7%] py-[65px] text-center md:px-[12%] md:py-[90px]">
      <p className="mb-5 text-xs font-medium tracking-[3px] text-sky-500">GET TO KNOW ME</p>
      <h2 className="mb-6 text-[29px] font-bold text-sky-500 md:text-[35px]">About Me</h2>
      <div className="mx-auto mt-9 max-w-[750px] rounded-[18px] border border-slate-200 bg-white p-[25px] text-left shadow-sm transition hover:-translate-y-1 hover:border-sky-400 md:p-10 dark:border-[#263954] dark:bg-[#111c30]">
        <h3 className="mb-2 text-[23px] font-bold text-slate-900 md:text-[27px] dark:text-white">I'm Yash Chaudhari</h3>
        <h4 className="mb-5 font-semibold text-sky-600 dark:text-sky-400">Frontend Web Developer</h4>
        <p className="leading-[1.9] text-slate-600 dark:text-slate-400">
          I am a BCA student passionate about web development. I love building modern, responsive and user-friendly websites.
          I enjoy learning new technologies and turning creative ideas into reality.
        </p>
        <div className="mt-6 leading-[2.3] text-slate-700 dark:text-slate-300">
          <p><strong>Education:</strong> Bachelor of Computer Applications</p>
          <p><strong>Skills:</strong> HTML, CSS, JavaScript, React</p>
          <p><strong>Career Goal:</strong> Frontend Web Developer</p>
          <p><strong>Location:</strong> Ahmedabad, Gujarat</p>
        </div>
      </div>
    </section>
  )
}

export default About
