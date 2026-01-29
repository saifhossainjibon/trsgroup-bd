// import React from "react";
// import {
//   Target,
//   Eye,
//   Heart,
//   ArrowRight,
//   Users,
//   History,
// } from "lucide-react";

// const Aboutthegroup: React.FC = () => {
//   return (
//     <section id="about" className="relative py-20 bg-gray-50 overflow-hidden">
//       {/* Background decorative elements */}
//       <div className="absolute top-0 right-0 w-72 h-72 bg-blue-50 rounded-full -translate-y-36 translate-x-36 opacity-60"></div>
//       <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-50 rounded-full translate-y-48 -translate-x-48 opacity-40"></div>

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Main Content Grid */}
//         <div className="text-center pb-12">
//           <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text  font-serif  tracking-wide text-transparent leading-tight">
//             About TRS GROUP
//           </h2>
//         </div>

//         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 lg:mb-20">
//           {/* Text Content */}
//           <div className="space-y-6">
//             <div className="space-y-4">
//               <p className="text-lg lg:text-xl text-gray-600 leading-relaxed">
//                 TRS Group consists of several service providers. Our main
//                 Driving power is honesty and trustworthiness. We work with high
//                 reliability.
//                 <br />
//                 The main goal of our service is to perform work quickly with
//                 security. We believe in work, not speech. We measure our
//                 performance through the work of our respected business partners.
//                 We consider each of our activities important and work them with
//                 equal importance. <br /> Our organization has been providing
//                 services to various domestic and International companies for
//                 more than an era. Now, it is working with more enterprising and
//                 powerfully with respect all company. Each of our all
//                 organizations is an example of trustworthiness.
//               </p>
//             </div>

//             {/* Action Buttons */}
//             <div className="flex flex-col sm:flex-row gap-4 pt-4">
//               <button className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-blue-600">
//                 <History className="w-5 h-5 mr-3" />
//                 Our History
//                 <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
//               </button>

//               <button className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-blue-600 bg-white border-2 border-blue-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg">
//                 <Users className="w-5 h-5 mr-3" />
//                 Meet Our Team
//                 <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
//               </button>
//             </div>
//           </div>

//           {/* Image Section */}
//           <div className="relative">
//             <div
//               className="relative w-full h-[500px] bg-cover bg-center shadow-2xl"
//               style={{
//                 backgroundImage: `url('https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1200')`,
//               }}
//             >
//               <div className="absolute top-0 left-0 w-32 h-12 bg-blue-600" />

//               <div className="absolute bottom-8 left-8 bg-white p-8 shadow-xl">
//                 <div className="text-7xl font-bold text-blue-600 mb-2">22</div>
//                 <div className="text-sm font-bold tracking-wider text-gray-900">
//                   YEARS EXPERIENCE
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Values Grid */}
//         <div className="grid md:grid-cols-3 gap-8">
//           {/* Mission Card - Soothing Blue */}
//           <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/90 via-sky-50/20 to-white/80 backdrop-blur-xl p-8 border border-white/70 shadow-sm hover:shadow-2xl transition-all duration-700">
//             {/* Glass Morphism Background */}
//             <div className="absolute inset-0 bg-gradient-to-br from-sky-200/10 via-transparent to-blue-100/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//             {/* Floating Accent Elements */}
//             <div className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-sky-200/15 to-blue-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"></div>
//             <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-blue-100/10 to-transparent rounded-full blur-md opacity-0 group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"></div>

//             {/* Soothing Border Glow */}
//             <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-sky-300/0 via-sky-400/20 to-blue-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

//             <div className="relative z-10">
//               <div className="flex items-start gap-6 mb-8">
//                 <div className="relative">
//                   {/* Soothing Blue Icon Container */}
//                   <div className="w-16 h-16 bg-gradient-to-br from-white to-sky-50/90 rounded-2xl border border-sky-100/60 flex items-center justify-center group-hover:border-sky-200/80 group-hover:bg-white/95 transition-all duration-500 shadow-sm">
//                     <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-400 rounded-xl flex items-center justify-center shadow-lg shadow-sky-400/20 group-hover:scale-110 transition-transform duration-300">
//                       <Target className="w-6 h-6 text-white" />
//                     </div>
//                   </div>
//                   {/* Subtle Icon Glow */}
//                   <div className="absolute -inset-2 bg-sky-300/15 rounded-2xl blur-sm group-hover:blur-md transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
//                 </div>

