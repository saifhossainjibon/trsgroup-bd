// "use client";
// import React from "react";
// import {
//   MapPin,
//   Phone,
//   Mail,
//   Clock,
//   Send,
//   Building2,
//   Sparkles,
// } from "lucide-react";
// const Contact: React.FC = () => {
//   const branches = [
//     {
//       city: "DHAKA",
//       branch: "Corporate Oﬃce",
//       address: "House# 05, Road# 2/A, Block # E, Sector-17",
//       postal: "Uttara, Dhaka-1230",
//       phone: "88-02-55074545, +8801711-778333",
//       email: "info@trsgroupbd.com",
//     },
//     {
//       city: "CHATTOGRAM",
//       branch: "Chattogram Oﬃce",
//       address: "57/60, M.F Tower, Badamtoli , Agrabad",
//       postal: "Chattogram, Bangladesh",
//       phone: "+8801908-394899, +8801716-856162, +8801711-778666",
//       email: "info@trsgroupbd.com",
//     },
//     {
//       city: "DHAKA",
//       branch: "Registered Oﬃce",
//       address: "146, D.I.T. Extension Road (1ﬆ Floor)",
//       postal: " Fakirapool, Dhaka-1000",
//       phone: "88-02-55074545, +8801716-856162, +8801711-778444",
//       email: "info@trsgroupbd.com",
//     },
//     {
//       city: "DHAKA",
//       branch: "Registered Oﬃce",
//       address: "37, Mukta Bangla Shopping Complex (4th Floor)",
//       postal: "Mirpur, Dhaka-1216",
//       phone: "88-02-55074545, +8801711-778444",
//       email: "info@trsgroupbd.com",
//     },
//   ];
//   return (
//     <div>
// <section className="p-8 pt-40 relative flex items-center overflow-hidden ">
//   <div className="absolute inset-0 bg-[url('/Assets/trs-group-contact-us.png')] bg-cover bg-center bg-no-repeat"></div>
//   <div className="absolute inset-0 bg-black/40"></div>
//   <div className="relative max-w-6xl  p-6">
//     <div className="inline-flex items-center gap-3 px-6 py-3 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 mb-8">
//       <Sparkles className="w-5 h-5 text-amber-400" />
//       <span className="text-white font-medium underline">
//         Home / Contact Us
//       </span>
//     </div>
//     <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-8">
//       Contact Us
//     </h1>
//     <p className="text-lg  text-white max-w-3xl mx-auto leading-relaxed mb-8">
//       For any inquiries about our services, please feel free to reach out
//       to us via email, phone, or by visiting our office. We are here to
//       assist you promptly and efficiently.
//     </p>
//   </div>
// </section>

//       <div className="min-h-screen bg-white">
//         {/* Contact Cards */}
//         <section className="py-26 bg-white">
//           <div className="text-center">
//             <h4 className="text-blue-700 font-semibold italic mb-2 underline">
//               Fastest & Secured Solution & services
//             </h4>
//             <h2 className="text-3xl md:text-5xl font-bold text-[#0f172a] leading-snug mb-12">
//               Have Questions? Get in Touch
//             </h2>
//           </div>

