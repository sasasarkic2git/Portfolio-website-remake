import {RevealOnScroll} from '../RevealOnScroll';

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex justify-center items-center py-20"
    > 
      <RevealOnScroll>
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text
         text-transparent text-center">
          Featured Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-white/10 p-6 transition-all hover:-translate-y-1
          hover:border-blue-500/30">
            <div>
              <h3 className="text-xl font-bold mb-3">Cloud Platform</h3>
              <p className="text-gray-400 mb-3">
                Scalable cloud infrastructure management with real-time monitoring and automated
                scaling
              </p> 
            </div>
            <div className="flex flex-wrap gap-2 my-4">
              {["React", "Node.js", "AWS", "Docker"].map((tech, key) => (
                <span
                  key={key}
                  className="text-blue-500 py-1 px-3 bg-blue-500/10 rounded-full text-sm transition-all
                  hover:bg-blue-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div>
              <a
                href="#projects"
                className="text-blue-400 transition hover:text-blue-300"
              >
                View Project ➡️
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 p-6 transition-all hover:-translate-y-1
          hover:border-blue-500/30">
            <div>
              <h3 className="text-xl font-bold mb-3">AI analytics dashboard</h3>
              <p className="text-gray-400 mb-3">
                ML-powered data visualization platform with predictive analytics and interactive
                reports
              </p> 
            </div>
            <div className="flex flex-wrap gap-2 my-4">
              {["Python", "TensorFlow", "D3.js", "Flask"].map((tech, key) => (
                <span
                  key={key}
                  className="text-blue-500 py-1 px-3 bg-blue-500/10 rounded-full text-sm transition-all
                  hover:bg-blue-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div>
              <a
                href="#projects"
                className="text-blue-400 transition hover:text-blue-300"
              >
                View Project ➡️
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 p-6 transition-all hover:-translate-y-1
          hover:border-blue-500/30">
            <div>
              <h3 className="text-xl font-bold mb-3">E-Commerce Web App</h3>
              <p className="text-gray-400 mb-3">
                Full-stack e-commerce with modern UI, secure payment integration, and customizable 
                product inventory.
              </p> 
            </div>
            <div className="flex flex-wrap gap-2 my-4">
              {["Next.js", "TypeScript", "Stripe", "PostgreSQL"].map((tech, key) => (
                <span
                  key={key}
                  className="text-blue-500 py-1 px-3 bg-blue-500/10 rounded-full text-sm transition-all
                  hover:bg-blue-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div>
              <a
                href="#projects"
                className="text-blue-400 transition hover:text-blue-300"
              >
                View Project ➡️
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 p-6 transition-all hover:-translate-y-1
          hover:border-blue-500/30">
            <div>
              <h3 className="text-xl font-bold mb-3">Real-Time Chat App</h3>
              <p className="text-gray-400 mb-3">
                Scalable cloud infrastructure management with real-time monitoring and automated
                scaling
              </p> 
            </div>
            <div className="flex flex-wrap gap-2 my-4">
              {["Socket.IO", "Express", "React", "Redis"].map((tech, key) => (
                <span
                  key={key}
                  className="text-blue-500 py-1 px-3 bg-blue-500/10 rounded-full text-sm transition-all
                  hover:bg-blue-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div>
              <a
                href="#projects"
                className="text-blue-400 transition hover:text-blue-300"
              >
                View Project ➡️
              </a>
            </div>
          </div>
        </div>
      </div>
      </RevealOnScroll>
    </section>
  )
}

export default Projects