//                 <div>
//                   <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
//                     Our Mission
//                   </h3>
//                   <div className="w-16 h-0.5 bg-gradient-to-r from-sky-400 to-blue-400 mb-4 group-hover:w-20 transition-all duration-500"></div>
//                 </div>
//               </div>

//               <p className="text-slate-600/90 leading-relaxed text-lg font-light  border-l-2 border-slate-100/60 group-hover:border-sky-200/70 transition-all duration-500 pl-4 group-hover:pl-6">
//                 To provide innovative and reliable business solutions that drive
//                 growth and success for our clients across all industries we
//                 serve.
//               </p>
//             </div>
//           </div>

//           {/* Vision Card - Soothing Orange */}
//           <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/90 via-amber-50/20 to-white/80 backdrop-blur-xl p-8 border border-white/70 shadow-sm hover:shadow-2xl transition-all duration-700">
//             <div className="absolute inset-0 bg-gradient-to-br from-amber-200/10 via-transparent to-orange-100/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//             <div className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-amber-200/15 to-orange-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"></div>
//             <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-orange-100/10 to-transparent rounded-full blur-md opacity-0 group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"></div>

//             <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-300/0 via-amber-400/20 to-orange-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

//             <div className="relative z-10">
//               <div className="flex items-start gap-6 mb-8">
//                 <div className="relative">
//                   <div className="w-16 h-16 bg-gradient-to-br from-white to-amber-50/90 rounded-2xl border border-amber-100/60 flex items-center justify-center group-hover:border-amber-200/80 group-hover:bg-white/95 transition-all duration-500 shadow-sm">
//                     <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-400 rounded-xl flex items-center justify-center shadow-lg shadow-amber-400/20 group-hover:scale-110 transition-transform duration-300">
//                       <Eye className="w-6 h-6 text-white" />
//                     </div>
//                   </div>
//                   <div className="absolute -inset-2 bg-amber-300/15 rounded-2xl blur-sm group-hover:blur-md transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
//                 </div>

//                 <div>
//                   <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
//                     Our Vision
//                   </h3>
//                   <div className="w-16 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 mb-4 group-hover:w-20 transition-all duration-500"></div>
//                 </div>
//               </div>

//               <p className="text-slate-600/90 leading-relaxed text-lg font-light  border-l-2 border-slate-100/60 group-hover:border-amber-200/70 transition-all duration-500 pl-4 group-hover:pl-6">
//                 To be the leading group of companies in Bangladesh, recognized
//                 for excellence, innovation, and commitment to customer
//                 satisfaction.
//               </p>
//             </div>
//           </div>

//           {/* Values Card - Soothing Green */}
//           <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/90 via-emerald-50/20 to-white/80 backdrop-blur-xl p-8 border border-white/70 shadow-sm hover:shadow-2xl transition-all duration-700">
//             <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/10 via-transparent to-green-100/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//             <div className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-emerald-200/15 to-green-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"></div>
//             <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-green-100/10 to-transparent rounded-full blur-md opacity-0 group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"></div>

//             <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-300/0 via-emerald-400/20 to-green-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

//             <div className="relative z-10">
//               <div className="flex items-start gap-6 mb-8">
//                 <div className="relative">
//                   <div className="w-16 h-16 bg-gradient-to-br from-white to-emerald-50/90 rounded-2xl border border-emerald-100/60 flex items-center justify-center group-hover:border-emerald-200/80 group-hover:bg-white/95 transition-all duration-500 shadow-sm">
//                     <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-400 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-400/20 group-hover:scale-110 transition-transform duration-300">
//                       <Heart className="w-6 h-6 text-white" />
//                     </div>
//                   </div>
//                   <div className="absolute -inset-2 bg-emerald-300/15 rounded-2xl blur-sm group-hover:blur-md transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
//                 </div>

//                 <div>
//                   <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
//                     Our Values
//                   </h3>
//                   <div className="w-16 h-0.5 bg-gradient-to-r from-emerald-400 to-green-400 mb-4 group-hover:w-20 transition-all duration-500"></div>
//                 </div>
//               </div>

