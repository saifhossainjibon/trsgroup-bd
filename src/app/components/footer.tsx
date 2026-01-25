// "use client";
// import React from "react";
// import { motion, Variants, easeInOut, easeOut } from "framer-motion";
// import {
//   Facebook,
//   Twitter,
//   Linkedin,
//   Instagram,
//   Mail,
//   Phone,
//   MapPin,
//   ArrowUp,
//   Send,
//   Youtube,
// } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// const Footer: React.FC = () => {
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const fadeUpVariants: Variants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: easeOut },
//     },
//     hover: { scale: 1.05, transition: { duration: 0.3, ease: easeInOut } },
//   };

//   const staggerContainer: Variants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.15,
//       },
//     },
//   };
//   const companies = [
//     { name: "TRS GLOBAL SERVICES LTD.", slug: "trs-global-services-ltd" },
//     { name: "PROMICO LOGISTIC BANGLADESH LTD.", slug: "promico-logistic-bangladesh-ltd" },
//     { name: "TRS SYNDICATE", slug: "trs-syndicate" },
//     { name: "BADAL ENTERPRISE", slug: "badal-enterprise" },
//     { name: "R.R. FASHIONS", slug: "r.r-fashions" },
//   ];

//   const links = [
//     { name: "About Us", href: "/about-us" },
//     { name: "Our Team", href: "/about-us" },
//     { name: "Blogs", href: "/blogs" },
//     { name: "Our Clients", href: "/about-us" },
//     { name: "Careers", href: "/careers" },
//     { name: "Contact Us", href: "/contact-us" },
//   ];

//   const services = [
//     { id: "worldwide-courier-service", name: "World-Wide Courier Service" },
//     { id: "Importar-Exporter-Supplier", name: "Importar, Exporter & Supplier" },
//     { id: "freight-forwarding", name: "Freight Forwarding" },
//     {
//       id: "Customs-Clearing-Forwarding",
//       name: "Govt Authorised Customs C&F Agent",
//     },
//     { id: "Indentor-&-Out-Sourcing", name: "Indentor & Out Sourcing" },
//     { id: "Transportion", name: "Transportion" },
//   ];

//   // Social media links data
//   const socialLinks = [
//     {
//       icon: Facebook,
//       color: "hover:bg-blue-600",
//       href: "https://www.facebook.com/trsgroup.bd/",
//       label: "Facebook",
//     },
//     {
//       icon: Twitter,
//       color: "hover:bg-blue-400",
//       href: "https://x.com/trsgroup_bd",
//       label: "Twitter",
//     },
//     {
//       icon: Linkedin,
//       color: "hover:bg-blue-700",
//       href: "https://www.linkedin.com/company/trs-group-bd/",
//       label: "LinkedIn",
//     },
//     {
//       icon: Instagram,
//       color: "hover:bg-pink-600",
//       href: "https://www.instagram.com/trs_group_bd/",
//       label: "Instagram",
//     },
//     {
//       icon: Youtube,
//       color: "hover:bg-red-600",
//       href: "https://www.youtube.com/@TRSGROUPBD",
//       label: "YouTube",
//     },
//   ];

//   return (
//     <motion.footer
//       className="bg-gray-900 text-white"
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true }}
//       variants={staggerContainer}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Top Section */}
//         <motion.div
//           className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-12 border-b border-gray-700"
//           variants={staggerContainer}
//         >
//           {/* Brand Section */}
//           <motion.div className="space-y-6" variants={fadeUpVariants}>
//             <div className="flex items-center gap-4">
//               <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-1">
// <Image
//   src="/Assets/trs-logo.png"
//   alt="TRS Group Logo"
//   width={40}
//   height={40}
//   className="object-contain"
// />
//               </div>
//               <div>
//                 <h2 className="text-2xl font-bold text-white">TRS GROUP</h2>
//                 <p className="text-white">Better Service for Best Value</p>
//               </div>
//             </div>

//             <p className="text-lg leading-relaxed max-w-md text-white">
//               TRS Group — A trusted name in logistics and trade services. We
//               value honesty, reliability, and speed with security. Serving local
//               and international partners with dedication and integrity for over
//               a decade.
//             </p>

//             {/* Social Links */}
//             <motion.div className="flex gap-3" variants={staggerContainer}>
//               {socialLinks.map((social, idx) => {
//                 const Icon = social.icon;
//                 return (
//                   <motion.a
//                     key={idx}
//                     href={social.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className={`w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center transition-colors duration-200 ${social.color}`}
//                     variants={fadeUpVariants}
//                     whileHover="hover"
//                     aria-label={social.label}
//                   >
//                     <Icon size={18} className="text-white" />
//                   </motion.a>
//                 );
//               })}
//             </motion.div>
//           </motion.div>

