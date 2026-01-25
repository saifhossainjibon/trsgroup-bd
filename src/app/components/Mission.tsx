import React from "react";
import { motion, Variants } from "framer-motion";
import {
  Target,
  Eye,
  Heart,
} from "lucide-react";

// Properly typed animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 0.8
    }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  },
  hover: {
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  }
};

const Mission: React.FC = () => {
  return (
    <motion.section
      id="about"
      className="relative py-20 bg-transparent overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Values Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {/* Mission Card */}
          <motion.div
            className="shadow-lg group relative overflow-hidden rounded-3xl bg-white backdrop-blur-xl p-8 border border-white/70  hover:shadow-2xl transition-all duration-700"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
          >
            {/* Glass Morphism Background - Always visible on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-200/10 via-transparent to-blue-100/5 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Floating Accent Elements - Always visible on hover */}
            <motion.div
              className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-sky-200/15 to-blue-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"
              whileHover={{ scale: 1.5, opacity: 0.3 }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-blue-100/10 to-transparent rounded-full blur-md group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"
              whileHover={{ scale: 1.25, opacity: 0.8 }}
            />

            {/* Soothing Border Glow - Always visible on hover */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-sky-300/0 via-blue-500/20 to-blue-300/0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

            <div className="relative z-10">
              <div className="flex items-start gap-6 mb-8">
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-white to-sky-50/90 rounded-2xl border border-sky-100/60 flex items-center justify-center group-hover:border-sky-200/80 group-hover:bg-white/95 transition-all duration-500 shadow-sm">
                    <motion.div
                      className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-800 rounded-xl flex items-center justify-center shadow-lg shadow-sky-400/20 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Target className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>
                  <div className="absolute -inset-2 bg-sky-300/15 rounded-2xl blur-sm group-hover:blur-md group-hover:opacity-100 transition-all duration-300"></div>
                </motion.div>

                <div>
                  <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
                    Our Mission
                  </h3>
                  <motion.div
                    className="w-16 h-0.5 bg-gradient-to-r from-blue-400 to-blue-700 mb-4 group-hover:w-20 transition-all duration-500"
                    whileHover={{ width: "5rem" }}
                  />
                </div>
              </div>

              <motion.p
                className="text-slate-600/90 leading-relaxed text-lg font-light border-l-2 border-slate-100/60 group-hover:border-sky-200/70 transition-all duration-500 pl-4 group-hover:pl-6"
                whileHover={{ paddingLeft: "1.5rem" }}
              >
                To provide innovative and reliable business solutions that drive
                growth and success for our clients across all industries we
                serve.
              </motion.p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            className="shadow-lg group relative overflow-hidden rounded-3xl bg-white backdrop-blur-xl p-8 border border-white/70  hover:shadow-2xl transition-all duration-700"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-200/10 via-transparent to-orange-100/5 group-hover:opacity-100 transition-opacity duration-500"></div>

            <motion.div
              className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-amber-200/15 to-orange-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"
              whileHover={{ scale: 1.5, opacity: 0.3 }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-orange-100/10 to-transparent rounded-full blur-md group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"
              whileHover={{ scale: 1.25, opacity: 0.8 }}
            />

            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-300/0 via-amber-400/20 to-orange-300/0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

            <div className="relative z-10">
              <div className="flex items-start gap-6 mb-8">
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-white to-amber-50/90 rounded-2xl border border-amber-100/60 flex items-center justify-center group-hover:border-amber-200/80 group-hover:bg-white/95 transition-all duration-500 shadow-sm">
                    <motion.div
                      className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-400 rounded-xl flex items-center justify-center shadow-lg shadow-amber-400/20 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Eye className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>
                  <div className="absolute -inset-2 bg-amber-300/15 rounded-2xl blur-sm group-hover:blur-md group-hover:opacity-100 transition-all duration-300"></div>
                </motion.div>

                <div>
                  <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
                    Our Vision
                  </h3>
                  <motion.div
                    className="w-16 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 mb-4 group-hover:w-20 transition-all duration-500"
                    whileHover={{ width: "5rem" }}
                  />
                </div>
              </div>

              <motion.p
                className="text-slate-600/90 leading-relaxed text-lg font-light border-l-2 border-slate-100/60 group-hover:border-amber-200/70 transition-all duration-500 pl-4 group-hover:pl-6"
                whileHover={{ paddingLeft: "1.5rem" }}
              >
                To be the leading group of companies in Bangladesh, recognized
                for excellence, innovation, and commitment to customer
                satisfaction.
              </motion.p>
            </div>
          </motion.div>

          {/* Values Card */}
          <motion.div
            className="group relative overflow-hidden rounded-3xl bg-white backdrop-blur-xl p-8 border border-white/70 shadow-lg hover:shadow-2xl transition-all duration-700"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/10 via-transparent to-green-100/5 group-hover:opacity-100 transition-opacity duration-500"></div>

            <motion.div
              className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-emerald-200/15 to-green-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"
              whileHover={{ scale: 1.5, opacity: 0.3 }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-green-100/10 to-transparent rounded-full blur-md group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"
              whileHover={{ scale: 1.25, opacity: 0.8 }}
            />

            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-300/0 via-emerald-400/20 to-green-300/0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

            <div className="relative z-10">
              <div className="flex items-start gap-6 mb-8">
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-white to-emerald-50/90 rounded-2xl border border-emerald-100/60 flex items-center justify-center group-hover:border-emerald-200/80 group-hover:bg-white/95 transition-all duration-500 shadow-sm">
                    <motion.div
                      className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-400 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-400/20 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Heart className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>
                  <div className="absolute -inset-2 bg-emerald-300/15 rounded-2xl blur-sm group-hover:blur-md group-hover:opacity-100 transition-all duration-300"></div>
                </motion.div>

                <div>
                  <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
                    Our Values
                  </h3>
                  <motion.div
                    className="w-16 h-0.5 bg-gradient-to-r from-emerald-400 to-green-400 mb-4 group-hover:w-20 transition-all duration-500"
                    whileHover={{ width: "5rem" }}
                  />
                </div>
              </div>

              <motion.p
                className="text-slate-600/90 leading-relaxed text-lg font-light border-l-2 border-slate-100/60 group-hover:border-emerald-200/70 transition-all duration-500 pl-4 group-hover:pl-6"
                whileHover={{ paddingLeft: "1.5rem" }}
              >
                Integrity, Accountability, Honesty, Respect, Trust, Teamwork, Dependability, Commitment.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Mission;