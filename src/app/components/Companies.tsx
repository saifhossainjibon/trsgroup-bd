"use client";
import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Companies: React.FC = () => {
  const companies = [
    {
      id: "trs-global",
      name: "TRS GLOBAL SERVICES LTD.",
      description:
        "Domestic & International Courier Service, Importar, Exporter, Supplier, Transport, Indentor & Out Sourcing",
      image: "/Assets/trs-global-logo1.png",
      href: "/our-companies/trs-global-services-ltd",
    },
    {
      id: "promico-logistic",
      name: "PROMICO LOGISTIC BANGLADESH LTD.",
      description: "Freight Forward",
      image: "/Assets/promico-logo.png",
      href: "/our-companies/promico-logistic-bangladesh-ltd",
    },
    {
      id: "trs-syndicate",
      name: "TRS SYNDICATE",
      description: "Govt Authorised Customs C&F Agent ",
      image: "/Assets/trs-syndicate-logo.png",
      href: "/our-companies/trs-syndicate",
    },
    {
      id: "rr-fashion",
      name: "R.R. FASHIONS",
      description: "Importer, Exporter & Suplier",
      image: "/Assets/rr-fashion-logo.png",
      href: "/our-companies/r.r-fashions",
    },
    {
      id: "badal-enterprise",
      name: "BADAL ENTERPRISE",
      description:
        "Customs C&F Agent for  Chittagong, Mongla, Dhaka A.F.U. , I.C.D. & Benapole",
      image: "/Assets/trs-hroup-badal-enterprise.png",
      href: "/our-companies/badal-enterprise",
    },
  ];

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        duration: 0.8,
      },
    },
  };
  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 50,
      rotateY: -10,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
    hover: {
      y: -8,
      scale: 1.02,
      rotateY: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const titleVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const textVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.3,
        ease: "easeOut",
      },
    },
  };

  const shapeVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut",
      },
    },
    float: {
      y: [0, -10, 0],
      rotate: [0, 5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };
  // Single color configuration
  const colors = {
    gradient: "from-blue-500 to-blue-600",
    light: "bg-blue-50",
    border: "border-blue-100",
    text: "text-blue-600",
    bgLight: "bg-blue-50/20",
    dot: "bg-blue-500",
  };

  return (
    <motion.section
      className="relative pt-20 bg-gray-50 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
      id="companies"
    >
      {/* Animated Floating Shapes */}
      <motion.div
        className="absolute top-10 left-10 w-12 h-12 border-2 border-blue-200/50 rounded-lg rotate-45"
        variants={shapeVariants}
        animate="float"
      />
      <motion.div
        className="absolute bottom-20 right-16 w-8 h-8 border-2 border-blue-200/50 rounded-full"
        variants={shapeVariants}
        animate="float"
        transition={{ delay: 1 }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-6 h-6 border-2 border-blue-200/50 rotate-12"
        variants={shapeVariants}
        animate="float"
        transition={{ delay: 0.5 }}
      />

      {/* Additional floating elements */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-4 h-4 bg-blue-300/30 rounded-full"
        variants={shapeVariants}
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.6, 0.3],
          transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-blue-400/40 rounded-full"
        variants={shapeVariants}
        animate={{
          y: [0, -15, 0],
          opacity: [0.4, 0.8, 0.4],
          transition: {
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.7,
          },
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div className="text-center pb-12" variants={containerVariants}>
          <motion.h2
            className="mb-6 text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight"
            variants={titleVariants}
          >
                                        <div className="mx-auto w-40 h-34 p-1 bg-white rounded-xl border border-emerald-100/60 flex items-center justify-center transition-all duration-500 shadow-xl">
                              <Image
                                src="/Assets/trs-logo.png" // Add your values image
                                alt="Our Values"
                                width={240}
                                height={24}
                                className="object-contain"
                              />
                            </div>
            Our Companies
          </motion.h2>
          <motion.p
            className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto"
            variants={textVariants}
          >
            TRS Group comprises multiple specialized companies, each delivering
            excellence in their respective domains to serve our diverse
            clientele with comprehensive business solutions.
          </motion.p>
        </motion.div>

        {/* Companies Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8 mb-16"
          variants={containerVariants}
        >
          {companies.map((company, index) => (
            <motion.div
              key={company.id}
              className="shadow-lg group relative group bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl hover:shadow-xl transition-all duration-300 border-5 border-blue-900/50 backdrop-blur-sm  overflow-hidden flex flex-col h-full"
              variants={cardVariants}
              whileHover="hover"
              custom={index}
              style={{
                transform: `perspective(1000px) rotateY(${
                  index % 2 === 0 ? "-1deg" : "1deg"
                }) translateZ(0)`,
              }}
            >
              {/* Animated Background Pattern */}
              <motion.div
                className={`absolute inset-0 ${colors.bgLight} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                whileHover={{ opacity: 1 }}
              />

              {/* Animated Glow Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-400/5 to-blue-500/0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                whileHover={{ opacity: 1 }}
              />

              {/* Header Section */}
              <div className="relative p-8 pb-6 z-10">
                <div className="flex flex-col items-center justify-center gap-6">
                  {/* Animated Logo Container */}

                    <div className="relative w-40 h-40 bg-white rounded-2xl border border-gray-200 flex items-center justify-center p-3 shadow-xl">

                        <Image
                          src={company.image}
                          alt={`${company.name} logo`}
                          width={180}
                          height={180}
                          className="w-full h-full object-contain"
                        />
                    </div>


                  {/* Company Info */}
                  <motion.div
                    className="flex-1 min-w-0"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                      hidden: { opacity: 0, x: 20 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.6,
                          delay: index * 0.1 + 0.3,
                        },
                      },
                    }}
                  >
                    <Link href={company.href}>
                      <motion.h3
                        className="text-center font-ethnocentric text-2xl lg:text-3xl  font-bold bg-gradient-to-r from-gray-800 to-blue-800 bg-clip-text font-serif tracking-wide text-transparent leading-tight transition-colors"
                        whileHover={{
                          scale: 1.02,
                          transition: { duration: 0.2 },
                        }}
                      >
                        {company.name}
                      </motion.h3>
                    </Link>
                    <motion.p
                      className="text-gray-600 leading-relaxed text-lg text-center"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                      viewport={{ once: true }}
                    >
                      {company.description}
                    </motion.p>
                  </motion.div>
                </div>
              </div>

              {/* Button Section */}
              <div className="p-6 flex-1 flex flex-col text-center z-10">
                <div className="mt-auto">
                    <Link
                      href={company.href}
                      className={`text-gray-800 group/btn w-full inline-flex items-center justify-center px-6 py-4 text-base font-semibold bg-white rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer border hover:bg-gray-50 ${colors.text} ${colors.border}`}
                      onClick={() =>
                        console.log("Navigating to:", company.href)
                      }
                    >
                        Explore Company

                          <ArrowRight
                            className={`w-4 h-4 group-hover/btn:translate-x-1 transition-transform text-gray-800`}
                          />
                    </Link>
                </div>
              </div>

              {/* Animated Border */}
              <motion.div
                className={`absolute inset-0 transition-opacity duration-300 pointer-events-none`}
                whileHover={{ opacity: 1 }}
              />

              {/* Particle Effects */}
              <motion.div
                className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100"
                whileHover={{
                  opacity: [0, 1, 0],
                  scale: [1, 1.5, 1],
                  transition: {
                    duration: 1,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                  },
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative Bottom Element */}
        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent rounded-full"
            animate={{
              scaleX: [0.8, 1.2, 0.8],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Companies;