//           {/* Newsletter */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-xl font-semibold text-white">Stay Updated</h3>
//             <p className="text-white">
//               Get the latest news and updates from TRS Group.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-3 max-w-md">
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
//               />
//               <motion.button
//                 className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg flex items-center gap-2 justify-center"
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ duration: 0.3, ease: easeInOut }}
//               >
//                 <Send size={16} />
//                 Subscribe
//               </motion.button>
//             </div>
//           </motion.div>
//         </motion.div>

//         {/* Middle Section - Links */}
//         <motion.div
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12"
//           variants={staggerContainer}
//         >
//           {/* Our Companies */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-lg font-semibold text-white mb-4">
//               Our Companies
//             </h3>
//     <div className="space-y-3">
//       {companies.map((company, index) => (
//         <motion.div
//           key={index}
//           variants={fadeUpVariants}
//           whileHover="hover"
//         >
//           <Link
//             href={`/our-companies/${company.slug}`}
//             className="flex items-center gap-3 text-white hover:text-white transition-colors duration-200 group"
//           >
//             <span className="text-md group-hover:underline">
//               {company.name}
//             </span>
//           </Link>
//         </motion.div>
//       ))}
//     </div>
//           </motion.div>

//           {/* Services */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-lg font-semibold text-white mb-4">
//               Our Services
//             </h3>
//     <div className="space-y-2">
//       {services.map((service, index) => (
//         <motion.div
//           key={index}
//           variants={fadeUpVariants}
//           whileHover="hover"
//         >
//           <Link
//             href={`/our-services/${service.id}`}
//             scroll={true}
//             className="block text-md text-white hover:text-white transition-colors duration-200 hover:underline py-1"
//           >
//             {service.name}
//           </Link>
//         </motion.div>
//       ))}
//     </div>
//           </motion.div>

//           {/* Quick Links */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-lg font-semibold text-white mb-4">
//               Quick Links
//             </h3>
//                 <div className="space-y-2">
//       {links.map((link, index) => (
//         <motion.div
//           key={index}
//           variants={fadeUpVariants}
//           whileHover="hover"
//         >
//           <Link
//             href={link.href}
//             className="block text-md text-white hover:text-white transition-colors duration-200 hover:underline py-1"
//           >
//             {link.name}
//           </Link>
//         </motion.div>
//       ))}
//     </div>
//           </motion.div>

//           {/* Contact Info */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-lg font-semibold text-white mb-4">
//               Contact Info
//             </h3>

//             <div className="space-y-4">
//               <div className="flex items-center gap-3">
//                 <Phone size={16} className="text-white mt-1 flex-shrink-0" />
//                 <div className="space-y-1">
//                   <a
//                     href="tel:+8801711778333"
//                     className="text-md text-white hover:text-gray-300 transition-colors block"
//                   >
//                     +8801711-778333
//                   </a>
//                   <a
//                     href="tel:+8801716856162"
//                     className="text-md text-white hover:text-gray-300 transition-colors block"
//                   >
//                     +8801716-856162
//                   </a>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Mail size={16} className="text-white mt-1 flex-shrink-0" />
//                 <div className="space-y-1">
//                   <a
//                     href="mailto:info@trsgroup-bd.com"
//                     className="text-md text-white hover:text-gray-300 transition-colors block"
//                   >
//                     info@trsgroup-bd.com
//                   </a>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3">
//                 <MapPin size={16} className="text-white mt-1 flex-shrink-0" />
//                   House-05, Road-2/A, Block-E, Sector-17, Uttara, Dhaka-1230,
//                   Bangladesh
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>

//         {/* Bottom Bar */}
//         <motion.div
//           className="border-t border-gray-700 py-8 flex flex-col lg:flex-row items-center justify-between gap-4"
//           variants={fadeUpVariants}
//         >
//           {/* Copyright */}
//           <p className="text-md text-gray-400 text-center lg:text-left">
//             © 2025 <span className="font-semibold text-white">TRS GROUP</span> |
//             All rights reserved | Design & Developed By{" "}
//             <a
//               href="https://techmindscreativesolutions.com/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-white font-semibold hover:text-white transition-colors duration-200"
//             >
//               Techminds Creative Solutions
//             </a>
//           </p>

//           {/* Back to Top */}
//           <motion.button
//             onClick={scrollToTop}
//             className="text-gray-800 font-medium flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:text-gray-900 hover:bg-gray-300 transition-colors duration-200"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3, ease: easeInOut }}
//           >
//             Back to Top
//             <ArrowUp size={16} />
//           </motion.button>
//         </motion.div>
//       </div>
//     </motion.footer>
//   );
// };

// export default Footer;

// "use client";
// import React from "react";
// import { motion, Variants, easeInOut, easeOut } from "framer-motion";
// import { Mail, Phone, MapPin, ArrowUp, Send } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { useForm, ValidationError } from "@formspree/react";