//           <div className="max-w-6xl mx-auto px-4">
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-10">
//               <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-200 text-white">
//                 <h3 className="text-2xl font-bold  mb-6 flex items-center gap-3">
//                   <Building2 className="w-6 h-6 text-white" />
//                   Head Office
//                 </h3>
//                 <div className="space-y-6">
//                   <div className="group relative">
//                     <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-md rounded-xl transition-all duration-300 group-hover:backdrop-blur-lg"></div>
//                     <div className="relative flex items-center gap-6 p-6">
//                       <div className="bg-white p-4 rounded-xl shadow-lg shadow-black/5 group-hover:shadow-xl group-hover:shadow-black/10 transition-all duration-300">
//                         <MapPin className="w-7 h-7 text-slate-900" />
//                       </div>
//                       <div className="flex-1">
//                         <p className="font-bold text-lg mb-1">Address</p>
//                         <p className="leading-relaxed">
//                           House 123, Road 15, Block C<br />
//                           Banani, Dhaka-1213, Bangladesh
//                         </p>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="group relative">
//                     <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-md rounded-xl transition-all duration-300 group-hover:backdrop-blur-lg"></div>
//                     <div className="relative flex items-center gap-6 p-6">
//                       <div className="bg-white p-4 rounded-xl shadow-lg shadow-black/5 group-hover:shadow-xl group-hover:shadow-black/10 transition-all duration-300">
//                         <Phone className="w-7 h-7 text-slate-900" />
//                       </div>
//                       <div className="flex-1">
//                         <p className="font-bold  text-lg mb-1">Phone</p>
//                         <p className="">+880-2-9876543</p>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="group relative">
//                     <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-md rounded-xl transition-all duration-300 group-hover:backdrop-blur-lg"></div>
//                     <div className="relative flex items-center gap-6 p-6">
//                       <div className="bg-white p-4 rounded-xl shadow-lg shadow-black/5 group-hover:shadow-xl group-hover:shadow-black/10 transition-all duration-300">
//                         <Mail className="w-7 h-7 text-slate-900" />
//                       </div>
//                       <div className="flex-1">
//                         <p className="font-bold  text-lg mb-1">Email</p>
//                         <p className="">info@trsgroup.com</p>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="group relative">
//                     <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-md rounded-xl transition-all duration-300 group-hover:backdrop-blur-lg"></div>
//                     <div className="relative flex items-center gap-6 p-6">
//                       <div className="bg-white p-4 rounded-xl shadow-lg shadow-black/5 group-hover:shadow-xl group-hover:shadow-black/10 transition-all duration-300">
//                         <Clock className="w-7 h-7 text-slate-700" />
//                       </div>
//                       <div className="flex-1">
//                         <p className="font-bold  text-lg mb-1">
//                           Business Hours
//                         </p>
//                         <p className="leading-relaxed">
//                           Sun-Thu: 9:00 AM - 6:00 PM
//                           <br />
//                           Sat: 9:00 AM - 2:00 PM
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Contact Form */}
//               <div className="bg-slate-50 rounded-2xl p-8">
//                 <h2 className="text-3xl font-bold text-slate-900 mb-2">
//                   Send a Message
//                 </h2>
//                 <p className="text-slate-600 mb-8">
//                   We&apos;ll get back to you within 24 hours
//                 </p>

//                 <form className="space-y-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div>
//                       <label className="block text-sm font-medium text-slate-700 mb-2">
//                         First Name
//                       </label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
//                         placeholder="John"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-slate-700 mb-2">
//                         Last Name
//                       </label>
//                       <input
//                         type="text"
//                         className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
//                         placeholder="Doe"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-slate-700 mb-2">
//                       Email
//                     </label>
//                     <input
//                       type="email"
//                       className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
//                       placeholder="john@example.com"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-slate-700 mb-2">
//                       Subject
//                     </label>
//                     <input
//                       type="text"
//                       className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
//                       placeholder="How can we help?"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-slate-700 mb-2">
//                       Message
//                     </label>
//                     <textarea
//                       rows={4}
//                       className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors resize-vertical"
//                       placeholder="Tell us about your project..."
//                     />
//                   </div>

//                   <button
//                     type="submit"
//                     className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900  text-white py-4 px-6 rounded-xl font-semibold text-base flex items-center justify-center gap-3 transition-all duration-300 hover:bg-slate-800 hover:shadow-lg"
//                   >
//                     <Send size={18} />
//                     Send Message
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Branch Offices */}
//         <section className="py-16 bg-white relative  overflow-hidden ">
//           <div className="max-w-6xl mx-auto px-4">
//             <div className="text-center">
//               <h4 className="text-blue-700 font-semibold italic mb-2 underline">
//                 Our Branch Offices
//               </h4>
//               <h2 className="text-2xl md:text-5xl font-bold text-[#0f172a] leading-snug mb-12">
//                 Strategically located across <br /> Bangladesh to serve you
//                 better
//               </h2>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               {branches.map((branch, index) => (
//                 <div key={index} className="group relative">
//                   <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-md rounded-2xl transition-all duration-300 group-hover:backdrop-blur-lg"></div>
//                   <div className="relative bg-white/80 rounded-2xl border border-white/50 shadow-sm group-hover:shadow-xl transition-all duration-300">
//                     <div className="relative  bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white rounded-t-2xl">
//                       <div className="flex items-center justify-between mb-2">
//                         <div className="flex items-center gap-3">
//                           <Building2 className="w-6 h-6" />
//                           <h3 className="text-xl font-bold">{branch.city}</h3>
//                         </div>
//                       </div>
//                       <div className="inline-flex items-center px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
//                         <span className="text-sm font-semibold">
//                           {branch.branch}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="space-y-4 p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="bg-white p-2 rounded-lg shadow-sm">
//                           <MapPin className="w-4 h-4 text-slate-900" />
//                         </div>
//                         <p className="text-slate-900 text-sm leading-relaxed flex-1">
//                           {branch.address}
//                         </p>
//                       </div>

