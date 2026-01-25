// "use client";
// import React from "react";
// import { motion, Variants } from "framer-motion";
// import Image from "next/image";
// import { Star, Crown } from "lucide-react";

// const Client = () => {
//   const brands = [
//     { id: 1, icon: "/Assets/client logo/1.png" },
//     { id: 2, icon: "/Assets/client logo/2.png" },
//     { id: 3, icon: "/Assets/client logo/3.png" },
//     { id: 4, icon: "/Assets/client logo/4.png" },
//     { id: 5, icon: "/Assets/client logo/5.png" },
//     { id: 6, icon: "/Assets/client logo/6.png" },
//     { id: 7, icon: "/Assets/client logo/7.png" },
//     { id: 8, icon: "/Assets/client logo/8.png" },
//     { id: 9, icon: "/Assets/client logo/9.png" },
//     { id: 10, icon: "/Assets/client logo/10.png" },
//     { id: 11, icon: "/Assets/client logo/11.png" },
//     { id: 12, icon: "/Assets/client logo/12.png" },
//     { id: 13, icon: "/Assets/client logo/13.png" },
//     { id: 14, icon: "/Assets/client logo/14.png" },
//     { id: 15, icon: "/Assets/client logo/15.png" },
//     { id: 16, icon: "/Assets/client logo/16.png" },
//     { id: 17, icon: "/Assets/client logo/17.png" },
//     { id: 18, icon: "/Assets/client logo/18.png" },
//     { id: 19, icon: "/Assets/client logo/19.png" },
//     { id: 20, icon: "/Assets/client logo/20.png" },
//     { id: 21, icon: "/Assets/client logo/21.png" },
//     { id: 22, icon: "/Assets/client logo/22.png" },
//     { id: 23, icon: "/Assets/client logo/23.png" },
//     { id: 24, icon: "/Assets/client logo/24.png" },
//     { id: 25, icon: "/Assets/client logo/25.png" },
//     { id: 26, icon: "/Assets/client logo/26.png" },
//     { id: 27, icon: "/Assets/client logo/27.png" },
//     { id: 28, icon: "/Assets/client logo/28.png" },
//     { id: 29, icon: "/Assets/client logo/29.png" },
//     { id: 30, icon: "/Assets/client logo/30.png" },
//   ];

//   // Animation variants
//   const containerVariants: Variants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.03, // Faster stagger for many items
//         duration: 0.8
//       }
//     }
//   };

//   // const itemVariants: Variants = {
//   //   hidden: {
//   //     opacity: 0,
//   //     y: 40,
//   //     scale: 0.8,
//   //     rotateY: -90
//   //   },
//   //   visible: {
//   //     opacity: 1,
//   //     y: 0,
//   //     scale: 1,
//   //     rotateY: 0,
//   //     transition: {
//   //       duration: 0.6,
//   //       ease: [0.25, 0.46, 0.45, 0.94]
//   //     }
//   //   }
//   // };