//               <p className="text-slate-600/90 leading-relaxed text-lg font-light border-l-2 border-slate-100/60 group-hover:border-emerald-200/70 transition-all duration-500 pl-4 group-hover:pl-6">
//                 Integrity, Accountability, Honesty, Respect, Trust, Teamwork, Dependability, Commitment.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Aboutthegroup;

// import React from "react";
// import { motion, Variants } from "framer-motion";
// import { Target, Eye, Heart, ArrowRight, Users, History } from "lucide-react";
// import Link from "next/link";
// import Image from "next/image";
// const MotionLink = motion(Link);

// // Properly typed animation variants
// const containerVariants: Variants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.2,
//       duration: 0.8,
//     },
//   },
// };

// const itemVariants: Variants = {
//   hidden: { opacity: 0, y: 50 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: "easeOut",
//     },
//   },
// };

// const cardVariants: Variants = {
//   hidden: { opacity: 0, scale: 0.9 },
//   visible: {
//     opacity: 1,
//     scale: 1,
//     transition: {
//       duration: 0.6,
//       ease: "easeOut",
//     },
//   },
//   hover: {
//     scale: 1.02,
//     transition: {
//       duration: 0.3,
//       ease: "easeInOut",
//     },
//   },
// };

// const imageVariants: Variants = {
//   hidden: { opacity: 0, x: 100 },
//   visible: {
//     opacity: 1,
//     x: 0,
//     transition: {
//       duration: 1,
//       ease: "easeOut",
//     },
//   },
// };

// const numberVariants: Variants = {
//   hidden: { scale: 0, opacity: 0 },
//   visible: {
//     scale: 1,
//     opacity: 1,
//     transition: {
//       duration: 0.8,
//       ease: [0.34, 1.56, 0.64, 1],
//     },
//   },
// };

// const Aboutthegroup: React.FC = () => {
//   return (
//     <motion.section
//       id="about"
//       className="relative py-20 bg-gray-50 overflow-hidden"
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-100px" }}
//       variants={containerVariants}
//     >
//       {/* Background decorative elements with animation */}
//       <motion.div
//         className="absolute top-0 right-0 w-72 h-72 bg-blue-50 rounded-full -translate-y-36 translate-x-36 opacity-60"
//         initial={{ scale: 0, opacity: 0 }}
//         animate={{ scale: 1, opacity: 0.6 }}
//         transition={{ duration: 1.5, ease: "easeOut" }}
//       />
//       <motion.div
//         className="absolute bottom-0 left-0 w-96 h-96 bg-amber-50 rounded-full translate-y-48 -translate-x-48 opacity-40"
//         initial={{ scale: 0, opacity: 0 }}
//         animate={{ scale: 1, opacity: 0.4 }}
//         transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
//       />

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Main Title */}
//         <motion.div className="text-center pb-12" variants={itemVariants}>

//           <Image
//             src="/Assets/trs-logo.png"
//             alt="TRS Group Logo"
//             width={160}
//             height={100}
//             className="w-1/8 h-full object-contain rounded-2xl shadow-xl mx-auto p-3 bg-white"
//           />

//           <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
//             About TRS GROUP
//           </h2>
//         </motion.div>

//         {/* Main Content Grid */}
//         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 lg:mb-20">
//           {/* Text Content */}
//           <motion.div className="space-y-6" variants={containerVariants}>
//             <motion.div className="space-y-4" variants={itemVariants}>
//               <motion.p
//                 className="text-lg lg:text-xl text-gray-800  leading-relaxed"
//                 variants={containerVariants}
//               >
//                 {[
//                   "TRS Group consists of several service providers. Our main Driving power is honesty and trustworthiness. We work with high reliability.",
//                   "The main goal of our service is to perform work quickly with security. We believe in work, not speech. We measure our performance through the work of our respected business partners. We consider each of our activities important and work them with equal importance.",
//                   "Our organization has been providing services to various domestic and International companies for more than an era. Now, it is working with more enterprising and powerfully with respect all company. Each of our all organizations is an example of trustworthiness.",
//                 ].map((paragraph, index) => (
//                   <motion.span
//                     key={index}
//                     variants={itemVariants}
//                     className="block mb-4"
//                   >
//                     {paragraph}
//                   </motion.span>
//                 ))}
//               </motion.p>
//             </motion.div>