//                       <div className="flex items-center gap-4">
//                         <div className="bg-white p-2 rounded-lg shadow-sm">
//                           <Phone className="w-4 h-4 text-slate-900" />
//                         </div>
//                         <p className="text-slate-900 text-sm">{branch.phone}</p>
//                       </div>

//                       <div className="flex items-center gap-4">
//                         <div className="bg-white p-2 rounded-lg shadow-sm">
//                           <Mail className="w-4 h-4 text-slate-900" />
//                         </div>
//                         <p className="text-slate-900 text-sm">{branch.email}</p>
//                       </div>
//                     </div>

//                     <div className="mt-0 p-6 border-t border-slate-200/50 grid grid-cols-1 gap-2 items-center">
//                       <button className="text-center w-full px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium text-sm transition-all duration-300 hover:scale-105 group/btn flex items-center justify-center gap-2">
//                         <span>Get Directions</span>
//                         <MapPin className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         <div className=" w-full h-[400px] relative ">
//           <iframe
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58410.84589484967!2d90.38705061953125!3d23.794482764565725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7f0b39d8691%3A0x7dab3f3d6fbde666!2sTechminds%20Creative%20Solutions!5e0!3m2!1sen!2sbd!4v1760291962084!5m2!1sen!2sbd"
//             className=" top-0 left-0 w-full h-full border-0"
//             allowFullScreen
//             loading="lazy"
//             referrerPolicy="no-referrer-when-downgrade"
//             title="Techminds Creative Solutions"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Contact;

// "use client";
// import React from "react";
// import { motion, Variants } from "framer-motion";
// import {
//   MapPin,
//   Phone,
//   Mail,
//   Building2,
// } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// const Contact: React.FC = () => {
//   const companies = [
//     {
//       id: "promico-logistic",
//       name: "PROMICO LOGISTIC BANGLADESH LTD.",
//       service: "Worldwide Freight Forwarding",
//       image: "/Assets/promico-logo.png",
//       slug: "promico-logistic-bangladesh-ltd",
//     },
//     {
//       id: "trs-global",
//       name: "TRS GLOBAL SERVICES LTD.",
//       service:
//         "Worldwide Courier Service (International & Domestic), Outsourcing, Indentor, Importar Exporter, Supplier & Transport",

