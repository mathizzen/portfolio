import React from "react";
import proj1 from "../assets/proj1.png";
import proj2 from "../assets/proj2.png";
import proj3 from "../assets/proj3.png";


const Projects = () => {
  const projects = [
    {
      id: 1,
      img: proj1,
      ptitle: "Payroll Management System",
      desc: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore, reiciendis iusto sequi cumque, ex adipisci ad ullam explicabo hic ut fuga numquam, deleniti placeat quaerat eligendi cum non optio reprehenderit.",
      tec: ["HTML", "PHP", "SQL"],
    },
    {
      id: 2,
      img: proj2,
      ptitle: "Photographer Portfolio",
      desc: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore, reiciendis iusto sequi cumque, ex adipisci ad ullam explicabo hic ut fuga numquam, deleniti placeat quaerat eligendi cum non optio reprehenderit.",
      tec: ["HTML", "PHP", "SQL"],
    },
    {
      id: 3,
      img: proj3,
      ptitle: "Fees Management System",
      desc: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore, reiciendis iusto sequi cumque, ex adipisci ad ullam explicabo hic ut fuga numquam, deleniti placeat quaerat eligendi cum non optio reprehenderit.",
      tec: ["C#", "SQL"],
    },
  ];

  return (
    <section className="py-16 bg-gray-900" id="projects">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white" data-aos='fade-down'>
            #Projects
          </h2>
          <div className="w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl"
              data-aos="zoom-in"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <img
                src={proj.img}
                alt={proj.ptitle}
                className="w-full h-44 object-cover hover:opacity-90 transition-opacity duration-300"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white group-hover:text-primary transition-colors">
                  {proj.ptitle}
                </h3>
                <p className="text-gray-400 text-sm mt-1">{proj.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {proj.tec.map((tec, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded hover:bg-primary hover:text-white transition-colors duration-300"
                    >
                      {tec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