//             {/* Action Buttons */}
//             {/* <motion.div
//   className="flex flex-col sm:flex-row gap-4 pt-4"
//   variants={itemVariants}
// >
//   <Link href="/contact-us" passHref>
//     <motion.a
//       className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-blue-600 cursor-pointer"
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.95 }}
//     >
//       <History className="w-5 h-5 mr-3" />
//       Contact Us
//       <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
//     </motion.a>
//   </Link>

//   <Link href="/about-us" passHref>
//     <motion.a
//       className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-blue-600 bg-white border-2 border-blue-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg cursor-pointer"
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.95 }}
//     >
//       <Users className="w-5 h-5 mr-3" />
//       About Us
//       <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
//     </motion.a>
//   </Link>
// </motion.div> */}
//             <motion.div
//               className="flex flex-col sm:flex-row gap-4 pt-4"
//               variants={itemVariants}
//             >
//               <MotionLink
//                 href="/contact-us"
//                 className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-blue-600 cursor-pointer"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <History className="w-5 h-5 mr-3" />
//                 Contact Us
//                 <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
//               </MotionLink>

//               <MotionLink
//                 href="/about-us"
//                 className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-blue-600 bg-white border-2 border-blue-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg cursor-pointer"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//               >
//                 <Users className="w-5 h-5 mr-3" />
//                 About Us
//                 <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
//               </MotionLink>
//             </motion.div>
//           </motion.div>

//           {/* Image Section */}
//           <motion.div className="relative" variants={imageVariants}>
//             <motion.div
//               className="relative w-full h-[500px] bg-cover bg-center shadow-2xl rounded-lg overflow-hidden"
//               style={{
//                 backgroundImage: `url('https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1200')`,
//               }}
//               whileHover={{ scale: 1.02 }}
//               transition={{ duration: 0.3 }}
//             >
//               <motion.div
//                 className="absolute top-0 left-0 w-32 h-12 bg-blue-600"
//                 initial={{ width: 0 }}
//                 whileInView={{ width: "8rem" }}
//                 transition={{ duration: 0.8, ease: "easeOut" }}
//                 viewport={{ once: true }}
//               />

//               <motion.div
//                 className="absolute bottom-8 left-8 bg-white p-8 shadow-xl"
//                 initial="hidden"
//                 whileInView="visible"
//                 variants={numberVariants}
//                 viewport={{ once: true }}
//                 whileHover={{ scale: 1.05 }}
//               >
//                 <motion.div
//                   className="text-7xl font-bold text-blue-600 mb-2"
//                   initial={{ scale: 0 }}
//                   whileInView={{ scale: 1 }}
//                   transition={{
//                     duration: 0.6,
//                     ease: [0.34, 1.56, 0.64, 1],
//                     delay: 0.5,
//                   }}
//                   viewport={{ once: true }}
//                 >
//                   22
//                 </motion.div>
//                 <motion.div
//                   className="text-sm font-bold tracking-wider text-gray-900"
//                   initial={{ opacity: 0 }}
//                   whileInView={{ opacity: 1 }}
//                   transition={{ duration: 0.6, delay: 0.8 }}
//                   viewport={{ once: true }}
//                 >
//                   YEARS EXPERIENCE
//                 </motion.div>
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         </div>

//         {/* Values Grid */}
//         <motion.div
//           className="grid md:grid-cols-3 gap-8"
//           variants={containerVariants}
//         >
//           {/* Mission Card */}
//           <motion.div
//             className=" group relative overflow-hidden rounded-3xl bg-blue-500/20 backdrop-blur-xl p-8 shadow-xl hover:shadow-2xl transition-all duration-700"
//             variants={cardVariants}
//             initial="hidden"
//             whileInView="visible"
//             whileHover="hover"
//             viewport={{ once: true }}
//           >
//             {/* Glass Morphism Background */}
//             <div className="absolute inset-0 bg-gradient-to-br from-sky-200/10 via-transparent to-blue-100/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//             {/* Floating Accent Elements */}
//             <motion.div
//               className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-sky-200/15 to-blue-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"
//               whileHover={{ scale: 1.5, opacity: 0.3 }}
//             />
//             <motion.div
//               className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-blue-100/10 to-transparent rounded-full blur-md opacity-0 group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"
//               whileHover={{ scale: 1.25, opacity: 0.8 }}
//             />