// const Footer: React.FC = () => {
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const fadeUpVariants: Variants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: easeOut },
//     },
//     hover: { scale: 1.05, transition: { duration: 0.3, ease: easeInOut } },
//   };

//   const staggerContainer: Variants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.15,
//       },
//     },
//   };

//   const companies = [
//     { name: "TRS GLOBAL SERVICES LTD.", slug: "trs-global-services-ltd" },
//     {
//       name: "PROMICO LOGISTIC BANGLADESH LTD.",
//       slug: "promico-logistic-bangladesh-ltd",
//     },
//     { name: "TRS SYNDICATE", slug: "trs-syndicate" },
//     { name: "BADAL ENTERPRISE", slug: "badal-enterprise" },
//     { name: "R.R. FASHIONS", slug: "r.r-fashions" },
//   ];

//   const links = [
//     { name: "About Us", href: "/about-us" },
//     { name: "Our Team", href: "/about-us" },
//     { name: "Blogs", href: "/blogs" },
//     { name: "Our Clients", href: "/about-us" },
//     { name: "Careers", href: "/careers" },
//     { name: "Contact Us", href: "/contact-us" },
//   ];

//   const services = [
//     { id: "worldwide-courier-service", name: "World-Wide Courier Service" },
//     { id: "Importar-Exporter-Supplier", name: "Importar, Exporter & Supplier" },
//     { id: "freight-forwarding", name: "Freight Forwarding" },
//     {
//       id: "Customs-Clearing-Forwarding",
//       name: "Govt Authorised Customs C&F Agent",
//     },
//     { id: "Indentor-&-Out-Sourcing", name: "Indentor & Out Sourcing" },
//     { id: "Transportion", name: "Transportion" },
//   ];

//   const socialLinks = [
//     {
//       icon: "/Assets/facebook.png",
//       color: "hover:bg-blue-600",
//       href: "https://www.facebook.com/trsgroup.bd/",
//       label: "Facebook",
//     },
//     {
//       icon: "/Assets/twitter.png",
//       color: "hover:bg-blue-400",
//       href: "https://x.com/trsgroup_bd",
//       label: "Twitter",
//     },
//     {
//       icon: "/Assets/linkedin.png",
//       color: "hover:bg-blue-700",
//       href: "https://www.linkedin.com/company/trs-group-bd/",
//       label: "LinkedIn",
//     },
//     {
//       icon: "/Assets/instagram.png",
//       color: "hover:bg-pink-600",
//       href: "https://www.instagram.com/trs_group_bd/",
//       label: "Instagram",
//     },
//     {
//       icon: "/Assets/youtube.png",
//       color: "hover:bg-red-600",
//       href: "https://www.youtube.com/@TRSGROUPBD",
//       label: "YouTube",
//     },
//   ];

//   // --- Formspree setup ---
//   const [state, handleSubmit] = useForm("xrbrzrda"); // your Formspree form ID

//   return (
//     <motion.footer
//       className="bg-gray-900 text-white"
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true }}
//       variants={staggerContainer}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Top Section */}
//         <motion.div
//           className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-12 border-b border-gray-700"
//           variants={staggerContainer}
//         >
//           {/* Brand Section */}
//           <motion.div className="space-y-6" variants={fadeUpVariants}>
//             <div className="flex items-center gap-4">
//               <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-1">
//                 <Image
//                   src="/Assets/trs-logo.png"
//                   alt="TRS Group Logo"
//                   width={40}
//                   height={40}
//                   className="object-contain"
//                 />
//               </div>
//               <div>
//                 <h2 className="text-2xl font-bold text-white">TRS GROUP</h2>
//                 <p className="text-white">Better Service for Best Value</p>
//               </div>
//             </div>

//             <p className="text-lg leading-relaxed max-w-md text-white">
//               TRS Group — A trusted name in logistics and trade services. We
//               value honesty, reliability, and speed with security. Serving local
//               and international partners with dedication and integrity for over
//               a decade.
//             </p>

//             {/* Social Links */}
//             <motion.div className="flex gap-3" variants={staggerContainer}>
//               {socialLinks.map((social, idx) => {
//                 const Icon = social.icon;
//                 return (
//                   <motion.a
//                     key={idx}
//                     href={social.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className={`w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center transition-colors duration-200 ${social.color}`}
//                     variants={fadeUpVariants}
//                     whileHover="hover"
//                     aria-label={social.label}
//                   >
//                     <Image
//                       src={Icon}
//                       alt="TRS Group Logo"
//                       width={40}
//                       height={40}
//                       className="object-contain"
//                     />

//                   </motion.a>
//                 );
//               })}
//             </motion.div>
//           </motion.div>

//           {/* Newsletter */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-xl font-semibold text-white">Stay Updated</h3>
//             <p className="text-white">
//               Get the latest news and updates from TRS Group.
//             </p>

