import {RevealOnScroll} from '../RevealOnScroll';

export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex justify-center items-center relative"
    >
      <RevealOnScroll>
      <div className="text-center z-10 px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400
         bg-clip-text text-transparent">
          Hi, I'm Igor Sarkic 
        </h1>
        <p className="text-gray-400 text-lg max-w-lg mb-8 mx-auto">
          I'm a full-stack developer who loves crafting clean, scalable web applications.
          My goal is to build solutions that offer both exception performance and a delightful
          user experience.
        </p>
        <div className="flex justify-center space-x-4">
          <a
            href="#projects"
            className="text-white bg-blue-500 rounded font-bold py-3 px-6 transition-transform 
            duration-300 ease-in-out hover:-translate-y-0.5"
          >
            View Projects
          </a>
          <a
            href="contact"
            className="text-blue-500 bg-blue-500/10 font-bold rounded py-3 px-6 border 
            border-blue-500/50 transition-transform duration-300 ease-in-out hover:-translate-y-0.5
            hover:bg-blue-500/20"
          >
          Contact Me
          </a>
        </div>
      </div>
      </RevealOnScroll>
    </section>
  )
}

export default Home