//             {/* Soothing Border Glow */}
//             <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-sky-300/0 via-sky-400/20 to-blue-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

//             <div className="relative z-10">
//               <div className="flex items-start gap-6 mb-8">
//                 <motion.div
//                   className="relative"
//                   whileHover={{ scale: 1.1 }}
//                   transition={{ duration: 0.3 }}
//                 >
//                   <div className="w-16 h-16 bg-gradient-to-br from-white to-sky-50/90 rounded-2xl border border-sky-100/60 flex items-center justify-center group-hover:border-sky-200/80 group-hover:bg-white/95 transition-all duration-500 shadow-sm">
//                     <motion.div
//                       className="w-12 h-12 bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl flex items-center justify-center shadow-lg shadow-sky-400/20 group-hover:scale-110 transition-transform duration-300"
//                       whileHover={{ rotate: 360 }}
//                       transition={{ duration: 0.6 }}
//                     >
//                       <Target className="w-6 h-6 text-white" />
//                     </motion.div>
//                   </div>
//                   <div className="absolute -inset-2 bg-sky-300/15 rounded-2xl blur-sm group-hover:blur-md transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
//                 </motion.div>

//                 <div>
//                   <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
//                     Our Mission
//                   </h3>
//                   <motion.div
//                     className="w-16 h-0.5 bg-gradient-to-r from-blue-700 to-blue-900 mb-4 group-hover:w-20 transition-all duration-500"
//                     whileHover={{ width: "5rem" }}
//                   />
//                 </div>
//               </div>

//               <motion.p
//                 className="text-slate-600/90 leading-relaxed text-lg font-light border-l-2 border-slate-100/60 group-hover:border-sky-200/70 transition-all duration-500 pl-4 group-hover:pl-6"
//                 whileHover={{ paddingLeft: "1.5rem" }}
//               >
//                 To provide innovative and reliable business solutions that drive
//                 growth and success for our clients across all industries we
//                 serve.
//               </motion.p>
//             </div>
//           </motion.div>

//           {/* Vision Card */}
//           <motion.div
//             className="group relative overflow-hidden rounded-3xl bg-amber-600/20 backdrop-blur-xl p-8 shadow-xl hover:shadow-2xl transition-all duration-700"
//             variants={cardVariants}
//             initial="hidden"
//             whileInView="visible"
//             whileHover="hover"
//             viewport={{ once: true }}
//           >
//             <div className="absolute inset-0 bg-gradient-to-br from-amber-200/10 via-transparent to-orange-100/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//             <motion.div
//               className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-amber-200/15 to-orange-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"
//               whileHover={{ scale: 1.5, opacity: 0.3 }}
//             />
//             <motion.div
//               className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-orange-100/10 to-transparent rounded-full blur-md opacity-0 group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"
//               whileHover={{ scale: 1.25, opacity: 0.8 }}
//             />

//             <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-300/0 via-amber-400/20 to-orange-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

//             <div className="relative z-10">
//               <div className="flex items-start gap-6 mb-8">
//                 <motion.div
//                   className="relative"
//                   whileHover={{ scale: 1.1 }}
//                   transition={{ duration: 0.3 }}
//                 >
//                   <div className="w-16 h-16 bg-gradient-to-br from-white to-amber-50/90 rounded-2xl border border-amber-100/60 flex items-center justify-center group-hover:border-amber-200/80 group-hover:bg-white/95 transition-all duration-500 shadow-sm">
//                     <motion.div
//                       className="w-12 h-12 bg-gradient-to-br from-amber-600 to-orange-400 rounded-xl flex items-center justify-center shadow-lg shadow-amber-400/20 group-hover:scale-110 transition-transform duration-300"
//                       whileHover={{ rotate: 360 }}
//                       transition={{ duration: 0.6 }}
//                     >
//                       <Eye className="w-6 h-6 text-white" />
//                     </motion.div>
//                   </div>
//                   <div className="absolute -inset-2 bg-amber-300/15 rounded-2xl blur-sm group-hover:blur-md transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
//                 </motion.div>

//                 <div>
//                   <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
//                     Our Vision
//                   </h3>
//                   <motion.div
//                     className="w-16 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 mb-4 group-hover:w-20 transition-all duration-500"
//                     whileHover={{ width: "5rem" }}
//                   />
//                 </div>
//               </div>