//       image: "/Assets/trs-global-logo1.png",
//       slug: "trs-global-services-ltd",
//     },
//     {
//       id: "trs-syndicate",
//       name: "TRS SYNDICATE",
//       service: "Govt. Authorised Customs Clearing & Forwarding Agent. Custom House (Dhaka, Chattogram, Mongla, Benapole, Pangaon), EPZ (Dhaka, Adamjee, Cumilla, Chattogram), I.C.D.",
//       image: "/Assets/trs-syndicate-logo.png",
//       slug: "trs-syndicate",
//     },
//     {
//       id: "badal-enterprise",
//       name: "BADAL ENTERPRISE",
//       service: "Govt. Authorised Customs Clearing & Forwarding Agent. Custom House (Dhaka, Chattogram, Mongla, Benapole, Pangaon), EPZ (Dhaka, Adamjee, Cumilla, Chattogram), I.C.D.",
//       image: "/Assets/trs-hroup-badal-enterprise.png",
//       slug: "badal-enterprise",
//     },
//     {
//       id: "rr-fashion",
//       name: "R.R. FASHIONS",
//       service: "Importer, Exporter & Suplier",
//       image: "/Assets/rr-fashion-logo.png",
//       slug: "r.r-fashions",
//     },
//     {
//       id: "r.r-fashion",
//       name: "R.R. FASHIONS",
//       service: "Our Brand TRS GROUP Readymade Garments and Others",
//       image: "/Assets/trsonly.png",
//       slug: "r.r-fashions",
//     },
//   ];
//   const branches = [
//     {
//       city: "DHAKA",
//       branch: "Corporate Oﬃce",
//       address: "House-05, Road-2/A, Block-E, Sector-17, Uttara",
//       postal: "Dhaka-1230, Bangladesh",
//       phone: "88-02-55074545, +8801711-778333",
//       email: "info@trsgroupbd.com",
//       href: "",
//     },
//     {
//       city: "DHAKA",
//       branch: "Registered Oﬃce",
//       address: "37, Mukta Bangla Shopping Complex (4th Floor), Mirpur-1",
//       postal: "Dhaka-1216, Bangladesh",
//       phone: "88-02-55074545, +8801711-778444",
//       email: "info@trsgroupbd.com",
//       href: "https://maps.app.goo.gl/TExAnHRe8uN71XeE8",
//     },
//     {
//       city: "CHITTAGONG",
//       branch: "CHITTAGONG Oﬃce",
//       // address: "Ground Floor-76/77, K.M Tower, Agrabad C/A",
//       address:
//         " K.M Tower, 76/77 Ground Floor, Agrabad Commercial Area, Agrabad",
//       postal: "CHITTAGONG-4000, Bangladesh",
//       phone: "+8801908-394899, +8801716-856162, +8801711-778666",
//       email: "info@trsgroupbd.com",
//       href: "https://maps.app.goo.gl/GzsqWFka14HbNPga8",
//     },
//     {
//       city: "BENAPOLE",
//       branch: "Benapole Oﬃce",
//       address: "Benapole Bazar, Benapole, Jessore, Bangladesh",
//       postal: "",
//       phone: "01727-381633, +8801929-653945",
//       email: "info@trsgroupbd.com",
//       href: "https://maps.app.goo.gl/75w2b42avvHQeDCo7",
//     },
//     {
//       city: "Savar",
//       branch: "DEPZ Oﬃce",
//       address: "DEPZ Savar, Dhaka, Bangladesh",
//       postal: "",
//       phone: "+8801715-222888, +8801711-778777",
//       email: "info@trsgroupbd.com",
//       href: "https://maps.app.goo.gl/6dKXQpXE6FiZ7UrP8",
//     },

//     {
//       city: "KHULNA",
//       branch: "Mongla Oﬃce",
//       address: "House-40, Road-15, khalishpur, Khulna, Bangladesh",
//       postal: "",
//       phone: "+8801716-718016",
//       email: "info@trsgroupbd.com",
//       href: "https://share.google/YEc8cmLCb4yvu8lKP",
//     },
//   ];

//   const containerVariants: Variants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//       },
//     },
//   };

//   const itemVariants: Variants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         ease: "easeOut" as const,
//       },
//     },
//   };

//   const cardVariants: Variants = {
//     hidden: { opacity: 0, scale: 0.9 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: {
//         duration: 0.5,
//         ease: "easeOut" as const,
//       },
//     },
//     hover: {
//       scale: 1.02,
//       y: -5,
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut" as const,
//       },
//     },
//   };
//   return (
//     <div className="bg-blue-800  -mt-6">
//       {/* Hero Section */}
//       <section className="relative  overflow-hidden ">

//         <motion.div
//           className="relative max-w-7xl mx-auto px-6 py-4 w-full"
//           initial="hidden"
//           animate="visible"
//           variants={containerVariants}
//         >
//           <motion.h1
//             variants={itemVariants}
//             className="font-serif text-center text-4xl md:text-5xl lg:text-5xl font-black text-white mb-6"
//           >
//             Contact Us
//           </motion.h1>
//         </motion.div>
//         <div className="bg-white rounded-xl p-4 max-w-2xl mx-auto mb-6">
//           {/* Assets/trsgroup-sologan.png */}
//           <Image
//             src="/Assets/trsgroup-sologan.png"
//             alt="trsgroup-sologan"
//             width={480}
//             height={280}
//             className="rounded-lg object-contain mx-auto"
//           />
// <div className="flex mt-2 gap-4 justify-center">
//   <Link
//     href="tel:43242424234"
//     className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
//   >
//     <Phone className="w-5 h-5 text-green-600 flex-shrink-0" />
//     <p className="text-green-700 text-md font-semibold">
//       43242424234
//     </p>
//   </Link>