//             {state.succeeded ? (
//               <p className="text-green-500 font-medium">Thanks for joining!</p>
//             ) : (
//               <form
//                 onSubmit={handleSubmit}
//                 className="flex flex-col sm:flex-row gap-3 max-w-md"
//               >
//                 <input
//                   id="email"
//                   type="email"
//                   name="email"
//                   placeholder="Enter your email"
//                   className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
//                   required
//                 />
//                 <ValidationError
//                   prefix="Email"
//                   field="email"
//                   errors={state.errors}
//                 />
//                 <motion.button
//                   type="submit"
//                   disabled={state.submitting}
//                   className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg flex items-center gap-2 justify-center"
//                   whileHover={{ scale: 1.05 }}
//                   transition={{ duration: 0.3, ease: easeInOut }}
//                 >
//                   <Send size={16} />
//                   Subscribe
//                 </motion.button>
//               </form>
//             )}
//           </motion.div>
//         </motion.div>

//         {/* Middle Section - Links */}
//         <motion.div
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12"
//           variants={staggerContainer}
//         >
//           {/* Our Companies */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-lg font-semibold text-white mb-4">
//               Our Companies
//             </h3>
//             <div className="space-y-3">
//               {companies.map((company, index) => (
//                 <motion.div
//                   key={index}
//                   variants={fadeUpVariants}
//                   whileHover="hover"
//                 >
//                   <Link
//                     href={`/our-companies/${company.slug}`}
//                     className="flex items-center gap-3 text-white hover:text-white transition-colors duration-200 group"
//                   >
//                     <span className="text-md group-hover:underline">
//                       {company.name}
//                     </span>
//                   </Link>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Services */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-lg font-semibold text-white mb-4">
//               Our Services
//             </h3>
//             <div className="space-y-2">
//               {services.map((service, index) => (
//                 <motion.div
//                   key={index}
//                   variants={fadeUpVariants}
//                   whileHover="hover"
//                 >
//                   <Link
//                     href={`/our-services/${service.id}`}
//                     scroll={true}
//                     className="block text-md text-white hover:text-white transition-colors duration-200 hover:underline py-1"
//                   >
//                     {service.name}
//                   </Link>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Quick Links */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-lg font-semibold text-white mb-4">
//               Quick Links
//             </h3>
//             <div className="space-y-2">
//               {links.map((link, index) => (
//                 <motion.div
//                   key={index}
//                   variants={fadeUpVariants}
//                   whileHover="hover"
//                 >
//                   <Link
//                     href={link.href}
//                     className="block text-md text-white hover:text-white transition-colors duration-200 hover:underline py-1"
//                   >
//                     {link.name}
//                   </Link>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Contact Info */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-lg font-semibold text-white mb-4">
//               Contact Info
//             </h3>
//             <div className="space-y-4">
//               <div className="flex items-center gap-3">
//                 <Phone size={16} className="text-white mt-1 flex-shrink-0" />
//                 <div className="space-y-1">
//                   <a
//                     href="tel:+8801711778333"
//                     className="text-md text-white hover:text-gray-300 transition-colors block"
//                   >
//                     +8801711-778333
//                   </a>
//                   <a
//                     href="tel:+8801716856162"
//                     className="text-md text-white hover:text-gray-300 transition-colors block"
//                   >
//                     +8801716-856162
//                   </a>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Mail size={16} className="text-white mt-1 flex-shrink-0" />
//                 <div className="space-y-1">
//                   <a
//                     href="mailto:info@trsgroup-bd.com"
//                     className="text-md text-white hover:text-gray-300 transition-colors block"
//                   >
//                     info@trsgroup-bd.com
//                   </a>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3">
//                 <MapPin size={16} className="text-white mt-1 flex-shrink-0" />
//                 House-05, Road-2/A, Block-E, Sector-17, Uttara, Dhaka-1230,
//                 Bangladesh
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>

//         {/* Bottom Bar */}
//         <motion.div
//           className="border-t border-gray-700 py-8 flex flex-col lg:flex-row items-center justify-between gap-4"
//           variants={fadeUpVariants}
//         >
//           {/* Copyright */}
//           <p className="text-md text-gray-400 text-center lg:text-left">
//             © 2025 <span className="font-semibold text-white">TRS GROUP</span> |
//             All rights reserved | Design & Developed By{" "}
//             <a
//               href="https://techmindscreativesolutions.com/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-white font-semibold hover:text-white transition-colors duration-200"
//             >
//               Techminds Creative Solutions
//             </a>
//           </p>

//           {/* Back to Top */}
//           <motion.button
//             onClick={scrollToTop}
//             className="text-gray-800 font-medium flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:text-gray-900 hover:bg-gray-300 transition-colors duration-200"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3, ease: easeInOut }}
//           >
//             Back to Top
//             <ArrowUp size={16} />
//           </motion.button>
//         </motion.div>
//       </div>
//     </motion.footer>
//   );
// };

// export default Footer;

