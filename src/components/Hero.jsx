import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center">
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <h1 className="text-5xl font-bold leading-tight">
            Hi, I'm{" "}
            <span className="text-blue-500">
              Amare Misganie
            </span>
          </h1>


          <h2 className="text-3xl mt-4 text-slate-300">
            QA & Test Automation Engineer
          </h2>


          <p className="mt-6 text-slate-400 text-lg leading-relaxed">
            I help companies build reliable software through
            manual testing, automation testing, API testing,
            and quality engineering practices.
          </p>


          {/* Buttons */}
          <div className="flex gap-4 mt-8">

            <a
              href="/resume.pdf"
              download
              className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Download CV
            </a>


            <a
              href="#contact"
              className="border border-blue-500 px-6 py-3 rounded-lg hover:bg-blue-500 transition"
            >
              Contact Me
            </a>

          </div>


          {/* Social Icons */}
          <div className="flex gap-6 mt-8 text-3xl">

            <a 
              href="https://www.linkedin.com/in/amare-misganie/"
              className="hover:text-blue-500 transition"
            >
              <FaLinkedin />
            </a>


            <a 
              href="https://github.com/Misganie"
              className="hover:text-blue-500 transition"
            >
              <FaGithub />
            </a>


            <a 
              href="mailto:amare2020@gmail.com"
              className="hover:text-blue-500 transition"
            >
              <FaEnvelope />
            </a>

          </div>


        </motion.div>



        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >

          <img
            src={profile}
            alt="Amare Misganie"
            className="w-80 h-80 object-cover rounded-full border-4 border-blue-500 shadow-xl"
          />

        </motion.div>


      </div>

    </section>
  );
}


export default Hero;