//               <motion.p
//                 className="text-slate-600/90 leading-relaxed text-lg font-light border-l-2 border-slate-100/60 group-hover:border-amber-200/70 transition-all duration-500 pl-4 group-hover:pl-6"
//                 whileHover={{ paddingLeft: "1.5rem" }}
//               >
//                 To be the leading group of companies in Bangladesh, recognized
//                 for excellence, innovation, and commitment to customer
//                 satisfaction.
//               </motion.p>
//             </div>
//           </motion.div>

//           {/* Values Card */}
//           <motion.div
//             className="group relative overflow-hidden rounded-3xl bg-green-600/30 backdrop-blur-xl p-8 shadow-xl hover:shadow-2xl transition-all duration-700"
//             variants={cardVariants}
//             initial="hidden"
//             whileInView="visible"
//             whileHover="hover"
//             viewport={{ once: true }}
//           >
//             <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/10 via-transparent to-green-100/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//             <motion.div
//               className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-emerald-200/15 to-green-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"
//               whileHover={{ scale: 1.5, opacity: 0.3 }}
//             />
//             <motion.div
//               className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-green-100/10 to-transparent rounded-full blur-md opacity-0 group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"
//               whileHover={{ scale: 1.25, opacity: 0.8 }}
//             />

//             <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-300/0 via-emerald-400/20 to-green-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

//             <div className="relative z-10">
//               <div className="flex items-start gap-6 mb-8">
//                 <motion.div
//                   className="relative"
//                   whileHover={{ scale: 1.1 }}
//                   transition={{ duration: 0.3 }}
//                 >
//                   <div className="w-16 h-16 bg-gradient-to-br from-white to-emerald-50/90 rounded-2xl border border-emerald-100/60 flex items-center justify-center group-hover:border-emerald-200/80 group-hover:bg-white/95 transition-all duration-500 shadow-sm">
//                     <motion.div
//                       className="w-12 h-12 bg-gradient-to-br from-green-800 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-400/20 group-hover:scale-110 transition-transform duration-300"
//                       whileHover={{ rotate: 360 }}
//                       transition={{ duration: 0.6 }}
//                     >
//                       <Heart className="w-6 h-6 text-white" />
//                     </motion.div>
//                   </div>
//                   <div className="absolute -inset-2 bg-emerald-300/15 rounded-2xl blur-sm group-hover:blur-md transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
//                 </motion.div>

//                 <div>
//                   <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
//                     Our Values
//                   </h3>
//                   <motion.div
//                     className="w-16 h-0.5 bg-gradient-to-r from-green-800 to-green-600 mb-4 group-hover:w-20 transition-all duration-500"
//                     whileHover={{ width: "5rem" }}
//                   />
//                 </div>
//               </div>

//               <motion.p
//                 className="text-slate-600/90 leading-relaxed text-lg font-light border-l-2 border-slate-100/60 group-hover:border-emerald-200/70 transition-all duration-500 pl-4 group-hover:pl-6"
//                 whileHover={{ paddingLeft: "1.5rem" }}
//               >
//                 Integrity, Accountability, Honesty, Respect, Trust, Teamwork,
//                 Dependability, Commitment.
//               </motion.p>
//             </div>
//           </motion.div>
//         </motion.div>
//       </div>
//     </motion.section>
//   );
// };

// export default Aboutthegroup;

import React from "react";
import { motion, Variants } from "framer-motion";
// import { ArrowRight, Users, History } from "lucide-react";
// import Link from "next/link";
import Image from "next/image";

// const MotionLink = motion(Link);

// Properly typed animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 0.8,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
  hover: {
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};

// const imageVariants: Variants = {
//   hidden: { opacity: 0, x: 100 },
//   visible: {
//     opacity: 1,
//     x: 0,
//     transition: {
//       duration: 1,
//       ease: "easeOut",
//     },
//   },
// };

// const numberVariants: Variants = {
//   hidden: { scale: 0, opacity: 0 },
//   visible: {
//     scale: 1,
//     opacity: 1,
//     transition: {
//       duration: 0.8,
//       ease: [0.34, 1.56, 0.64, 1],
//     },
//   },
// };

