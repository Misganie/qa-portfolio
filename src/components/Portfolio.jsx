import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import projects from "../data/projects";

function Portfolio() {
  return (
    <section
      id="portfolio"
      className="bg-gradient-to-b from-slate-50 to-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
            FEATURED CASE STUDIES
          </span>

          <h2 className="text-5xl font-bold text-slate-900 mt-6">
            Quality Engineering Portfolio
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            Explore selected QA projects demonstrating my experience in
            manual testing, automation, API validation, and quality engineering.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="space-y-20">

          {projects.map((project, index) => (

            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden"
            >

              <div className="grid lg:grid-cols-2 items-center">

                {/* IMAGE */}

                <div
                  className={`p-8 ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl shadow-lg">

                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-[420px] object-cover hover:scale-105 transition duration-700"
                    />

                  </div>
                </div>

                {/* CONTENT */}

                <div
                  className={`p-10 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >

                  <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                    {project.role}
                  </span>

                  <h3 className="text-4xl font-bold mt-6 text-slate-900">
                    {project.title}
                  </h3>

                  <p className="mt-6 text-slate-600 leading-9">
                    {project.summary}
                  </p>

                  {/* Technologies */}

                  <div className="mt-8">

                    <h4 className="font-bold text-xl mb-4">
                      Technologies
                    </h4>

                    <div className="flex flex-wrap gap-3">

                      {project.tools.map((tool) => (

                        <span
                          key={tool}
                          className="bg-slate-100 px-4 py-2 rounded-full font-medium text-slate-700"
                        >
                          {tool}
                        </span>

                      ))}

                    </div>

                  </div>

                  {/* Responsibilities */}

                  <div className="mt-10">

                    <h4 className="font-bold text-xl mb-5">
                      Key Responsibilities
                    </h4>

                    <div className="space-y-4">

                      {project.responsibilities.map((item) => (

                        <div
                          key={item}
                          className="flex gap-3"
                        >
                          <CheckCircle2
                            className="text-blue-600 mt-1"
                            size={20}
                          />

                          <span className="text-slate-600">
                            {item}
                          </span>

                        </div>

                      ))}

                    </div>

                  </div>

                  {/* Testing Scope */}

                  <div className="mt-10">

                    <h4 className="font-bold text-xl mb-4">
                      Testing Scope
                    </h4>

                    <div className="flex flex-wrap gap-3">

                      {project.testingScope.map((scope) => (

                        <span
                          key={scope}
                          className="bg-blue-50 text-blue-700 border border-blue-200 px-4 py-2 rounded-lg"
                        >
                          {scope}
                        </span>

                      ))}

                    </div>

                  </div>

                  {/* Achievements */}

                  <div className="mt-10 bg-slate-50 rounded-2xl p-6">

                    <h4 className="font-bold text-xl mb-4">
                      Key Achievements
                    </h4>

                    <div className="space-y-3">

                      {project.achievements.map((item) => (

                        <div
                          key={item}
                          className="flex gap-3"
                        >
                          <CheckCircle2
                            className="text-green-600 mt-1"
                            size={20}
                          />

                          <span className="text-slate-600">
                            {item}
                          </span>

                        </div>

                      ))}

                    </div>

                  </div>

                  {/* Buttons */}

                  <div className="mt-10 flex gap-4 flex-wrap">

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-slate-900 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition"
                      >
                        <FaGithub />
                        GitHub
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-blue-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-700 transition"
                      >
                        <ExternalLink size={18} />
                        Live Demo
                      </a>
                    )}

                  </div>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Portfolio;