// "use client";
// import React from "react";
// import { motion, Variants, easeInOut, easeOut } from "framer-motion";
// import { Mail, Phone, MapPin, ArrowUp, Send, Building, Briefcase, Contact } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import { useForm, ValidationError } from "@formspree/react";

// const Footer: React.FC = () => {
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const fadeUpVariants: Variants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: easeOut },
//     },
//     hover: { scale: 1.05, transition: { duration: 0.3, ease: easeInOut } },
//   };

//   const staggerContainer: Variants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.15,
//       },
//     },
//   };

//   const companies = [
//     { name: "TRS GLOBAL SERVICES LTD.", slug: "trs-global-services-ltd" },
//     {
//       name: "PROMICO LOGISTIC BANGLADESH LTD.",
//       slug: "promico-logistic-bangladesh-ltd",
//     },
//     { name: "TRS SYNDICATE", slug: "trs-syndicate" },
//     { name: "BADAL ENTERPRISE", slug: "badal-enterprise" },
//     { name: "R.R. FASHIONS", slug: "r.r-fashions" },
//   ];

//   const links = [
//     { name: "About Us", href: "/about-us" },
//     { name: "Our Team", href: "/about-us" },
//     { name: "Blogs", href: "/blogs" },
//     { name: "Our Clients", href: "/about-us" },
//     { name: "Careers", href: "/careers" },
//     { name: "Contact Us", href: "/contact-us" },
//   ];

//   const services = [
//     { id: "worldwide-courier-service", name: "World-Wide Courier Service" },
//     { id: "Importar-Exporter-Supplier", name: "Importar, Exporter & Supplier" },
//     { id: "freight-forwarding", name: "Freight Forwarding" },
//     {
//       id: "Customs-Clearing-Forwarding",
//       name: "Govt Authorised Customs C&F Agent",
//     },
//     { id: "Indentor-&-Out-Sourcing", name: "Indentor & Out Sourcing" },
//     { id: "Transportion", name: "Transportion" },
//   ];

//   const socialLinks = [
//     {
//       icon: "/Assets/facebook.png",
//       color: "hover:bg-blue-600",
//       href: "https://www.facebook.com/trsgroup.bd/",
//       label: "Facebook",
//     },
//     {
//       icon: "/Assets/twitter.png",
//       color: "hover:bg-blue-400",
//       href: "https://x.com/trsgroup_bd",
//       label: "Twitter",
//     },
//     {
//       icon: "/Assets/linkedin.png",
//       color: "hover:bg-blue-700",
//       href: "https://www.linkedin.com/company/trs-group-bd/",
//       label: "LinkedIn",
//     },
//     {
//       icon: "/Assets/instagram.png",
//       color: "hover:bg-pink-600",
//       href: "https://www.instagram.com/trs_group_bd/",
//       label: "Instagram",
//     },
//     {
//       icon: "/Assets/youtube.png",
//       color: "hover:bg-red-600",
//       href: "https://www.youtube.com/@TRSGROUPBD",
//       label: "YouTube",
//     },
//   ];

//   // --- Formspree setup ---
//   const [state, handleSubmit] = useForm("xrbrzrda"); // your Formspree form ID

//   return (
//     <motion.footer
//       className="bg-white/80 backdrop-blur-lg border-t border-white/20 text-gray-800"
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true }}
//       variants={staggerContainer}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Top Section */}
//         <motion.div
//           className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-12 border-b border-gray-200/50"
//           variants={staggerContainer}
//         >
//           {/* Brand Section */}
//           <motion.div className="space-y-6" variants={fadeUpVariants}>
//             <div className="flex items-center gap-4">
//               <div className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center p-1 border border-white/30">
//                 <Image
//                   src="/Assets/trs-logo.png"
//                   alt="TRS Group Logo"
//                   width={40}
//                   height={40}
//                   className="object-contain"
//                 />
//               </div>
//               <div>
//                 <h2 className="text-2xl font-bold text-gray-900">TRS GROUP</h2>
//                 <p className="text-gray-600 text-sm">Better Service for Best Value</p>
//               </div>
//             </div>

//             <p className="text-base leading-relaxed max-w-md text-gray-700">
//               TRS Group — A trusted name in logistics and trade services. We
//               value honesty, reliability, and speed with security. Serving local
//               and international partners with dedication and integrity for over
//               a decade.
//             </p>

//             {/* Social Links */}
//             <motion.div className="flex gap-3" variants={staggerContainer}>
//               {socialLinks.map((social, idx) => {
//                 const Icon = social.icon;
//                 return (
//                   <motion.a
//                     key={idx}
//                     href={social.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className={`w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center transition-all duration-200 border border-white/30 ${social.color} hover:scale-110 hover:shadow-lg`}
//                     variants={fadeUpVariants}
//                     whileHover="hover"
//                     aria-label={social.label}
//                   >
//                     <Image
//                       src={Icon}
//                       alt="TRS Group Logo"
//                       width={40}
//                       height={40}
//                       className="object-contain"
//                     />

