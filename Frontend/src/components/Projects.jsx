import React from "react";
import proj1 from "../assets/proj1.png";
import proj2 from "../assets/proj2.png";
import proj3 from "../assets/proj3.png";
import { ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      image: proj1,
      title: "E-Commerce Platform",
      desc: "Modern e-commerce solution",
      tech: ["React", "Node.js", "Express.js", "MongoDB"],
      link: "https://sanctuary-frontend-nine.vercel.app/",
    },
    {
      id: 2,
      image: proj2,
      title: "E-Commerce Platform-Admin Dashboard",
      desc: "Admin dashboard for managing products and orders",
      tech: ["React", "Node.js", "Express.js", "MongoDB"],
      link: "https://sanctuary-admin-drab.vercel.app/",
    },
    {
      id: 3,
      image: proj3,
      title: "Portfolio Website",
      desc: "Modern portfolio website to showcase projects and skills",
      tech: ["React", "Tailwind CSS", "AOS"],
      link: "https://shayal-portfolio.vercel.app/",
    },
  ];

  return (
    <section className="py-28 bg-gray-900" id="projects">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">Projects.</h2>
          <div className="w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-44 object-cover hover:opacity-90 transition-opacity duration-300"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mt-1">{project.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.tech.map((tec, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded hover:bg-primary hover:bg-cyan-800 hover:text-white transition-colors duration-300"
                    >
                      {tec}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-cyan-400 flex items-center gap-2 transition-colors"
                  >
                    <ExternalLink size={16} />
                    <span>Click for preview</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