//   <Link
//     href="mailto:info@trsgroupbd.com?cc=rafiqul@trsgroupbd.com"
//     className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
//   >
//     <Mail className="w-5 h-5 text-green-600 flex-shrink-0" />
//     <p className="text-green-700 text-md font-semibold">
//       info@trsgroupbd.com
//     </p>
//   </Link>
// </div>
//         </div>
//         <div className="max-w-[90%] mx-auto grid grid-cols-2 gap-6">
//           {companies.map((company) => (
//             <Link
//               key={company.id}
//               href={`/our-companies/${company.slug}`}
//               className="flex items-center gap-2 bg-white rounded-xl p-4 transition cursor-pointer"
//             >
//               <Image
//                 src={company.image}
//                 alt={company.name}
//                 width={180}
//                 height={180}
//                 className="rounded-lg object-contain"
//               />
//               <div>
//                 <h3 className="font-ethnocentric font text-2xl">
//                   {company.name}
//                 </h3>
//                 <p className="text-md font-bold text-blue-900">
//                   {company.service}
//                 </p>
//                 <div className="flex mt-2 gap-4">
//                   <div className="flex items-center gap-2">
//                     <Phone className="w-5 h-5 text-green-600 flex-shrink-0" />
//                     <p className="text-green-700 text-md font-semibold">
//                       43242424234
//                     </p>
//                   </div>

//                   <div className="flex items-center gap-2">
//                     <Mail className="w-5 h-5 text-green-600 flex-shrink-0" />
//                     <p className="text-green-700 text-md font-semibold">
//                       info@trsgroupbd.com
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </section>

//       {/* Contact Information */}
//       <section className="py-24 bg-blue-800">
//         <div className="max-w-7xl mx-auto px-6">
//           {/* Branch Offices */}
//           <motion.div
//             className="text-center mb-4"
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             variants={containerVariants}
//           >
//             <motion.h2
//               variants={itemVariants}
//               className="text-white text-2xl lg:text-4xl xl:text-4xl font-extrabold font-serif tracking-wide leading-tight"
//             >
//               Our TRS GROUP Bangladesh Offices
//             </motion.h2>
//           </motion.div>

// <motion.div
//   className="grid grid-cols-1 md:grid-cols-3 gap-4 "
//   initial="hidden"
//   whileInView="visible"
//   viewport={{ once: true }}
//   variants={containerVariants}
// >
//   {branches.map((branch, index) => (
//     <motion.div
//       key={index}
//       variants={cardVariants}
//       whileHover="hover"
//       className="group bg-white rounded-2xl p-8 border-2 hover:border-1 border-gray-200 hover:border-blue-600 transition-all hover:shadow-xl"
//     >
//       <div className="flex items-center gap-4 mb-6">
//         <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-600 transition-all">
//           <Building2 className="w-6 h-6 text-blue-600 group-hover:text-white" />
//         </div>
//         <div>
//           <h3 className="text-xl font-bold text-gray-900">
//             {branch.city}
//           </h3>
//           <p className="text-blue-600 font-medium">{branch.branch}</p>
//         </div>
//       </div>

//       <div className="space-y-4 mb-6">
//         <div className="flex items-start gap-4">
//           <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
//           <div>
//             <p className="text-gray-600 text-sm leading-relaxed">
//               {branch.address}
//             </p>
//             <p className="text-gray-500 text-sm">{branch.postal}</p>
//           </div>
//         </div>

//         <div className="flex items-center gap-4">
//           <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
//           <p className="text-gray-600 text-sm">{branch.phone}</p>
//         </div>

//         <div className="flex items-center gap-4">
//           <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
//           <p className="text-gray-600 text-sm">{branch.email}</p>
//         </div>
//       </div>

//       <div className="flex gap-3">
//         <a
//           href={`tel:${branch.phone.split(",")[0].trim()}`}
//           className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all transform hover:scale-105"
//         >
//           <Phone className="w-4 h-4" />
//           <span>Call</span>
//         </a>
//         <button className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all transform hover:scale-105">
//           <MapPin className="w-4 h-4" />
//           <span>Directions</span>
//         </button>
//       </div>
//     </motion.div>
//   ))}
// </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Contact;