//                   </motion.a>
//                 );
//               })}
//             </motion.div>
//           </motion.div>

//           {/* Newsletter */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <h3 className="text-xl font-semibold text-gray-900">Stay Updated</h3>
//             <p className="text-gray-700 text-sm">
//               Get the latest news and updates from TRS Group.
//             </p>

//             {state.succeeded ? (
//               <p className="text-green-600 font-medium text-sm">Thanks for joining!</p>
//             ) : (
//               <form
//                 onSubmit={handleSubmit}
//                 className="flex flex-col sm:flex-row gap-3 max-w-md"
//               >
//                 <input
//                   id="email"
//                   type="email"
//                   name="email"
//                   placeholder="Enter your email"
//                   className="flex-1 px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-300/50 rounded-lg text-gray-900 placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 text-sm"
//                   required
//                 />
//                 <ValidationError
//                   prefix="Email"
//                   field="email"
//                   errors={state.errors}
//                 />
//                 <motion.button
//                   type="submit"
//                   disabled={state.submitting}
//                   className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg flex items-center gap-2 justify-center hover:bg-blue-700 transition-colors duration-200 text-sm backdrop-blur-sm"
//                   whileHover={{ scale: 1.05 }}
//                   transition={{ duration: 0.3, ease: easeInOut }}
//                 >
//                   <Send size={14} />
//                   Subscribe
//                 </motion.button>
//               </form>
//             )}
//           </motion.div>
//         </motion.div>

//         {/* Middle Section - Links */}
//         <motion.div
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12"
//           variants={staggerContainer}
//         >
//           {/* Our Companies */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
//                 <Building size={16} className="text-blue-600" />
//               </div>
//               <h3 className="text-lg font-semibold text-gray-900">
//                 Our Companies
//               </h3>
//             </div>
//             <div className="space-y-2">
//               {companies.map((company, index) => (
//                 <motion.div
//                   key={index}
//                   variants={fadeUpVariants}
//                   whileHover="hover"
//                 >
//                   <Link
//                     href={`/our-companies/${company.slug}`}
//                     className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors duration-200 group text-sm"
//                   >
//                     <div className="w-1.5 h-1.5 bg-gray-400 rounded-full group-hover:bg-blue-600 transition-colors duration-200"></div>
//                     <span className="group-hover:underline">
//                       {company.name}
//                     </span>
//                   </Link>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Services */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
//                 <Briefcase size={16} className="text-green-600" />
//               </div>
//               <h3 className="text-lg font-semibold text-gray-900">
//                 Our Services
//               </h3>
//             </div>
//             <div className="space-y-2">
//               {services.map((service, index) => (
//                 <motion.div
//                   key={index}
//                   variants={fadeUpVariants}
//                   whileHover="hover"
//                 >
//                   <Link
//                     href={`/our-services/${service.id}`}
//                     scroll={true}
//                     className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors duration-200 hover:underline py-1 text-sm"
//                   >
//                     <div className="w-1.5 h-1.5 bg-gray-400 rounded-full group-hover:bg-green-600 transition-colors duration-200"></div>
//                     {service.name}
//                   </Link>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Quick Links */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
//                 {/* <Link size={16} className="text-purple-600" /> */}
//               </div>
//               <h3 className="text-lg font-semibold text-gray-900">
//                 Quick Links
//               </h3>
//             </div>
//             <div className="space-y-2">
//               {links.map((link, index) => (
//                 <motion.div
//                   key={index}
//                   variants={fadeUpVariants}
//                   whileHover="hover"
//                 >
//                   <Link
//                     href={link.href}
//                     className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors duration-200 hover:underline py-1 text-sm"
//                   >
//                     <div className="w-1.5 h-1.5 bg-gray-400 rounded-full group-hover:bg-purple-600 transition-colors duration-200"></div>
//                     {link.name}
//                   </Link>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Contact Info */}
//           <motion.div className="space-y-4" variants={fadeUpVariants}>
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
//                 <Contact size={16} className="text-orange-600" />
//               </div>
//               <h3 className="text-lg font-semibold text-gray-900">
//                 Contact Info
//               </h3>
//             </div>
//             <div className="space-y-3">
//               <div className="flex items-center gap-3">
//                 <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
//                   <Phone size={12} className="text-blue-600" />
//                 </div>
//                 <div className="space-y-1">
//                   <a
//                     href="tel:+8801711778333"
//                     className="text-sm text-gray-700 hover:text-gray-900 transition-colors block"
//                   >
//                     +8801711-778333
//                   </a>
//                   <a
//                     href="tel:+8801716856162"
//                     className="text-sm text-gray-700 hover:text-gray-900 transition-colors block"
//                   >
//                     +8801716-856162
//                   </a>
//                 </div>
//               </div>