const Aboutthegroup: React.FC = () => {
  return (
    <motion.section
      id="about"
      className="relative py-20 bg-blue-50 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      {/* Background decorative elements with animation */}
      <motion.div
        className="absolute top-0 right-0 w-72 h-72 bg-blue-50 rounded-full -translate-y-36 translate-x-36 opacity-60"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-amber-50 rounded-full translate-y-48 -translate-x-48 opacity-40"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Title */}
        <motion.div className="text-center pb-12" variants={itemVariants}>
          {/* <Image
            src="/Assets/trs-logo.png"
            alt="TRS Group Logo"
            width={160}
            height={100}
            className="w-1/8 h-full object-contain rounded-2xl shadow-xl mx-auto p-3 bg-white"
          /> */}

          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
            Our Establishment
          </h2>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 lg:mb-20">
          {/* Text Content */}
                    {/* Image Section */}
          <div className="relative w-full h-[500px] bg-white rounded-xl border border-blue-100/60 flex items-center justify-center transition-all duration-500 shadow-xl">
            <Image
              src="/Assets/trs-logo.png" // Add your values image
              alt="Our Values"
              width={440}
              height={24}
              className="object-contain"
            />
          </div>
          <motion.div className="space-y-6" variants={containerVariants}>
            <motion.div className="space-y-4" variants={itemVariants}>
              <motion.p
                className="text-lg lg:text-xl text-gray-800 leading-relaxed"
                variants={containerVariants}
              >
                {[
                  "Established in 2007, TRS Group consists of several service providers. Our main driving power is honesty and trustworthiness. We work with high reliability & speed.",
                  "The main goal of our service is to perform work quickly with security. We believe in work, not speech. We measure our performance through the work of our respected business partners. We consider each of our activities important and work them with equal importance.",
                  "Our organization has been providing services to various domestic and international companies for more than an era. Now, it is working more enterprisingly and powerfully with respect to all companies. Each of our organizations is an example of trustworthiness.",
                ].map((paragraph, index) => (
                  <motion.span
                    key={index}
                    variants={itemVariants}
                    className="block mb-4"
                  >
                    {paragraph}
                  </motion.span>
                ))}
              </motion.p>
            </motion.div>

            {/* Action Buttons */}
            {/* <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-4"
              variants={itemVariants}
            >
              <MotionLink
                href="/contact-us"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-blue-600 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <History className="w-5 h-5 mr-3" />
                Contact Us
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </MotionLink>

              <MotionLink
                href="/about-us"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-blue-600 bg-white border-2 border-blue-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Users className="w-5 h-5 mr-3" />
                About Us
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </MotionLink>
            </motion.div> */}
          </motion.div>


          {/* <motion.div className="relative" variants={imageVariants}>
            <motion.div
              className="relative w-full h-[500px] bg-cover bg-center shadow-2xl rounded-lg overflow-hidden"
              style={{
                backgroundImage: `url('https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1200')`,
              }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="absolute top-0 left-0 w-32 h-12 bg-blue-600"
                initial={{ width: 0 }}
                whileInView={{ width: "8rem" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
              />

              <motion.div
                className="absolute bottom-8 left-8 bg-white p-8 shadow-xl"
                initial="hidden"
                whileInView="visible"
                variants={numberVariants}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="text-7xl font-bold text-blue-600 mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.34, 1.56, 0.64, 1],
                    delay: 0.5,
                  }}
                  viewport={{ once: true }}
                >
                  22
                </motion.div>
                <motion.div
                  className="text-sm font-bold tracking-wider text-gray-900"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  YEARS EXPERIENCE
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div> */}
        </div>

        {/* Values Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {/* Mission Card */}
          <motion.div
            className="group relative overflow-hidden rounded-3xl bg-blue-500/20 backdrop-blur-xl p-8 shadow-xl hover:shadow-2xl transition-all duration-700"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
          >
            {/* Glass Morphism Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-200/10 via-transparent to-blue-100/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Floating Accent Elements */}
            <motion.div
              className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-sky-200/15 to-blue-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"
              whileHover={{ scale: 1.5, opacity: 0.3 }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-blue-100/10 to-transparent rounded-full blur-md opacity-0 group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"
              whileHover={{ scale: 1.25, opacity: 0.8 }}
            />

            {/* Soothing Border Glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-sky-300/0 via-sky-400/20 to-blue-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

            <div className="relative z-10">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-16 h-16 bg-white rounded-xl border border-emerald-100/60 flex items-center justify-center transition-all duration-500 shadow-sm">
                  <Image
                    src="/Assets/trs-logo.png" // Add your values image
                    alt="Our Values"
                    width={240}
                    height={24}
                    className="object-contain"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
                    Our Mission
                  </h3>
                  <motion.div
                    className="w-16 h-0.5 bg-gradient-to-r from-blue-700 to-blue-900 mb-4 group-hover:w-20 transition-all duration-500"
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
            className="group relative overflow-hidden rounded-3xl bg-amber-600/20 backdrop-blur-xl p-8 shadow-xl hover:shadow-2xl transition-all duration-700"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-200/10 via-transparent to-orange-100/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <motion.div
              className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-amber-200/15 to-orange-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"
              whileHover={{ scale: 1.5, opacity: 0.3 }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-orange-100/10 to-transparent rounded-full blur-md opacity-0 group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"
              whileHover={{ scale: 1.25, opacity: 0.8 }}
            />

            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-amber-300/0 via-amber-400/20 to-orange-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

            <div className="relative z-10">
              <div className="flex items-start gap-6 mb-8">
                <motion.div className="relative">
                  <div className="w-16 h-16 bg-white rounded-xl border border-emerald-100/60 flex items-center justify-center transition-all duration-500 shadow-sm">
                    <Image
                      src="/Assets/trs-logo.png" // Add your values image
                      alt="Our Values"
                      width={240}
                      height={24}
                      className="object-contain"
                    />
                  </div>
                  {/* <div className="absolute -inset-2 bg-emerald-300/15 rounded-2xl blur-sm group-hover:blur-md transition-all duration-300 opacity-0 group-hover:opacity-100"></div> */}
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
            className="group relative overflow-hidden rounded-3xl bg-green-600/30 backdrop-blur-xl p-8 shadow-xl hover:shadow-2xl transition-all duration-700"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/10 via-transparent to-green-100/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <motion.div
              className="absolute top-4 -right-4 w-20 h-20 bg-gradient-to-br from-emerald-200/15 to-green-100/10 rounded-full blur-lg group-hover:scale-150 group-hover:opacity-30 transition-all duration-700"
              whileHover={{ scale: 1.5, opacity: 0.3 }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-green-100/10 to-transparent rounded-full blur-md opacity-0 group-hover:opacity-80 group-hover:scale-125 transition-all duration-700 delay-100"
              whileHover={{ scale: 1.25, opacity: 0.8 }}
            />

            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-300/0 via-emerald-400/20 to-green-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105 group-hover:scale-100"></div>

            <div className="relative z-10">
              <div className="flex items-start gap-6 mb-8">
                <motion.div className="relative">
                  <div className="w-16 h-16 bg-white rounded-xl border border-emerald-100/60 flex items-center justify-center transition-all duration-500 shadow-sm">
                    <Image
                      src="/Assets/trs-logo.png" // Add your values image
                      alt="Our Values"
                      width={240}
                      height={24}
                      className="object-contain"
                    />
                  </div>
                  {/* <div className="absolute -inset-2 bg-emerald-300/15 rounded-2xl blur-sm group-hover:blur-md transition-all duration-300 opacity-0 group-hover:opacity-100"></div> */}
                </motion.div>

                <div>
                  <h3 className="text-2xl font-semibold bg-gradient-to-br from-slate-700 to-slate-600 bg-clip-text text-transparent mb-2">
                    Our Values
                  </h3>
                  <motion.div
                    className="w-16 h-0.5 bg-gradient-to-r from-green-800 to-green-600 mb-4 group-hover:w-20 transition-all duration-500"
                    whileHover={{ width: "5rem" }}
                  />
                </div>
              </div>

              <motion.p
                className="text-slate-600/90 leading-relaxed text-lg font-light border-l-2 border-slate-100/60 group-hover:border-emerald-200/70 transition-all duration-500 pl-4 group-hover:pl-6"
                whileHover={{ paddingLeft: "1.5rem" }}
              >
                Integrity, Accountability, Honesty, Respect, Trust, Teamwork,
                Dependability, Commitment.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Aboutthegroup;