//   const cardVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       y: 30,
//       scale: 0.9
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: {
//         duration: 0.5,
//         ease: "easeOut"
//       }
//     },
//     hover: {
//       y: -8,
//       scale: 1.05,
//       rotateY: 5,
//       boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut"
//       }
//     }
//   };

//   const titleVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       y: 30
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut"
//       }
//     }
//   };

//   const textVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       y: 20
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         delay: 0.3,
//         ease: "easeOut"
//       }
//     }
//   };

//   const badgeVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       scale: 0.8,
//       y: -20
//     },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         ease: "backOut"
//       }
//     },
//     hover: {
//       scale: 1.05,
//       y: -2,
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut"
//       }
//     }
//   };

//   const starVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       scale: 0
//     },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: {
//         duration: 0.4,
//         ease: "backOut"
//       }
//     },
//     twinkle: {
//       scale: [1, 1.2, 1],
//       opacity: [1, 0.7, 1],
//       transition: {
//         duration: 2,
//         repeat: Infinity,
//         ease: "easeInOut"
//       }
//     }
//   };

//   const imageVariants: Variants = {
//     hidden: {
//       opacity: 0.8,
//       scale: 1.1
//     },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: {
//         duration: 0.6,
//         ease: "easeOut"
//       }
//     },
//     hover: {
//       scale: 1.15,
//       rotate: [0, -2, 2, 0],
//       transition: {
//         duration: 0.5,
//         ease: "easeInOut"
//       }
//     }
//   };

//   const floatingParticleVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       scale: 0
//     },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut"
//       }
//     },
//     float: {
//       y: [0, -15, 0],
//       x: [0, 8, 0],
//       transition: {
//         duration: 3,
//         repeat: Infinity,
//         ease: "easeInOut"
//       }
//     }
//   };

//   return (
//     <motion.section
//       className="relative py-8 sm:py-12 md:py-16 bg-gray-50 overflow-hidden"
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-50px" }}
//       variants={containerVariants}
//     >
//       {/* Background Floating Particles */}
//       <motion.div
//         className="absolute top-10 left-10 w-2 h-2 bg-amber-400/40 rounded-full"
//         variants={floatingParticleVariants}
//         animate="float"
//       />
//       <motion.div
//         className="absolute top-20 right-20 w-3 h-3 bg-blue-400/30 rounded-full"
//         variants={floatingParticleVariants}
//         animate="float"
//         transition={{ delay: 1 }}
//       />
//       <motion.div
//         className="absolute bottom-20 left-20 w-1.5 h-1.5 bg-amber-500/50 rounded-full"
//         variants={floatingParticleVariants}
//         animate="float"
//         transition={{ delay: 2 }}
//       />
//       <motion.div
//         className="absolute bottom-10 right-10 w-2.5 h-2.5 bg-blue-500/40 rounded-full"
//         variants={floatingParticleVariants}
//         animate="float"
//         transition={{ delay: 1.5 }}
//       />

//       {/* Background Glow Effects */}
//       <motion.div
//         className="absolute top-0 left-1/4 w-48 h-48 bg-amber-200/20 rounded-full blur-3xl"
//         initial={{ scale: 0, opacity: 0 }}
//         whileInView={{ scale: 1, opacity: 1 }}
//         transition={{ duration: 1.5, ease: "easeOut" }}
//         viewport={{ once: true }}
//       />
//       <motion.div
//         className="absolute bottom-0 right-1/4 w-40 h-40 bg-blue-200/15 rounded-full blur-3xl"
//         initial={{ scale: 0, opacity: 0 }}
//         whileInView={{ scale: 1, opacity: 1 }}
//         transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
//         viewport={{ once: true }}
//       />

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <motion.div
//           className="text-center mb-8 sm:mb-10 md:mb-12"
//           variants={containerVariants}
//         >
//           {/* Trust Badge */}
//           <motion.div
//             className="inline-flex items-center gap-1 sm:gap-2 px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-amber-400/10 border border-amber-400/20 mb-4 sm:mb-6 backdrop-blur-sm"
//             variants={badgeVariants}
//             whileHover="hover"
//           >
//             <div className="flex items-center gap-0.5 sm:gap-1">
//               {[...Array(5)].map((_, i) => (
//                 <motion.div
//                   key={i}
//                   variants={starVariants}
//                   animate="twinkle"
//                   transition={{ delay: i * 0.2 }}
//                 >
//                   <Star
//                     className="w-3 h-3 sm:w-4 sm:h-4 text-amber-500"
//                     fill="currentColor"
//                   />
//                 </motion.div>
//               ))}
//             </div>
//             <motion.div
//               whileHover={{ rotate: 360 }}
//               transition={{ duration: 0.6 }}
//             >
//               <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
//             </motion.div>
//             <span className="text-xs sm:text-sm font-semibold text-gray-700">
//               Trusted by Industry Leaders
//             </span>
//           </motion.div>

//           {/* Main Title */}
//           <motion.h2
//             className="mb-6 text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight"
//             variants={titleVariants}
//           >
//             Partnered with Global Brands
//           </motion.h2>

//           {/* Description */}
//           <motion.p
//             className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0"
//             variants={textVariants}
//           >
//             Collaborating with world-renowned companies to deliver exceptional
//             solutions and drive innovation across industries.
//           </motion.p>
//         </motion.div>

//         {/* Animated Logo Grid */}
//         <motion.div
//           className="relative"
//           variants={containerVariants}
//         >
//           <motion.div
//             className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-6 gap-4 sm:gap-6 md:gap-8"
//             variants={containerVariants}
//           >
//             {brands.map((brand, index) => (
//               <motion.div
//                 key={brand.id}
//                 className="flex items-center justify-center p-2 sm:p-2 bg-white rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
//                 variants={cardVariants}
//                 whileHover="hover"
//                 custom={index}
//               >
//                 {/* Hover Gradient Overlay */}
//                 <motion.div
//                   className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"
//                   whileHover={{ opacity: 1 }}
//                 />

//                 {/* Animated Border */}
//                 <motion.div
//                   className="absolute inset-0 border-2 border-transparent rounded-lg"
//                   whileHover={{
//                     borderColor: "rgba(251, 191, 36, 0.2)",
//                     transition: { duration: 0.3 }
//                   }}
//                 />

//                 {/* Logo Container */}
//                 <motion.div
//                   className="relative w-20 h-10 sm:w-24 sm:h-12 md:w-32 md:h-16 transition-all duration-300 z-10"
//                   variants={imageVariants}
//                   whileHover="hover"
//                 >
//                   <Image
//                     src={brand.icon}
//                     alt={`Client logo ${brand.id}`}
//                     fill
//                     className="object-contain filter group-hover:brightness-110 group-hover:contrast-110"
//                     sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, 128px"
//                   />
//                 </motion.div>

//                 {/* Particle Effects */}
//                 <motion.div
//                   className="absolute top-1 right-1 w-1 h-1 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100"
//                   whileHover={{
//                     opacity: [0, 1, 0],
//                     scale: [1, 1.5, 1],
//                     transition: {
//                       duration: 1.5,
//                       repeat: Infinity,
//                       repeatDelay: 0.5
//                     }
//                   }}
//                 />
//                 <motion.div
//                   className="absolute bottom-1 left-1 w-1 h-1 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100"
//                   whileHover={{
//                     opacity: [0, 1, 0],
//                     scale: [1, 1.8, 1],
//                     transition: {
//                       duration: 2,
//                       repeat: Infinity,
//                       repeatDelay: 1,
//                       delay: 0.3
//                     }
//                   }}
//                 />

//                 {/* Subtle Pulse Effect */}
//                 <motion.div
//                   className="absolute inset-0 bg-gradient-to-r from-amber-400/0 to-blue-500/0 rounded-lg opacity-0 group-hover:opacity-10"
//                   whileHover={{
//                     opacity: [0.1, 0.2, 0.1],
//                     transition: {
//                       duration: 2,
//                       repeat: Infinity,
//                       ease: "easeInOut"
//                     }
//                   }}
//                 />
//               </motion.div>
//             ))}
//           </motion.div>
//         </motion.div>
//       </div>
//     </motion.section>
//   );
// };

// export default Client;

"use client";
import React from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { Star, Crown } from "lucide-react";

interface ClientProps {
  color?: "blue" | "green" | "purple" | "amber"; // default is "blue"
}

const gradientMap: Record<string, string> = {
  blue: "from-gray-800 to-blue-600",
  green: "from-gray-800 to-green-600",
  purple: "from-gray-800 to-purple-600",
  amber: "from-gray-800 to-amber-600",
};

const Client: React.FC<ClientProps> = ({ color = "blue" }) => {
  const brands = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    icon: `/Assets/client logo/${i + 1}.png`,
  }));

  const gradientClass = gradientMap[color];

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.03, duration: 0.8 },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
    hover: {
      y: -8,
      scale: 1.05,
      rotateY: 5,
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const badgeVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: -20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.6, ease: "backOut" },
    },
    hover: {
      scale: 1.05,
      y: -2,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  return (
    <motion.section
      className="relative py-8 sm:py-12 md:py-16 bg-transparent overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-8 sm:mb-10 md:mb-12"
          variants={containerVariants}
        >
          {/* Trust Badge */}
          {/* <motion.div
            className={`inline-flex items-center gap-1 sm:gap-2 px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-${color}-400/10 border border-${color}-400/20 mb-4 sm:mb-6 backdrop-blur-sm`}
            variants={badgeVariants}
            whileHover="hover"
          >
            <div className="flex items-center gap-0.5 sm:gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 sm:w-4 sm:h-4 text-${color}-500`}
                  fill="currentColor"
                />
              ))}
            </div>
            <Crown className={`w-4 h-4 sm:w-5 sm:h-5 text-${color}-600`} />
            <span className="text-xs sm:text-sm font-semibold text-gray-700">
              Trusted by Industry Leaders
            </span>
          </motion.div> */}
          <motion.div
            className="inline-flex items-center gap-1 sm:gap-2 px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-amber-400/10 border border-amber-400/20 mb-4 sm:mb-6 backdrop-blur-sm"
            variants={badgeVariants}
            whileHover="hover"
          >
            <div className="flex items-center gap-0.5 sm:gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  variants={badgeVariants}
                  animate="twinkle"
                  transition={{ delay: i * 0.2 }}
                >
                  <Star
                    className="w-3 h-3 sm:w-4 sm:h-4 text-amber-500"
                    fill="currentColor"
                  />
                </motion.div>
              ))}
            </div>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            </motion.div>
            <span className="text-xs sm:text-sm font-semibold text-gray-700">
              Trusted by Industry Leaders
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h2
            className={`mb-6 text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r ${gradientClass} bg-clip-text font-serif tracking-wide text-transparent leading-tight`}
            variants={titleVariants}
          >
            Partnered with Global Brands
          </motion.h2>

          {/* Description */}
          <motion.p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
            Collaborating with world-renowned companies to deliver exceptional
            solutions and drive innovation across industries.
          </motion.p>
        </motion.div>

        {/* Animated Logo Grid */}
        <motion.div className="relative" variants={containerVariants}>
          <motion.div
            className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-6 gap-4 sm:gap-6 md:gap-8"
            variants={containerVariants}
          >
            {brands.map((brand, index) => (
              <motion.div
                key={brand.id}
                className="flex items-center justify-center p-2 sm:p-2 bg-white rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
                variants={cardVariants}
                whileHover="hover"
                custom={index}
              >
                {/* Hover Gradient Overlay */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br from-${color}-400/5 to-${color}-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg`}
                  whileHover={{ opacity: 1 }}
                />

                {/* Logo Container */}
                <motion.div className="relative w-20 h-10 sm:w-24 sm:h-12 md:w-32 md:h-16 transition-all duration-300 z-10">
                  <Image
                    src={brand.icon}
                    alt={`Client logo ${brand.id}`}
                    fill
                    className="object-contain filter group-hover:brightness-110 group-hover:contrast-110"
                    sizes="(max-width: 640px) 80px, (max-width: 768px) 96px, 128px"
                  />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Client;