//               <div className="flex items-center gap-3">
//                 <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center flex-shrink-0">
//                   <Mail size={12} className="text-green-600" />
//                 </div>
//                 <div className="space-y-1">
//                   <a
//                     href="mailto:info@trsgroup-bd.com"
//                     className="text-sm text-gray-700 hover:text-gray-900 transition-colors block"
//                   >
//                     info@trsgroup-bd.com
//                   </a>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3">
//                 <div className="w-6 h-6 bg-red-100 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
//                   <MapPin size={12} className="text-red-600" />
//                 </div>
//                 <span className="text-sm text-gray-700 leading-relaxed">
//                   House-05, Road-2/A, Block-E, Sector-17, Uttara, Dhaka-1230,
//                   Bangladesh
//                 </span>
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>

//         {/* Bottom Bar */}
//         <motion.div
//           className="border-t border-gray-200/50 py-6 flex flex-col lg:flex-row items-center justify-between gap-4"
//           variants={fadeUpVariants}
//         >
//           {/* Copyright */}
//           <p className="text-sm text-gray-600 text-center lg:text-left">
//             © 2025 <span className="font-semibold text-gray-900">TRS GROUP</span> |
//             All rights reserved | Design & Developed By{" "}
//             <a
//               href="https://techmindscreativesolutions.com/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-gray-900 font-semibold hover:text-blue-600 transition-colors duration-200"
//             >
//               Techminds Creative Solutions
//             </a>
//           </p>

//           {/* Back to Top */}
//           <motion.button
//             onClick={scrollToTop}
//             className="text-gray-700 font-medium flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-lg hover:text-gray-900 hover:bg-white transition-colors duration-200 border border-white/30 text-sm"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3, ease: easeInOut }}
//           >
//             Back to Top
//             <ArrowUp size={14} />
//           </motion.button>
//         </motion.div>
//       </div>
//     </motion.footer>
//   );
// };

// export default Footer;

