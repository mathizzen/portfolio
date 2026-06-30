import {
  Icon,
  TerminalIcon,
  Briefcase,
  Building,
  Calendar,
  Cpu,
  Layers,
  Layout,
  Terminal
} from "lucide-react";
import React from "react";
import { BsMicrosoft } from "react-icons/bs";

const Skills = () => {
  const skills = [
    {
      id: 1,
      sname: "MS Office",
      level: "95%",
      sicon: BsMicrosoft,
    },
    {
      id: 2,
      sname: "C#",
      level: "75%",
      sicon: Terminal,
    },
  ];
  const experiences = [
    {
      id: 1,
      role: "Operations Supervisor",
      company: "Scanwell Logistics",
      edate: "2022 June - 2022 Aug",
      desc: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nisi mollitia soluta vel, aut dolorem quae ipsam aspernatur praesentium corporis quibusdam vitae laboriosam explicabo! Ratione odio illum, ducimus et dolorem debitis.'
    },
    {
      id: 2,
      role: "Assistant - System Operation",
      company: "Cargills Ceylon PLC",
      edate: "2025 January - Present",
      desc: 'Manage SFA, DMS, HRIS, TMS, and Microsoft Dynamics 365 Business Central operations, including user management, system monitoring, master data, and implementation support. Provide IT support for Kotmale Milk Operations, collaborate with Milk Chilling Centers, internal teams, and vendors to resolve issues, enhance systems, and ensure smooth business operations.'
    },
  ];

  return (
    <section className="text-white py-20 relative overflow-hidden" id="experience">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid md:grid-cols-2 gap-26 items-start">
          <div data-aos="fade-right">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-12">
              #Technical<span className="text-primary">Skills</span>
            </h2>
            <div className="space-y-8">
              {skills.map((skl) => {
                const SkilIcon = skl.sicon;
                return (
                  <div className="group" key={skl.id}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-[#111a3e] rounded-lg group-hover:bg-primary transition-colors duration-300">
                          <SkilIcon
                            size={20}
                            className="text-primary group-hover:text-white"
                          />
                        </div>
                        <span className="font-medium trackind-wide">
                          {skl.sname}
                        </span>
                      </div>
                      <span className="text-primary font-bold">
                        {skl.level}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-[#131d30] rounded-full p-0.5">
                      <div
                        className="h-full rounded-full bg-linear-to-r from-primary to-cyan-400 shadow-[0_0_10px_#06a2c2]"
                        style={{ width: skl.level }}
                        data-aos="fade-right"
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div data-aos="fade-left">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-12">
              #Work<span className="text-primary">Experience</span>
            </h2>
            <div className="space-y-6">
              {experiences.map((expe) => (
                <div
                  key={expe.id}
                  className="group relative p-6 rounded-2xl bg-[#111a3e] border border-[#1f1641] transition-all duration-300 hover:border-primary/50"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-[#050816] rounded-xl border border-gray-800 group-hover:border-primary transition-colors">
                        <Briefcase className="text-primary" size={24} />
                      </div>
                      <div className="">
                        <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                          {expe.role}
                        </h3>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-sm text-gray-400">
                        <span className="flex items-center gap-1.5">
                          <Building size={14} className="text-primary" />
                          {expe.company}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar size={14} className="text-primary" />
                          {expe.edate}
                        </span>
                      </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {expe.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
