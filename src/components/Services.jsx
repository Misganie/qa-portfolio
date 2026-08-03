import { motion } from "framer-motion";
import services from "../data/services";

function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-gradient-to-b from-slate-50 to-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            WHAT I OFFER
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Quality Engineering Services
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            I help startups and enterprises deliver secure, reliable,
            and high-quality software through comprehensive quality
            assurance and test automation solutions.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                }}
                className="
                  group
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white/80
                  p-8
                  shadow-md
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:border-blue-500
                  hover:shadow-2xl
                "
              >
                {/* Icon */}
                <div
                  className="
                    mb-8
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-blue-600
                    to-cyan-500
                    shadow-lg
                    transition-transform
                    duration-300
                    group-hover:rotate-6
                    group-hover:scale-110
                  "
                >
                  <Icon
                    size={30}
                    strokeWidth={2.2}
                    className="text-white"
                  />
                </div>

                {/* Title */}
                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="leading-8 text-slate-600">
                  {service.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-8 h-1 w-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-500 group-hover:w-full"></div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Services;