"use client";
import React from "react";
import { motion, Variants, easeInOut, easeOut } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import Image from "next/image";
// import Link from "next/link";
// import { useForm, ValidationError } from "@formspree/react";

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOut },
    },
    hover: { scale: 1.05, transition: { duration: 0.3, ease: easeInOut } },
  };

  const staggerContainer: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // const companies = [
  //   { name: "TRS GLOBAL SERVICES LTD.", slug: "trs-global-services-ltd" },
  //   {
  //     name: "PROMICO LOGISTIC BANGLADESH LTD.",
  //     slug: "promico-logistic-bangladesh-ltd",
  //   },
  //   { name: "TRS SYNDICATE", slug: "trs-syndicate" },
  //   { name: "BADAL ENTERPRISE", slug: "badal-enterprise" },
  //   { name: "R.R. FASHIONS", slug: "r.r-fashions" },
  // ];

  // const links = [
  //   { name: "About Us", href: "/about-us" },
  //   { name: "Our Team", href: "/about-us" },
  //   { name: "Blogs", href: "/blogs" },
  //   { name: "Our Clients", href: "/about-us" },
  //   { name: "Careers", href: "/careers" },
  //   { name: "Contact Us", href: "/contact-us" },
  // ];

  // const services = [
  //   { id: "freight-forwarding", name: "World-Wide Freight Forwarding" },
  //   {
  //     id: "worldwide-courier-service",
  //     name: "World-Wide Courier Service (Domestic & International)",
  //   },
  //   {
  //     id: "Customs-Clearing-Forwarding",
  //     name: "Govt Authorised Customs Clearing & Forwarding Agent",
  //   },
  //   { id: "Indentor-&-Out-Sourcing", name: "Indentor & Out Sourcing" },
  //   {
  //     id: "Importar-Exporter-Supplier",
  //     name: "Importar, Exporter, Supplier & Our Brand TRS GROUP Readymade Garments and Others",
  //   },
  //   { id: "Transportion", name: "All Bangladesh Transportion" },
  // ];

  const socialLinks = [
    {
      icon: "/Assets/facebook.png",
      color: "hover:bg-blue-600",
      href: "https://www.facebook.com/trsgroup.bd/",
      label: "Facebook",
    },
    {
      icon: "/Assets/twitter.png",
      color: "hover:bg-blue-400",
      href: "https://x.com/trsgroup_bd",
      label: "Twitter",
    },
    {
      icon: "/Assets/linkedin.png",
      color: "hover:bg-blue-700",
      href: "https://www.linkedin.com/company/trs-group-bd/",
      label: "LinkedIn",
    },
    {
      icon: "/Assets/instagram.png",
      color: "hover:bg-pink-600",
      href: "https://www.instagram.com/trs_group_bd/",
      label: "Instagram",
    },
    {
      icon: "/Assets/youtube.png",
      color: "hover:bg-red-600",
      href: "https://www.youtube.com/@TRSGROUPBD",
      label: "YouTube",
    },
  ];

  // --- Formspree setup ---
  // const [state, handleSubmit] = useForm("xrbrzrda");

  return (
    <motion.footer
      className="bg-white/80 backdrop-blur-lg border-t border-white/20 text-gray-800"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={staggerContainer}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        {/* <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-12 border-b border-gray-200/50"
          variants={staggerContainer}
        >
          <motion.div className="space-y-4" variants={fadeUpVariants}>
            <h3 className="text-xl font-semibold text-gray-900">
              Stay Updated
            </h3>
            <p className="text-gray-700">
              Get the latest news and updates from TRS Group.
            </p>

            {state.succeeded ? (
              <p className="text-green-600 font-medium">Thanks for joining!</p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md"
              >
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-300/50 rounded-lg text-gray-900 placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20"
                  required
                />
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                />
                <motion.button
                  type="submit"
                  disabled={state.submitting}
                  className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg flex items-center gap-2 justify-center hover:bg-blue-700 transition-colors duration-200 backdrop-blur-sm"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3, ease: easeInOut }}
                >
                  <Send size={16} />
                  Subscribe
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div> */}

        {/* Middle Section - Links */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-12"
          variants={staggerContainer}
        >
          {/* Brand Section */}
          <motion.div className="space-y-6" variants={fadeUpVariants}>
            <div className="flex  gap-4">
              <div className="w-500 h-20 bg-white/80 backdrop-blur-sm rounded-lg  p-1 border border-white/30">
                <Image
                  src="/Assets/trsgroup-sologan.png"
                  alt="TRS Group Logo"
                  width={400}
                  height={400}
                  className="object-contain"
                />
              </div>
            </div>

            <p className="text-lg leading-relaxed max-w-md text-gray-700">
              TRS Group — A trusted name in logistics and trade services. We
              value honesty, reliability, and speed with security. Serving local
              and international partners with dedication and integrity for over
              a decade.
            </p>
          </motion.div>
          <motion.div className="" variants={fadeUpVariants}>
            <h3 className="text-xl font-semibold text-gray-900 text-center pb-5">
              GET US SOCIAL MEDIA
            </h3>
            {/* Social Links */}
            <motion.div
              className="flex gap-3 justify-center"
              variants={staggerContainer}
            >
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center transition-all duration-200 border border-white/30 ${social.color} hover:scale-110 hover:shadow-lg`}
                    variants={fadeUpVariants}
                    whileHover="hover"
                    aria-label={social.label}
                  >
                    <Image
                      src={Icon}
                      alt="TRS Group Logo"
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Contact Info */}
          <motion.div className="space-y-4" variants={fadeUpVariants}>
            <div className="flex items-center gap-3 mb-4">
              {/* <div className="w-15 h-10  rounded-lg flex items-center justify-center">
                <Image
                  src="/Assets/trs-logo.png"
                  alt="TRS GROUP"
                  width={20}
                  height={20}
                  className="object-contain w-full"
                />
              </div> */}
              <h3 className="text-xl font-semibold text-gray-900">
                CONTACT INFO
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-3xl flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-white" />
                </div>
                <div className="space-y-1">
                  <a
                    href="tel:+8801711778333"
                    className="text-xl text-gray-700 hover:text-gray-900 transition-colors block"
                  >
                    +8801711-778333
                  </a>
                  <a
                    href="tel:+8801716856162"
                    className="text-xl text-gray-700 hover:text-gray-900 transition-colors block"
                  >
                    +8801716-856162
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-3xl flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-white" />
                </div>
                <div className="space-y-1">
                  <a
                    href="mailto:info@trsgroup-bd.com"
                    className="text-xl text-gray-700 hover:text-gray-900 transition-colors block"
                  >
                    info@trsgroup-bd.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-3xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={20} className="text-white" />
                </div>

                <span className="text-xl text-gray-700 leading-relaxed">
                  <p className="font-semibold">Corporate Office Adress:</p>
                  House-05, Road-2/A, Block-E, Sector-17, Uttara, Dhaka-1230,
                  Bangladesh
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-gray-200/50 py-8 flex flex-col lg:flex-row items-center justify-between gap-4"
          variants={fadeUpVariants}
        >
          {/* Copyright */}
          <p className="text-gray-600 text-center lg:text-left">
            © 2025{" "}
            <span className="font-semibold text-gray-900">TRS GROUP</span> | All
            rights reserved | Design & Developed By{" "}
            <a
              href="https://techmindscreativesolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 font-semibold hover:text-blue-600 transition-colors duration-200"
            >
              Techminds Creative Solutions
            </a>
          </p>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            className="text-gray-700 font-medium flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-lg hover:text-gray-900 hover:bg-white transition-colors duration-200 border border-white/30"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3, ease: easeInOut }}
          >
            Back to Top
            <ArrowUp size={16} />
          </motion.button>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
