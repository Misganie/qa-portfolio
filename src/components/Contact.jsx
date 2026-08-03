import emailjs from "@emailjs/browser";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

import {
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim())
      newErrors.name = "Name is required.";

    if (!formData.email.trim())
      newErrors.email = "Email is required.";
    else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    )
      newErrors.email = "Invalid email address.";

    if (!formData.subject.trim())
      newErrors.subject = "Subject is required.";

    if (!formData.message.trim())
      newErrors.message = "Message is required.";

    return newErrors;
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setErrors({});

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  } catch (error) {
    console.error("EmailJS Error:", error);

    alert(
      "Sorry, your message couldn't be sent. Please try again."
    );
  }
};

  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-white to-slate-50 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
            CONTACT
          </span>

          <h2 className="text-5xl font-bold mt-6 text-slate-900">
            Let's Work Together
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            Looking for a QA Engineer or Test Automation Specialist?
            Feel free to reach out for freelance, contract, or
            full-time opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 mt-20">

          {/* Contact Information */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-slate-900 mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div className="flex gap-5 bg-white p-6 rounded-2xl shadow">
                <Mail className="text-blue-600" />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-slate-600">
                    amare2020@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex gap-5 bg-white p-6 rounded-2xl shadow">
                <Phone className="text-blue-600" />
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-slate-600">
                    +251 922 897 784
                  </p>
                </div>
              </div>

              <div className="flex gap-5 bg-white p-6 rounded-2xl shadow">
                <MapPin className="text-blue-600" />
                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-slate-600">
                    Addis Ababa, Ethiopia
                  </p>
                </div>
              </div>

              <a
                href="https://www.linkedin.com/in/amare-misganie/"
                target="_blank"
                rel="noreferrer"
                className="flex gap-5 bg-white p-6 rounded-2xl shadow hover:bg-slate-50 transition"
              >
                <FaLinkedin className="text-blue-600 text-2xl" />

                <div>
                  <h4 className="font-semibold">
                    LinkedIn
                  </h4>

                  <p className="text-slate-600">
                    linkedin.com/in/amare-misganie
                  </p>
                </div>
              </a>

              <a
                href="https://github.com/Misganie"
                target="_blank"
                rel="noreferrer"
                className="flex gap-5 bg-white p-6 rounded-2xl shadow hover:bg-slate-50 transition"
              >
                <FaGithub className="text-blue-600 text-2xl" />

                <div>
                  <h4 className="font-semibold">
                    GitHub
                  </h4>

                  <p className="text-slate-600">
                    github.com/Misganie
                  </p>
                </div>
              </a>

            </div>
          </motion.div>

          {/* Contact Form */}

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl p-10"
          >

            <div className="space-y-6">

              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <p className="text-red-500 text-sm mt-1">
                  {errors.name}
                </p>
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <p className="text-red-500 text-sm mt-1">
                  {errors.email}
                </p>
              </div>

              <div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <p className="text-red-500 text-sm mt-1">
                  {errors.subject}
                </p>
              </div>

              <div>
                <textarea
                  rows="6"
                  name="message"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />
                <p className="text-red-500 text-sm mt-1">
                  {errors.message}
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold flex justify-center items-center gap-3 transition"
              >
                <Send size={18} />
                Send Message
              </button>

              {submitted && (
                <p className="text-green-600 font-medium text-center">
                  Your message is sent! Thank You!
                </p>
              )}

            </div>

          </motion.form>

        </div>

      </div>
    </section>
  );
}

export default Contact;