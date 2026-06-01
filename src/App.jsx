export default function Portfolio() {
  const projects = [
    {
      title: "Real-Time Coding Platform",
      description:
        "Collaborative coding platform with real-time editor synchronization, Judge0 code execution, and multi-language support.",
      tech: ["React", "Node.js", "Socket.IO", "Judge0 API"],
      github: "https://github.com/",
      demo: "https://your-demo-link.com",
    },
    {
      title: "Energy Theft Detection",
      description:
        "AI/ML project for identifying suspicious electricity consumption patterns using Streamlit and machine learning.",
      tech: ["Python", "Streamlit", "Machine Learning", "Pandas"],
      github: "https://github.com/Siya358/Energy-theft-streamlit",
      demo: "https://your-demo-link.com",
    },
    {
      title: "Employee Management System",
      description:
        "Java-based OOP project demonstrating inheritance, polymorphism, and database integration.",
      tech: ["Java", "OOP", "MySQL"],
      github: "https://github.com/",
      demo: "https://your-demo-link.com",
    },
  ];

  const skills = {
    Languages: ["Java", "JavaScript", "Python", "SQL"],
    Frontend: ["React", "HTML", "CSS", "Tailwind CSS"],
    Backend: ["Node.js", "Express.js"],
    Database: ["MongoDB", "MySQL"],
    Tools: ["Git", "GitHub", "Postman", "VS Code"],
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur z-50">
        <h1 className="text-2xl font-bold">Siya Kumari</h1>
        <div className="flex gap-6 text-sm">
          <a href="#about" className="hover:text-cyan-400 transition">
            About
          </a>
          <a href="#skills" className="hover:text-cyan-400 transition">
            Skills
          </a>
          <a href="#projects" className="hover:text-cyan-400 transition">
            Projects
          </a>
          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28">
        <h2 className="text-5xl md:text-7xl font-bold leading-tight">
          Full Stack <span className="text-cyan-400">Developer</span>
        </h2>

        <p className="mt-6 text-gray-400 max-w-2xl text-lg leading-relaxed">
          Final-year computer science student passionate about building scalable
          web applications, real-time systems, and AI-powered solutions.
        </p>

        <div className="flex gap-4 mt-8">
          <a
            href="#projects"
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-2xl transition"
          >
            View Projects
          </a>

          <a
            href="https://github.com/Siya358"
            target="_blank"
            className="border border-gray-700 hover:border-cyan-400 px-6 py-3 rounded-2xl transition"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 md:px-20 py-20">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold mb-8 text-cyan-400">About Me</h3>

          <p className="text-gray-300 text-lg leading-9">
            I am a passionate developer focused on creating modern web
            applications and solving real-world problems through technology. My
            interests include full-stack development, machine learning, system
            design, and collaborative platforms.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-8 md:px-20 py-20 bg-zinc-950">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-cyan-400">Skills</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="bg-zinc-900 border border-gray-800 p-6 rounded-3xl"
              >
                <h4 className="text-2xl font-semibold mb-4">{category}</h4>

                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 md:px-20 py-20">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-cyan-400">
            Featured Projects
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-zinc-900 border border-gray-800 rounded-3xl p-6 hover:border-cyan-400 transition"
              >
                <h4 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h4>

                <p className="text-gray-400 leading-7 mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-white/5 border border-gray-700 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-xl font-medium transition"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    className="border border-gray-700 hover:border-cyan-400 px-4 py-2 rounded-xl transition"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume */}
      <section className="px-8 md:px-20 py-20 bg-zinc-950 text-center">
        <h3 className="text-4xl font-bold text-cyan-400 mb-6">Resume</h3>

        <p className="text-gray-400 mb-8 text-lg">
          Download my latest resume and explore my technical experience.
        </p>

        <a
          href="/resume.pdf"
          className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-8 py-4 rounded-2xl transition"
        >
          Download Resume
        </a>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 md:px-20 py-20 text-center">
        <h3 className="text-4xl font-bold text-cyan-400 mb-6">
          Contact Me
        </h3>

        <p className="text-gray-400 text-lg mb-8">
          Open to internships, freelance opportunities, and collaborations.
        </p>

        <div className="flex flex-col gap-4 items-center text-lg">
          <a
            href="mailto:your-email@gmail.com"
            className="hover:text-cyan-400 transition"
          >
            your-email@gmail.com
          </a>

          <a
            href="https://github.com/Siya358"
            target="_blank"
            className="hover:text-cyan-400 transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            className="hover:text-cyan-400 transition"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        © 2026 Siya Kumari. Built with React & Tailwind CSS.
      </footer>
    </div>
  );
}
