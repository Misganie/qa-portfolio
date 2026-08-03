import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

function About() {

  const skills = [
    "Manual Testing",
    "Test Automation",
    "API Testing",
    "Regression Testing",
    "Bug Reporting",
    "Agile Testing",
  ];


  return (
    <section 
      id="about"
      className="py-20 bg-white text-slate-900"
    >

      <div className="max-w-7xl mx-auto px-6">


        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >

          <h2 className="text-4xl font-bold">
            About Me
          </h2>

          <p className="mt-4 text-slate-600">
            Quality Assurance Engineer focused on building reliable software.
          </p>

        </motion.div>



        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center">


          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            <h3 className="text-3xl font-semibold mb-5">
              Helping teams deliver high-quality software
            </h3>


            <p className="text-slate-600 leading-relaxed mb-6">

              I'm a QA & Test Automation Engineer passionate about
              identifying defects, improving software quality, and
              creating reliable testing solutions.

              I specialize in manual testing, automation frameworks,
              API testing, and test documentation.

            </p>


            <p className="text-slate-600 leading-relaxed">

              My goal is to help development teams release stable,
              user-friendly applications by implementing effective
              testing strategies and automation practices.

            </p>


          </motion.div>




          {/* Right Skills */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-slate-100 p-8 rounded-2xl"
          >

            <h3 className="text-2xl font-bold mb-6">
              My Expertise
            </h3>


            <div className="grid gap-4">

              {skills.map((skill, index) => (

                <div
                  key={index}
                  className="flex items-center gap-3"
                >

                  <FaCheckCircle 
                    className="text-blue-600"
                  />

                  <span>
                    {skill}
                  </span>

                </div>

              ))}


            </div>


          </motion.div>


        </div>



      </div>


    </section>
  );
}


export default About;