import { motion } from "framer-motion";

const skills = [
  { name: "Playwright", level: 95 },
  { name: "Cypress", level: 90 },
  { name: "Manual Testing", level: 95 },
  { name: "API Testing", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "SQL", level: 80 },
  { name: "Git & GitHub", level: 85 },
  { name: "Jira", level: 90 },
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-20 bg-slate-50 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold text-slate-900">
            Technical Skills
          </h2>

          <p className="mt-4 text-slate-600">
            Technologies and tools I use to ensure software quality.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >
              {/* Skill Name */}
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-slate-800">
                  {skill.name}
                </span>

                <span className="text-slate-600">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar Background */}
              <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden">

                {/* Animated Progress Bar */}
                <motion.div
                  className="h-full rounded-full bg-blue-600"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{
                    duration: 1.2,
                    delay: index * 0.15,
                    ease: "easeOut",
                  }}
                  viewport={{
                    once: true,
                    amount: 0.5,
                  }}
                />

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;