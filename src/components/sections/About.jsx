import {RevealOnScroll} from '../RevealOnScroll';

export const About = () => {
  const frontendSkills = [
    "React",
    "Vue",
    "TypeScript",
    "TailwindCSS",
    "Svelte"
  ];

  const backendSkills = [
    "Node.js",
    "Python",
    "AWS",
    "MongoDB",
    "Grap"
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex justify-center items-center"
    >
      <RevealOnScroll>
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 
        bg-clip-text text-transparent text-center">
          About Me
        </h2>

        <div className="border border-white/10 rounded-xl p-8 transition-all duration-300 
        hover:-translate-y-1">
          <p className="text-gray-300 mb-6">
            Passionate developer with expertise in building scalable web applications and
            creating innovative solutions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {frontendSkills.map((tech, index) => (
                  <span 
                    key={index}
                    className="text-blue-500 text-sm bg-blue-500/10 py-1 px-3 rounded-full transition
                    hover:bg-blue-500/20">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {backendSkills.map((tech, index) => (
                  <span 
                    key={index}
                    className="text-blue-500 text-sm bg-blue-500/10 py-1 px-3 rounded-full transition
                    hover:bg-blue-500/20">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="rounded-xl border border-white/10 p-6 transition-all hover:-translate-y-1">
              <h2 className="text-xl font-bold mb-4">
                🏫 Education
              </h2>
              <ul className="list-disc text-gray-300 list-inside space-y-2">
                <li>
                  <strong>B.S. in Computer Science</strong> - XYZ University (2016-2020)
                </li>
                <li>
                  Relevant Coursework: Data Structures, Web Development, Cloud Computing...
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-white/10 p-6 transition-all hover:-translate-y-1">
              <h2 className="text-xl font-bold mb-4">
                💼 Work Experience
              </h2>
              <div className="text-gray-300 space-y-4">
                <div>
                  <h4 className="font-bold">
                    Software Engineer at ABC Corp (2020 - Present)
                  </h4>
                  <p> 
                    Developed and maintained microservices for cloud-based applications.
                  </p> 
                </div>
                <div>
                  <h4 className="font-bold">
                    Intern at DEF Startups (2019)
                  </h4>
                  <p>
                    Assisted in building front-end components and integration REST APIs
                  </p> 
                </div>
              </div>
            </div>
          </div>
      </div>
      </RevealOnScroll>
    </section>
  )
}

export default About
