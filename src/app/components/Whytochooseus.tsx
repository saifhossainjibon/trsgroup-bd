"use client";
import React from "react";
import { motion, Variants, Transition } from "framer-motion";
import { Globe, Clock, Shield, MapPin, Radar, Users } from "lucide-react";
import Image from "next/image";

const Whytochooseus: React.FC = () => {
  const services = [
    {
      icon: Globe,
      title: "Goods Packaging",
      description:
        "Professional packaging solutions using high-quality materials to ensure your goods are securely protected during transit and storage.",
      color: "from-blue-500 to-cyan-500",
      iconColor: "text-blue-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-500",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description:
        "Round-the-clock customer support and emergency services ensuring your business operations continue without interruption.",
      color: "from-emerald-500 to-teal-500",
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-500",
    },
    {
      icon: Users,
      title: "Professional Expertise",
      description:
        "Highly experienced professionals with deep industry knowledge, specialized skills, and unwavering commitment to delivering exceptional results.",
      color: "from-purple-500 to-pink-500",
      iconColor: "text-purple-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-500",
    },
    {
      icon: MapPin,
      title: "Destination Possibilities",
      description:
        "Extensive global reach with access to diverse markets and destinations, opening up new business opportunities worldwide.",
      color: "from-rose-500 to-red-500",
      iconColor: "text-rose-500",
      bgColor: "bg-rose-50",
      borderColor: "border-rose-500",
    },
    {
      icon: Radar,
      title: "Goods Tracking System",
      description:
        "Advanced real-time tracking technology providing complete visibility and monitoring of your shipments throughout the entire journey.",
      color: "from-amber-500 to-orange-500",
      iconColor: "text-amber-500",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-500",
    },
    {
      icon: Shield,
      title: "High Protection",
      description:
        "Comprehensive security measures, insurance options, and protective handling ensuring your goods are safe and secure during transit.",
      color: "from-green-500 to-lime-500",
      iconColor: "text-green-500",
      bgColor: "bg-green-50",
      borderColor: "border-green-500",
    },
  ];

  // Animation Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, duration: 0.8 },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
    hover: {
      y: -10,
      scale: 1.03,
      boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
      transition: { duration: 0.4, ease: [0.42, 0, 0.58, 1] },
    },
  };

  const iconContainerVariants: Variants = {
    hidden: { scale: 0.8, opacity: 0, rotate: -90 },
    visible: {
      scale: 1,
      opacity: 1,
      rotate: 0,
      transition: { duration: 0.6, ease: [0.42, 0, 0.58, 1] },
    },
    hover: {
      rotate: 360,
      scale: 1.15,
      transition: { duration: 0.8, ease: [0.42, 0, 0.58, 1] },
    },
  };

  // Safe typed animation object for the glowing background
  const bgPulse = {
    animate: {
      scale: [1, 1.05, 1],
      opacity: [0.15, 0.25, 0.15],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: [0.42, 0, 0.58, 1],
      } as Transition,
    },
  };

  return (
    <motion.section
      className="relative pb-30 bg-blue-50 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      {/* Subtle Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-[28rem] h-[28rem] bg-blue-100/40 rounded-full blur-3xl"
          {...bgPulse}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[26rem] h-[26rem] bg-amber-100/40 rounded-full blur-3xl"
          {...bgPulse}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 pt-12 sm:px-6 lg:px-8">
        {/* <Image
            src="/Assets/trs-logo.png"
            alt="TRS Group Logo"
            width={160}
            height={100}
            className="w-1/4 h-full object-contain rounded-2xl shadow-2xl mx-auto"
          /> */}
        {/* Header Section */}
        <motion.div className="text-center mb-16" variants={containerVariants}>
          <motion.h2
            className="mb-6 text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight"
            variants={containerVariants}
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
            Why To Choose Us
          </motion.h2>

          {/* <motion.p
            className="text-lg text-gray-600 max-w-5xl mx-auto leading-relaxed"
            variants={containerVariants}
          >
            We work with honesty and trust, providing you with Domestic &
            International courier services, import/export solutions, transport,
            and custom clearing — all under one roof, backed by a skilled and
            reliable team.
          </motion.p> */}
        </motion.div>

        {/* Service Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {services.map((service, index) => {
            // const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className={`relative group rounded-3xl p-8 border ${service.borderColor} bg-white shadow-xl hover:shadow-xl overflow-hidden transition-all duration-500`}
                variants={cardVariants}
                whileHover="hover"
              >
                {/* Hover Glow Background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-10 group-hover:opacity-20 blur-2xl transition-all duration-700`}
                />

                {/* Icon */}
                <motion.div
                  className={`shadow-xl relative z-10 inline-flex items-center justify-center mb-6 p-1 rounded-2xl ${service.bgColor} border ${service.borderColor}`}
                  variants={iconContainerVariants}
                  whileHover="hover"
                >
                  {/* <Icon className={`w-8 h-8 ${service.iconColor}`} /> */}
                  <div className="w-16 h-16 bg-white rounded-xl border border-emerald-100/60 flex items-center justify-center transition-all duration-500 shadow-sm">
                    <Image
                      src="/Assets/trs-logo.png" // Add your values image
                      alt="Our Values"
                      width={240}
                      height={24}
                      className="object-contain"
                    />
                  </div>
                </motion.div>

                {/* Title & Description */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Decorative Line */}
        {/* <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="w-64 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full"
            animate={{
              scaleX: [0.6, 1.2, 0.6],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: [0.42, 0, 0.58, 1],
            }}
          />
        </motion.div> */}
      </div>
    </motion.section>
  );
};

export default Whytochooseus;