"use client";
import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Contact: React.FC = () => {
  const companies = [
    {
      id: "promico-logistic",
      name: "PROMICO LOGISTIC BANGLADESH LTD.",
      service: "Worldwide Freight Forwarding",
      image: "/Assets/promico-logo.png",
      slug: "promico-logistic-bangladesh-ltd",
    },
    {
      id: "trs-global",
      name: "TRS GLOBAL SERVICES LTD.",
      service:
        "Worldwide Courier Service (International & Domestic), Outsourcing, Indentor, Importar Exporter, Supplier & Transport",
      image: "/Assets/trs-global-logo1.png",
      slug: "trs-global-services-ltd",
    },
    {
      id: "trs-syndicate",
      name: "TRS SYNDICATE",
      service:
        "Govt. Authorised Customs Clearing & Forwarding Agent. Custom House (Dhaka, Chattogram, Mongla, Benapole, Pangaon), EPZ (Dhaka, Adamjee, Cumilla, Chattogram), I.C.D.",
      image: "/Assets/trs-syndicate-logo.png",
      slug: "trs-syndicate",
    },
    {
      id: "badal-enterprise",
      name: "BADAL ENTERPRISE",
      service:
        "Govt. Authorised Customs Clearing & Forwarding Agent. Custom House (Dhaka, Chattogram, Mongla, Benapole, Pangaon), EPZ (Dhaka, Adamjee, Cumilla, Chattogram), I.C.D.",
      image: "/Assets/trs-hroup-badal-enterprise.png",
      slug: "badal-enterprise",
    },
    {
      id: "rr-fashion",
      name: "R.R. FASHIONS",
      service: "Importer, Exporter & Suplier",
      image: "/Assets/rr-fashion-logo.png",
      slug: "r.r-fashions",
    },
    {
      id: "r.r-fashion",
      name: "R.R. FASHIONS",
      service: "Our Brand TRS GROUP Readymade Garments and Others",
      image: "/Assets/trsonly.png",
      slug: "r.r-fashions",
    },
  ];

  const branches = [
    {
      city: "DHAKA",
      branch: "Dhaka Corporate Oﬃce",
      address: "House-05, Road-2/A, Block-E, Sector-17, Uttara",
      postal: "Dhaka-1230, Bangladesh",
      phone: "88-02-55074545, +8801716856162",
      email: "info@trsgroupbd.com",
      href: "https://maps.app.goo.gl/CTD1BB6dTjV7JyN2A",
    },
    {
      city: "DHAKA",
      branch: "Dhaka Registered Oﬃce",
      address: "37, Mukta Bangla Shopping Complex (4th Floor), Mirpur-1",
      postal: "Dhaka-1216, Bangladesh",
      phone: "88-02-55074545, +8801716-856162",
      email: "info@trsgroupbd.com",
      href: "https://maps.app.goo.gl/TExAnHRe8uN71XeE8",
    },
    {
      city: "CHITTAGONG",
      branch: "CHITTAGONG Oﬃce",
      address:
        "K.M Tower, 76/77 Ground Floor, Agrabad Commercial Area, Agrabad",
      postal: "CHITTAGONG-4000, Bangladesh",
      phone: "+8801908-394899, +8801716-856162, +8801711-778666",
      email: "info@trsgroupbd.com",
      href: "https://maps.app.goo.gl/GzsqWFka14HbNPga8",
    },
    {
      city: "BENAPOLE",
      branch: "Benapole Oﬃce",
      address: "Benapole Bazar, Benapole, Jessore, Bangladesh",
      postal: "",
      phone: "+8801727-381633, +8801929-653945",
      email: "info@trsgroupbd.com",
      href: "https://maps.app.goo.gl/75w2b42avvHQeDCo7",
    },
    {
      city: "Savar",
      branch: "DEPZ Oﬃce",
      address: "DEPZ Savar, Dhaka, Bangladesh",
      postal: "",
      phone: "+8801715-222888, +8801711-778777",
      email: "info@trsgroupbd.com",
      href: "https://maps.app.goo.gl/6dKXQpXE6FiZ7UrP8",
    },
    {
      city: "KHULNA",
      branch: "Mongla Oﬃce",
      address: "House-40, Road-15, khalishpur, Khulna, Bangladesh",
      postal: "",
      phone: "+8801716-718016",
      email: "info@trsgroupbd.com",
      href: "https://share.google/YEc8cmLCb4yvu8lKP",
    },
  ];

  return (
    <div className="bg-blue-800 min-h-screen -mt-6">
      {/* Hero Section */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-center text-3xl md:text-4xl font-bold text-white mb-6">
            Contact Us
          </h1>

          {/* Main Contact Card */}
          <div className="bg-white rounded-xl p-6 max-w-4xl mx-auto mb-8 shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-1">
                <Image
                  src="/Assets/trsgroup-sologan.png"
                  alt="trsgroup-sologan"
                  width={400}
                  height={200}
                  className="rounded-lg object-contain mx-auto"
                />
              </div>
              <div className="flex-1">
                <div className="space-y-4">
                  <Link
                    href="tel:+8801716856162"
                    className="flex items-center gap-3 bg-green-50 p-4 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <div className="bg-green-100 p-3 rounded-full">
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-green-700 font-bold text-lg">
                        +8801716856162
                      </p>
                      <p className="text-gray-600 text-sm">Tap to call</p>
                    </div>
                  </Link>

                  <Link
                    href="mailto:info@trsgroupbd.com?cc=rafiqul@trsgroupbd.com"
                    className="flex items-center gap-3 bg-blue-50 p-4 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <div className="bg-blue-100 p-3 rounded-full">
                      <Mail className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-blue-700 font-bold text-lg">
                        info@trsgroupbd.com
                      </p>
                      <p className="text-gray-600 text-sm">Tap to email</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Companies Grid */}
        <div className="max-w-7xl mx-auto px-4 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Our Companies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => (
              <div
                key={company.id}
                // href={`/our-companies/${company.slug}`}
                className="bg-white rounded-xl p-6 hover:shadow-xl transition-shadow border border-gray-200"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <Image
                      src={company.image}
                      alt={company.name}
                      width={120}
                      height={120}
                      className="rounded-lg object-contain mx-auto"
                    />
                  </div>
                  <div>
                    <h3 className="font-ethnocentric  font-bold text-lg mb-2">
                      {company.name}
                    </h3>
                    <p className="text-blue-900 text-md font-semibold mb-4">
                      {company.service}
                    </p>
                  </div>
                  <div className="w-full border-t border-gray-200 pt-4">
                    <div className="flex justify-center gap-6">
                      <div className="flex justify-center gap-6">
                        <Link
                          href="tel:+8801716856162"
                          className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
                        >
                          <Phone className="w-4 h-4 text-green-600" />
                          <span className="text-green-700 text-sm font-semibold">
                            +8801716856162
                          </span>
                        </Link>

                        <Link
                          href="mailto:info@trsgroupbd.com?cc=rafiqul@trsgroupbd.com"
                          className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
                        >
                          <Mail className="w-4 h-4 text-green-600" />
                          <span className="text-green-700 text-sm font-semibold">
                            info@trsgroupbd.com
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Branch Offices */}
      <section className="pb-12 bg-blue-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-white text-2xl md:text-3xl font-bold mb-2">
              Our TRS GROUP Bangladesh Offices
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 ">
            {branches.map((branch, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 border-2 hover:border-1 border-gray-200 hover:border-blue-600  hover:shadow-xl"
              >
                <div className="flex items-center gap-4 mb-2">
                  <div>
                    <h3 className="text-md mb-2 font-bold text-gray-900">
                      {branch.branch}
                    </h3>
                    <div className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-md text-sm font-medium">
                      PROMICO LOGISTIC BANGLADESH LTD., TRS GLOBAL SERVICES
                      LTD., TRS SYNDICATE, BADAL ENTERPRISE, R.R. FASHIONS
                    </div>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {branch.address}
                      </p>
                      <p className="text-gray-500 text-sm">{branch.postal}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <p className="text-gray-600 text-sm">{branch.phone}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <p className="text-gray-600 text-sm">{branch.email}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <a
                    href={`tel:${branch.phone.split(",")[0].trim()}`}
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call</span>
                  </a>

                  {branch.href ? (
                    <a
                      href={branch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200"
                    >
                      <MapPin className="w-4 h-4" />
                      <span>Directions</span>
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-gray-100 text-gray-400 rounded-xl font-semibold cursor-not-allowed"
                    >
                      <MapPin className="w-4 h-4" />
                      <span>Directions</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
