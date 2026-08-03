import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          {/* About */}

          <div>
            <h3 className="text-2xl font-bold mb-4">
              Amare Misganie
            </h3>

            <p className="text-slate-300 leading-8">
              Quality Assurance & Test Automation Engineer
              passionate about delivering reliable software
              through manual testing, automation, API testing,
              and quality engineering.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <a href="#hero" className="hover:text-blue-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-blue-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="hover:text-blue-400 transition">
                  Skills
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-blue-400 transition">
                  Services
                </a>
              </li>

              <li>
                <a href="#portfolio" className="hover:text-blue-400 transition">
                  Portfolio
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-blue-400 transition">
                  Contact
                </a>
              </li>

            </ul>
          </div>

          {/* Social */}

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Connect
            </h3>

            <div className="flex gap-5 text-2xl">

              <a
                href="https://github.com/Misganie"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/amare-misganie/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-400 transition"
              >
                <FaLinkedin />
              </a>

            </div>

            <button
              onClick={scrollToTop}
              className="mt-8 flex items-center gap-3 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl transition"
            >
              <FaArrowUp />
              Back to Top
            </button>
          </div>

        </div>

        <div className="border-t border-slate-700 mt-12 pt-8 text-center text-slate-400">

          © {currentYear} Amare Misganie. All Rights Reserved.

          <p className="mt-2">
            Built with React, Tailwind CSS, Framer Motion & EmailJS
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;