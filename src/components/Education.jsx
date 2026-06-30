import React from "react";
import educ from "../assets/educ.png";
import { Calendar, CheckCircle, GraduationCap } from "lucide-react";

const Education = () => {
  const eduLog = [
    {
      id: 1,
      lev: "BTEC HND in Computing",
      institute: "Pearson UK",
      period: "2022 November - 2025 January",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae earum similique optio quaerat mollitia quia minima eveniet? Quae, fugit, odio quidem dolores porro sapiente ea tempore quisquam optio aspernatur nulla?",
    },
    {
      id: 2,
      lev: "GCE Advanced Level (Pysical Science)",
      institute: "Mahanama College, Colombo 03",
      period: "2021 (2022)",
      desc: "Combined Mathematics: C, Chemistry: S, Physics: S and General English: A",
    },
    {
      id: 3,
      lev: "GCE Ordinary Level",
      institute: "Mahanama College, Colombo 03",
      period: "2018",
      desc: "Mathematics: A, Science: A, English: A, Sinhala Language & Literature: A, Buddhism: A, History: B, Commerce & Business Studies: A, Art: A, Information & Communication Technology: A",
    },
  ];
  return (
    <section id="education" className="text-white py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="mb-6">
          <p className="text-primary text-sm uppercase tracking-widest mb-2 font-semibold">
            Learning Path
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            #Education
          </h2>
        </div>
        <div className="flex flex-col lg:flex-row items- gap-16">
          <div
            className="w-full lg:w-5/12 flex justify-center lg:justify-start"
            data-aos="fade-right"
          >
            {/* Edu Image */}
            <div className="relative">
              <div className="absolute w-64 h-64 md:w-96 md:h-120 z-0 p-2 translate-x-4 translate-y-4 rounded-2xl shadow-lg border border-cyan-500"></div>

              <div className="relative z-10 bg-[#111a3e] rounded-2xl overflow-hidden border border-[#1f1641]">
                <img
                  src={educ}
                  alt="Education img"
                  className="w-64 h-64 md:w-96 md:h-120 object-cover transform transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="absolute -top-4 -left-4 bg-primary/20 w-16 h-16 rounded-full blur-2xl"></div>
            </div>
          </div>

            {/* Edu List */}
            <div className="w-full lg:w-7/12 space-y-6" data-aos="fade-left">
              {eduLog.map((edu) => (
                <div
                  key={edu.id}
                  className="group relative p-6 rounded-2xl bg-[#111a3e] border border-[#1f1641] transition-all duration-300 hover:border-primary/50"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-[#050816] rounded-lg border border-primary/20 group-hover:border-primary transition-colors">
                        <GraduationCap className="text-primary" size={24} />
                      </div>
                      <div className="">
                        <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                          {edu.lev}
                        </h3>
                        <p className="text-gray-400 text-sm">{edu.institute}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium bg-[#050816] px-3 py-1 rounded-full border border-gray-700 w-fit">
                      <Calendar size={12} className="text-primary" />
                      {edu.period}
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {edu.desc}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-primary font-bold">
                    <CheckCircle size={12} />
                    Academic Excellence
                  </div>
                </div>
              ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
