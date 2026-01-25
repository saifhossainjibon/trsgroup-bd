// "use client";
// import React, { useState, useEffect } from "react";
// import {
//   Menu,
//   X,
//   ChevronRight,
//   Twitter,
//   Facebook,
//   Instagram,
//   Youtube,
//   Home,
// } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import TrustedBrands from "./clientloop";

// const Header: React.FC = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [scrollY, setScrollY] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => setScrollY(window.scrollY);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const fadeOut = Math.min(scrollY / 50, 1);
//   const slideUp = Math.min(scrollY / 3, 0);
//   const scrolled = scrollY > 50;

//   const companies = [
//     {
//       id: "trs-global",
//       name: "TRS GLOBAL SERVICES LTD.",
//       service: "International Courier & Logistics",
//       image: "/Assets/trs-global-logo1.png",
//       slug: "trs-global-services-ltd",
//     },
//     {
//       id: "promico-logistic",
//       name: "PROMICO LOGISTIC BANGLADESH LTD.",
//       service: "Freight Forwarding",
//       image: "/Assets/trs-global-logo1.png",
//       slug: "promico-logistic-bangladesh-ltd",
//     },
//     {
//       id: "trs-syndicate",
//       name: "TRS SYNDICATE",
//       service: "C&F & Customs Services",
//       image: "/Assets/trs-global-logo1.png",
//       slug: "trs-syndicate",
//     },
//     {
//       id: "badal-enterprise",
//       name: "BADAL ENTERPRISE",
//       service: "C&F & Customs Services",
//       image: "/Assets/trs-global-logo1.png",
//       slug: "badal-enterprise",
//     },
//     {
//       id: "rr-fashion",
//       name: "R.R. FASHIONS",
//       service: "Fashion Design & Manufacturing",
//       image: "/Assets/trs-global-logo1.png",
//       slug: "r.r-fashions",
//     },
//   ];

//   const services = [
//     { id: "international-courier", name: "International Courier" },
//     { id: "freight-forwarding", name: "Freight Forwarding" },
//     { id: "customs-clearance", name: "Customs Clearance" },
//     { id: "warehousing", name: "Warehousing & Distribution" },
//     { id: "supply-chain", name: "Supply Chain Management" },
//     { id: "fashion-design", name: "Fashion Design & Manufacturing" },
//   ];

//   const navigationItems = [
//     { name: "About Us", href: "/about-us" },
//     { name: "Contact", href: "/contact-us" },
//     { name: "Blog", href: "/blogs" },
//     { name: "Careers", href: "/careers" },
//   ];

//   return (
//     <header className="fixed w-full z-50 transition-all duration-500 ease-in-out">
//       <div className="fixed top-1/2 right-0 transform -translate-y-1/2 flex flex-col gap-4 p-3 bg-blue-800 rounded-l-lg z-50">
//         {[Twitter, Facebook, Instagram, Youtube].map((Icon, i) => (
//           <Link key={i} href="#" className="hover:opacity-80 transition">
//             <div className="bg-white rounded-full p-2 flex items-center justify-center">
//               <Icon className="w-4 h-4 text-blue-700" />
//             </div>
//           </Link>
//         ))}
//       </div>

//       {/* SECOND + THIRD PARTS */}
//       <div
//         className="transition-transform duration-500 ease-in-out "
//         style={{ transform: `translateY(-${slideUp}px)` }}
//       >
//         <TrustedBrands />

//         {/* THIRD PART (Navigation) */}
//         <div className="max-w-[95%] mx-auto">
//           <div
//             className={`flex justify-between items-center px-6 py-4 rounded-b-xl shadow-lg bg-white transition-all duration-300 ${
//               scrollY > 80 ? "shadow-2xl" : ""
//             }`}
//             style={{
//               boxShadow:
//                 scrollY > 100
//                   ? "0 25px 50px -12px rgba(0,0,0,0.15)"
//                   : "0 10px 15px -3px rgba(0,0,0,0.05)",
//             }}
//           >
//             {/* Logo */}
//             <div
//               className="flex items-center gap-2 cursor-pointer"
//               onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//             >
//               <div className="w-14 h-14 rounded-lg flex items-center justify-center">
//                 <Image
//                   src="/Assets/trs-logo.png"
//                   alt="TRS Group Logo"
//                   width={150}
//                   height={150}
//                   className="w-full h-full object-contain rounded-lg"
//                 />
//               </div>
//               <div>
//                 <h1 className="font-ethnocentric text-2xl font-bold text-gray-800 leading-tight">
//                   TRS GROUP
//                 </h1>
//                 <p className="text-sm text-gray-800 leading-tight">
//                   Better Service for Best Value
//                 </p>
//               </div>
//             </div>

//             {/* Navigation */}
//             <nav className="hidden md:flex items-center gap-8">
//               <Link
//                 href="/"
//                 className="flex items-center gap-1 text-gray-800 font-medium text-[17px] hover:text-blue-600 transition"
//               >
//                 <Home size={16} />
//                 Home
//               </Link>
//               {/* Companies Dropdown */}
//               <div className="relative group">
//                 <button className="flex items-center gap-1 text-gray-800 font-medium text-[17px] hover:text-blue-600 transition">
//                   Our Companies
//                   <ChevronRight
//                     size={16}
//                     className="transform rotate-90 group-hover:rotate-180 transition-transform"
//                   />
//                 </button>
//                 <div className="left-1/2 -translate-x-1/2 absolute top-full mt-8 w-[53rem] bg-white rounded-2xl p-6 shadow-2xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 grid grid-cols-2 gap-6">
// {companies.map((company) => (
//   <Link
//     key={company.id}
//     href={`/our-companies/${company.slug}`} // 👈 dynamic or static path
//     className="flex gap-2 bg-white rounded-xl p-4 hover:bg-gray-100 transition cursor-pointer"
//   >
//     <Image
//       src={company.image}
//       alt={company.name}
//       width={100}
//       height={100}
//       className="rounded-lg object-contain"
//     />
//     <div>
//       <h3 className="font-ethnocentric font text-lg">
//         {company.name}
//       </h3>
//       <p className="text-sm text-gray-700">
//         {company.service}
//       </p>
//     </div>
//   </Link>
// ))}
//                 </div>

//               </div>

//               {/* Services Dropdown */}
//               <div className="relative group">
//                 <button className="flex items-center gap-1 text-gray-800 font-medium text-[17px] hover:text-blue-600 transition">
//                   Our Services
//                   <ChevronRight
//                     size={16}
//                     className="transform rotate-90 group-hover:rotate-180 transition-transform"
//                   />
//                 </button>
//                 <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-2xl border border-gray-200 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50">
//                   <div className="py-2">
//                     {services.map((service) => (
//                       <button
//                         key={service.id}
//                         className="w-full text-left px-4 py-3 text-sm text-gray-800 hover:text-blue-600 hover:bg-gray-100 transition"
//                       >
//                         {service.name}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {navigationItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   href={item.href}
//                   className="px-4 py-2 rounded-xl text-gray-700 font-medium text-[15px] hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//             </nav>

//             {/* Mobile Button */}
//             <button
//               className="block md:hidden p-2 rounded-md text-gray-800 hover:bg-gray-100 transition"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//             >
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>

//           {/* Mobile Dropdown */}
//           {isMenuOpen && (
//             <div className="bg-white border-t border-gray-200 rounded-b-xl mt-2 shadow-2xl md:hidden max-h-[80vh] overflow-y-auto">
//               <nav className="flex flex-col gap-2 py-3">
//                 <div className="px-4 text-xs text-gray-500 font-semibold uppercase tracking-wide">
//                   Our Companies
//                 </div>
//                 {companies.map((company) => (
//                   <button
//                     key={company.id}
//                     className="w-full text-left px-8 py-2 text-sm text-gray-800 hover:text-blue-600 hover:bg-gray-100 transition"
//                   >
//                     {company.name}
//                   </button>
//                 ))}

//                 <div className="px-4 pt-2 text-xs text-gray-500 font-semibold uppercase tracking-wide">
//                   Our Services
//                 </div>
//                 {services.map((service) => (
//                   <button
//                     key={service.id}
//                     className="w-full text-left px-8 py-2 text-sm text-gray-800 hover:text-blue-600 hover:bg-gray-100 transition"
//                   >
//                     {service.name}
//                   </button>
//                 ))}

//                 {navigationItems.map((item) => (
//                   <Link
//                     key={item.name}
//                     href={item.href}
//                     className="px-4 py-2 rounded-xl text-gray-700 font-medium text-[15px] hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
//                   >
//                     {item.name}
//                   </Link>
//                 ))}
//               </nav>
//             </div>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

// "use client";
// import React, { useState } from "react";
// import {
//   Menu,
//   X,
//   ChevronRight,
//   Home,
// } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import TrustedBrands from "./clientloop";

// const Header: React.FC = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const companies = [
//     {
//       id: "trs-global",
//       name: "TRS GLOBAL SERVICES LTD.",
//       service: "International Courier & Logistics",
//       image: "/Assets/trs-global-logo1.png",
//       slug: "trs-global-services-ltd",
//     },
//     {
//       id: "promico-logistic",
//       name: "PROMICO LOGISTIC BANGLADESH LTD.",
//       service: "Freight Forwarding",
//       image: "/Assets/promico-logo.png",
//       slug: "promico-logistic-bangladesh-ltd",
//     },
//     {
//       id: "trs-syndicate",
//       name: "TRS SYNDICATE",
//       service: "C&F & Customs Services",
//       image: "/Assets/trs-syndicate-logo.png",
//       slug: "trs-syndicate",
//     },
//     {
//       id: "badal-enterprise",
//       name: "BADAL ENTERPRISE",
//       service: "C&F & Customs Services",
//       image: "/Assets/trs-hroup-badal-enterprise.png",
//       slug: "badal-enterprise",
//     },
//     {
//       id: "rr-fashion",
//       name: "R.R. FASHIONS",
//       service: "Fashion Design & Manufacturing",
//       image: "/Assets/rr-fashion-logo.png",
//       slug: "r.r-fashions",
//     },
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

//   const navigationItems = [
//         { name: "Careers", href: "/careers" },
//         { name: "Blogs", href: "/blogs" },
//     { name: "About Us", href: "/about-us" },
//     { name: "Contact Us", href: "/contact-us" },
//   ];

//   return (
//     <header className="fixed w-full z-50 ">

//       <TrustedBrands />

//       {/* Main Navigation */}
//       <div className="max-w-full mx-auto">
//         <div className="flex justify-between items-center px-6 py-4 shadow-lg bg-white">
//           {/* Logo */}
//           <div
//             className="flex items-center gap-2 cursor-pointer"
//             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//           >
//             <div className="w-14 h-14 rounded-lg flex items-center justify-center">
//               <Image
//                 src="/Assets/trs-logo.png"
//                 alt="TRS Group Logo"
//                 width={150}
//                 height={150}
//                 className="w-full h-full object-contain rounded-lg"
//               />
//             </div>
//             <div>
//               <h1 className="font-ethnocentric text-2xl font-bold text-gray-800 leading-tight">
//                 TRS GROUP
//               </h1>
//               <p className="text-sm text-gray-800 leading-tight">
//                 Better Service for Best Value
//               </p>
//             </div>
//           </div>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center gap-8">
//             <Link
//               href="/"
//               className="flex items-center gap-1 text-gray-800 font-medium text-[17px] hover:text-blue-600 transition"
//             >
//               <Home size={16} />
//               Home
//             </Link>

//             {/* Companies Dropdown */}
//             <div className="relative group">
//               <button className="flex items-center gap-1 text-gray-800 font-medium text-[17px] hover:text-blue-600 transition">
//                 Our Companies
//                 <ChevronRight
//                   size={16}
//                   className="transform rotate-90 group-hover:rotate-180 transition-transform"
//                 />
//               </button>
//               <div className="left-1/2 -translate-x-1/2 absolute top-full mt-8 w-[53rem] bg-white rounded-2xl p-6 shadow-2xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 grid grid-cols-2 gap-6">
//                 {companies.map((company) => (
//                   <Link
//                     key={company.id}
//                     href={`/our-companies/${company.slug}`}
//                     className="flex gap-2 bg-white rounded-xl p-4 hover:bg-gray-100 transition cursor-pointer"
//                   >
//                     <Image
//                       src={company.image}
//                       alt={company.name}
//                       width={100}
//                       height={100}
//                       className="rounded-lg object-contain"
//                     />
//                     <div>
//                       <h3 className="font-ethnocentric font text-lg">
//                         {company.name}
//                       </h3>
//                       <p className="text-sm text-gray-700">{company.service}</p>
//                     </div>
//                   </Link>
//                 ))}
//               </div>
//             </div>

//             {/* Services Dropdown */}
//             <div className="relative group">
//               <button className="flex items-center gap-1 text-gray-800 font-medium text-[17px] hover:text-blue-600 transition">
//                 Our Services
//                 <ChevronRight
//                   size={16}
//                   className="transform rotate-90 group-hover:rotate-180 transition-transform"
//                 />
//               </button>
//               <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-2xl border border-gray-200 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50">
//                 <div className="py-2">
//                   {services.map((service) => (
//                     <Link
//                       key={service.id}
//                       href={`/our-services/${service.id}`}
//                       className="transition cursor-pointer"
//                     >
//                       <button
//                         key={service.id}
//                         className="w-full text-left px-4 py-3 text-gray-800 font-medium text-[17px] hover:text-blue-600 hover:bg-gray-100 transition"
//                       >
//                         {service.name}
//                       </button>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {navigationItems.map((item) => (
//               <Link
//                 key={item.name}
//                 href={item.href}
//                 className="px-4 py-2 rounded-xl text-gray-800 font-medium text-[17px] hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
//               >
//                 {item.name}
//               </Link>
//             ))}
//           </nav>

//           {/* Mobile Menu Button */}
//           <button
//             className="block md:hidden p-2 rounded-md text-gray-800 hover:bg-gray-100 transition"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="bg-white border-t border-gray-200 rounded-b-xl mt-2 shadow-2xl md:hidden max-h-[80vh] overflow-y-auto">
//             <nav className="flex flex-col gap-2 py-3">
//               <div className="px-4 text-xs text-gray-500 font-semibold uppercase tracking-wide">
//                 Our Companies
//               </div>
//               {companies.map((company) => (
//                 <button
//                   key={company.id}
//                   className="w-full text-left px-8 py-2 text-sm text-gray-800 hover:text-blue-600 hover:bg-gray-100 transition"
//                 >
//                   {company.name}
//                 </button>
//               ))}

//               <div className="px-4 pt-2 text-xs text-gray-500 font-semibold uppercase tracking-wide">
//                 Our Services
//               </div>
//               {services.map((service) => (
//                 <button
//                   key={service.id}
//                   className="w-full text-left px-8 py-2 text-sm text-gray-800 hover:text-blue-600 hover:bg-gray-100 transition"
//                 >
//                   {service.name}
//                 </button>
//               ))}

//               {navigationItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   href={item.href}
//                   className="px-4 py-2 rounded-xl text-gray-700 font-medium text-[15px] hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//             </nav>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// };

// export default Header;

// "use client";
// import React, { useState } from "react";
// import {
//   Menu,
//   X,
//   ChevronDown,
//   Home,
//   Building2,
//   Briefcase,
//   Users,
//   FileText,
//   Phone,
//   UserCheck,
// } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import TrustedBrands from "./clientloop";

// const Header: React.FC = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

//   const companies = [
//     {
//       id: "trs-global",
//       name: "TRS GLOBAL SERVICES LTD.",
//       service: "International Courier & Logistics",
//       image: "/Assets/trs-global-logo1.png",
//       slug: "trs-global-services-ltd",
//     },
//     {
//       id: "promico-logistic",
//       name: "PROMICO LOGISTIC BANGLADESH LTD.",
//       service: "Freight Forwarding",
//       image: "/Assets/promico-logo.png",
//       slug: "promico-logistic-bangladesh-ltd",
//     },
//     {
//       id: "trs-syndicate",
//       name: "TRS SYNDICATE",
//       service: "C&F & Customs Services",
//       image: "/Assets/trs-syndicate-logo.png",
//       slug: "trs-syndicate",
//     },
//     {
//       id: "badal-enterprise",
//       name: "BADAL ENTERPRISE",
//       service: "C&F & Customs Services",
//       image: "/Assets/trs-hroup-badal-enterprise.png",
//       slug: "badal-enterprise",
//     },
//     {
//       id: "rr-fashion",
//       name: "R.R. FASHIONS",
//       service: "Fashion Design & Manufacturing",
//       image: "/Assets/rr-fashion-logo.png",
//       slug: "r.r-fashions",
//     },
//   ];

//   const services = [
//     { id: "worldwide-courier-service", name: "World-Wide Courier Service" },
//     { id: "Importar-Exporter-Supplier", name: "Import, Export & Supplier" },
//     { id: "freight-forwarding", name: "Freight Forwarding" },
//     {
//       id: "Customs-Clearing-Forwarding",
//       name: "Govt Authorized Customs C&F Agent",
//     },
//     { id: "Indentor-&-Out-Sourcing", name: "Indentor & Out Sourcing" },
//     { id: "Transportion", name: "Transportation" },
//   ];

//   const navigationItems = [
//     { name: "Careers", href: "/careers", icon: UserCheck },
//     { name: "Blogs", href: "/blogs", icon: FileText },
//     { name: "About Us", href: "/about-us", icon: Users },
//     { name: "Contact Us", href: "/contact-us", icon: Phone },
//   ];

//   const toggleMobileDropdown = (dropdown: string) => {
//     setMobileDropdown(mobileDropdown === dropdown ? null : dropdown);
//   };

//   return (
//     <header className="fixed w-full z-50 bg-white shadow-sm border-b border-gray-200">
//       <TrustedBrands />

//       {/* Main Navigation */}
//       <div className="max-w-[96%] mx-auto">
//         <div className="flex justify-end items-center px-4 py-3">
//           {/* Logo */}
//           <Link href="/" className="flex items-start gap-3 justify-start">
//               <Image
//                 src="/Assets/trsgroup-sologan.png"
//                 alt="TRS Group Logo"
//                 width={360}
//                 height={300}
//                 className="w-1/2 h-full object-contain"
//               />
//           </Link>
//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center gap-1 w-full">
//             <Link
//               href="/"
//               className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors"
//             >
//               Home
//             </Link>

//             {/* Companies Dropdown */}
//             <div className="relative group">
//               <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
//                 {/* <Building2 size={18} /> */}
//                 Our Companies
//                 <ChevronDown size={16} />
//               </button>
//               <div className="absolute left-0 top-full mt-2 w-96 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
//                 <div className="p-4 grid gap-3">
//                   {companies.map((company) => (
//                     <Link
//                       key={company.id}
//                       href={`/our-companies/${company.slug}`}
//                       className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
//                     >
//                       <Image
//                         src={company.image}
//                         alt={company.name}
//                         width={40}
//                         height={40}
//                         className="rounded-md object-contain"
//                       />
//                       <div>
//                         <h3 className="font-medium text-gray-900 text-sm">
//                           {company.name}
//                         </h3>
//                         <p className="text-xs text-gray-600">
//                           {company.service}
//                         </p>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Services Dropdown */}
//             <div className="relative group">
//               <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
//                 {/* <Briefcase size={18} /> */}
//                 Our Services
//                 <ChevronDown size={16} />
//               </button>
//               <div className="absolute left-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
//                 <div className="py-2">
//                   {services.map((service) => (
//                     <Link
//                       key={service.id}
//                       href={`/our-services/${service.id}`}
//                       className="block px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors"
//                     >
//                       {service.name}
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {navigationItems.map((item) => {
//               return (
//                 <Link
//                   key={item.name}
//                   href={item.href}
//                   className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors"
//                 >
//                   {item.name}
//                 </Link>
//               );
//             })}
//           </nav>

//           {/* Mobile Menu Button */}
//           <button
//             className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="lg:hidden bg-white border-t border-gray-200">
//             <nav className="flex flex-col py-2">
//               {/* Home */}
//               <Link
//                 href="/"
//                 className="flex items-center gap-3 px-6 py-3 text-gray-700 font-medium border-b border-gray-100"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 <Home size={20} />
//                 Home
//               </Link>

//               {/* Companies Dropdown Mobile */}
//               <div className="border-b border-gray-100">
//                 <button
//                   className="flex items-center justify-between w-full px-6 py-3 text-gray-700 font-medium"
//                   onClick={() => toggleMobileDropdown("companies")}
//                 >
//                   <div className="flex items-center gap-3">
//                     <Building2 size={20} />
//                     Our Companies
//                   </div>
//                   <ChevronDown
//                     size={16}
//                     className={`transform transition-transform ${
//                       mobileDropdown === "companies" ? "rotate-180" : ""
//                     }`}
//                   />
//                 </button>
//                 {mobileDropdown === "companies" && (
//                   <div className="bg-gray-50 px-6 py-2 space-y-2">
//                     {companies.map((company) => (
//                       <Link
//                         key={company.id}
//                         href={`/our-companies/${company.slug}`}
//                         className="flex items-center gap-3 py-2 text-gray-600 hover:text-blue-600 transition-colors"
//                         onClick={() => setIsMenuOpen(false)}
//                       >
//                         <Image
//                           src={company.image}
//                           alt={company.name}
//                           width={32}
//                           height={32}
//                           className="rounded object-contain"
//                         />
//                         <div>
//                           <div className="font-medium text-sm">
//                             {company.name}
//                           </div>
//                           <div className="text-xs text-gray-500">
//                             {company.service}
//                           </div>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Services Dropdown Mobile */}
//               <div className="border-b border-gray-100">
//                 <button
//                   className="flex items-center justify-between w-full px-6 py-3 text-gray-700 font-medium"
//                   onClick={() => toggleMobileDropdown("services")}
//                 >
//                   <div className="flex items-center gap-3">
//                     <Briefcase size={20} />
//                     Our Services
//                   </div>
//                   <ChevronDown
//                     size={16}
//                     className={`transform transition-transform ${
//                       mobileDropdown === "services" ? "rotate-180" : ""
//                     }`}
//                   />
//                 </button>
//                 {mobileDropdown === "services" && (
//                   <div className="bg-gray-50 px-6 py-2 space-y-2">
//                     {services.map((service) => (
//                       <Link
//                         key={service.id}
//                         href={`/our-services/${service.id}`}
//                         className="block py-2 text-gray-600 hover:text-blue-600 transition-colors"
//                         onClick={() => setIsMenuOpen(false)}
//                       >
//                         {service.name}
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Other Navigation Items */}
//               {navigationItems.map((item) => {
//                 const IconComponent = item.icon;
//                 return (
//                   <Link
//                     key={item.name}
//                     href={item.href}
//                     className="flex items-center gap-3 px-6 py-3 text-gray-700 font-medium border-b border-gray-100 hover:bg-gray-50 transition-colors"
//                     onClick={() => setIsMenuOpen(false)}
//                   >
//                     <IconComponent size={20} />
//                     {item.name}
//                   </Link>
//                 );
//               })}
//             </nav>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// };

// export default Header;

// {
//   /* Social Media Sidebar */
// }
// {
//   /* <div className="fixed top-1/2 left-0 transform -translate-y-1/2 flex flex-col gap-4 p-2 bg-blue-800 rounded-r-lg z-50">
//         {[Twitter, Facebook, Instagram, Youtube].map((Icon, i) => (
//           <Link key={i} href="#" className="hover:opacity-80 transition">
//             <div className="bg-white rounded-full p-2 flex items-center justify-center">
//               <Icon className="w-4 h-4 text-blue-700" />
//             </div>
//           </Link>
//         ))}
//       </div> */
// }

// "use client";
// import React, { useState } from "react";
// import {
//   Menu,
//   X,
//   ChevronDown,
//   Home,
//   Building2,
//   Briefcase,
//   Users,
//   FileText,
//   Phone,
//   UserCheck,
// } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// // import TrustedBrands from "./clientloop";
// // import { header } from "motion/react-client";

// const Header: React.FC = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

//   const companies = [
//     {
//       id: "trs-global",
//       name: "TRS GLOBAL SERVICES LTD.",
//       service: "Domestic & International Courier Service, Importer, Exporter, Supplier, Transport, Indentor & Out Sourcing",
//       image: "/Assets/trs-global-logo1.png",
//       slug: "trs-global-services-ltd",
//     },
//     {
//       id: "promico-logistic",
//       name: "PROMICO LOGISTIC BANGLADESH LTD.",
//       service: "Freight Forwarding",
//       image: "/Assets/promico-logo.png",
//       slug: "promico-logistic-bangladesh-ltd",
//     },
//     {
//       id: "trs-syndicate",
//       name: "TRS SYNDICATE",
//       service: "Govt. Authorised Customs C&F Agent",
//       image: "/Assets/trs-syndicate-logo.png",
//       slug: "trs-syndicate",
//     },
//     {
//       id: "badal-enterprise",
//       name: "BADAL ENTERPRISE",
//       service: "Customs C&F Agent for Chittagong, Mongla, Dhaka A.F.U. , I.C.D. & Benapole",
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
//   ];

//   const services = [
//     { id: "freight-forwarding", name: "Worldwide Freight Forwarding" },
//     {
//       id: "worldwide-courier-service",
//       name: "Worldwide Courier Service (Domestic & International)",
//     },
//     {
//       id: "Customs-Clearing-Forwarding",
//       name: "Govt. Authorised Customs Clearing & Forwarding Agent",
//     },
//     { id: "Indentor-&-Out-Sourcing", name: "Indentor & Outsourcing" },
//     {
//       id: "Importar-Exporter-Supplier",
//       name: "Importer, Exporter, Supplier & Our Brand TRS GROUP Readymade Garments and Others",
//     },
//     { id: "Transportion", name: "All Bangladesh Transportation" },
//   ];

//   const navigationItems = [
//     { name: "Careers", href: "/careers", icon: UserCheck },
//     { name: "Blogs", href: "/blogs", icon: FileText },
//     { name: "About Us", href: "/about-us", icon: Users },
//     { name: "Contact Us", href: "/contact-us", icon: Phone },
//   ];
//   const slcompanies = [
//     {
//       id: 1,
//       name: "TRS GLOBAL SERVICES LTD.",
//       icon: "/Assets/pic/1.png",
//       href: "/our-companies/trs-global-services-ltd",
//       services:
//         "Domestic & International Courier Service, Importar, Exporter, Supplier, Transport, Indentor & Out Sourcing",
//     },
//     {
//       id: 2,
//       name: "PROMICO LOGISTIC BANGLADESH LTD.",
//       icon: "/Assets/pic/2.png",
//       href: "/our-companies/promico-logistic-bangladesh-ltd",
//       services: "Freight Forward",
//     },
//     {
//       id: 3,
//       name: "TRS SYNDICATE",
//       icon: "/Assets/pic/3.png",
//       href: "/our-companies/trs-syndicate",
//       services:
//         "Govt Authorised Customs C&F Agent for Dhaka, Chattogram, Mongla, Benapole DEPZ, AEPZ & Cumilla EPZ",
//     },
//     // {
//     //   id: 4,
//     //   name: "R.R. FASHIONS",
//     //   icon: "/Assets/pic/3.png",
//     //   href: "/our-companies/r.r-fashions",
//     //   services: "Importer, Exporter & Supplier",
//     // },
//     // {
//     //   id: 5,
//     //   name: "BADAL ENTERPRISE",
//     //   icon: "/Assets/pic/3.png",
//     //   href: "/our-companies/badal-enterprise ",
//     //   services:
//     //     "Customs C&F Agent for Chittagong, Mongla, Dhaka A.F.U. , I.C.D. & Benapole",
//     // },
//   ];
//   const toggleMobileDropdown = (dropdown: string) => {
//     setMobileDropdown(mobileDropdown === dropdown ? null : dropdown);
//   };

//   return (
//     <header className="fixed w-full z-50 bg-white shadow-sm ">
//       <div className="flex my-2 group">
//         <div className="flex animate-marquee group-hover:animate-pause space-x-4 sm:space-x-6 md:space-x-8">
//           {[...slcompanies, ...slcompanies].map((company, index) => (
//             <div
//               key={`first-${company.id}-${index}`}
//               className="flex-shrink-0 border-1 border-gray-300 rounded-lg 0 transition-all duration-300"
//             >
//               <Link href={company.href} passHref>
//                 <div className="cursor-pointer">
//                   {/* Only the image is visible and clickable */}
//                   <div className="relative h-[100px] w-auto px-3 sm:px-4">
//                     <Image
//                       src={company.icon}
//                       alt={`${company.name} logo`}
//                       width={0}
//                       height={30}
//                       className="object-contain h-[100px] w-auto"
//                       sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, 150px"
//                     />
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//       {/* Main Navigation */}
//       <section className="border-4 border-transparent bg-gradient-to-r from-[#2e3192] via-[#c77a2a] to-[#2b8a44] bg-origin-border">
//         <div className="max-w-[100%] mx-auto  bg-white">
//           <div className="flex items-center px-4 py-3">
//             {/* Logo - 80% on mobile, 20% on desktop */}
//             <div className="w-4/5 lg:w-1/3 flex items-start">
//               <Link href="/" className="flex items-start gap-3 justify-start">
//                 <Image
//                   src="/Assets/trsgroup-sologan.png"
//                   alt="TRS Group Logo"
//                   width={360}
//                   height={300}
//                   className="w-full h-full object-contain"
//                 />
//               </Link>
//             </div>

//             {/* Desktop Navigation - 80% width on desktop */}
//             <nav className="hidden lg:flex items-center justify-end gap-1 w-4/5 text-lg">
//               <Link
//                 href="/"
//                 className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors text-xl"
//               >
//                 Home
//               </Link>

//               {/* Companies Dropdown */}
//               <div className="relative group">
//                 <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
//                   {/* <Building2 size={18} /> */}
//                   Our Companies
//                   <ChevronDown size={16} />
//                 </button>
//                 <div className="left-1/2 -translate-x-1/2 absolute top-full mt-2 w-[53rem] bg-blue-800 p-6 shadow-2xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 grid grid-cols-2 gap-6">
//                 {companies.map((company) => (
//                   <Link
//                     key={company.id}
//                     href={`/our-companies/${company.slug}`}
//                     className="flex items-center gap-2 bg-white rounded-xl p-4 transition cursor-pointer"
//                   >
//                     <Image
//                       src={company.image}
//                       alt={company.name}
//                       width={100}
//                       height={100}
//                       className="rounded-lg object-contain"
//                     />
//                     <div>
//                       <h3 className="font-ethnocentric font text-lg">
//                         {company.name}
//                       </h3>
//                       {/* <p className="text-sm text-gray-700">{company.service}</p> */}
//                     </div>
//                   </Link>
//                 ))}

//               </div>
//                 {/* <div className="absolute left-0 top-full mt-2 w-96 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
//                   <div className="p-4 grid gap-3">
//                     {companies.map((company) => (
//                       <Link
//                         key={company.id}
//                         href={`/our-companies/${company.slug}`}
//                         className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
//                       >
//                         <Image
//                           src={company.image}
//                           alt={company.name}
//                           width={40}
//                           height={40}
//                           className="rounded-md object-contain"
//                         />
//                         <div>
//                           <h3 className="font-medium text-gray-900 text-sm">
//                             {company.name}
//                           </h3>
//                           <p className="text-xs text-gray-600">
//                             {company.service}
//                           </p>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 </div> */}
//               </div>

//               {/* Services Dropdown */}
//               <div className="relative group">
//                 <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
//                   {/* <Briefcase size={18} /> */}
//                   Our Services
//                   <ChevronDown size={16} />
//                 </button>
//                 <div className="absolute left-0 top-full mt-2 w-104 bg-blue-800  shadow-lg  opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
//                   <div className="p-2">
//                     {services.map((service) => (
//                       <Link
//                         key={service.id}
//                         href={`/our-services/${service.id}`}
//                         className="block px-4 py-3 text-white hover:text-blue-600 mb-2 border border-gray-50/20 hover:bg-gray-50 transition-colors"
//                       >
//                         {service.name}
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {navigationItems.map((item) => {
//                 return (
//                   <Link
//                     key={item.name}
//                     href={item.href}
//                     className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors"
//                   >
//                     {item.name}
//                   </Link>
//                 );
//               })}
//             </nav>

//             {/* Mobile Menu Button - 20% on mobile */}
//             <div className="w-1/5 lg:hidden flex justify-end">
//               <button
//                 className="p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//               >
//                 {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//               </button>
//             </div>
//             {/* Here I want place the logos */}
//           </div>

//           {/* Mobile Menu */}
//           {isMenuOpen && (
//             <div className="lg:hidden bg-white border-t border-gray-200">
//               <nav className="flex flex-col py-2">
//                 {/* Home */}
//                 <Link
//                   href="/"
//                   className="flex items-center gap-3 px-6 py-3 text-gray-700 font-medium border-b border-gray-100"
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   <Home size={20} />
//                   Home
//                 </Link>

//                 {/* Companies Dropdown Mobile */}
//                 <div className="border-b border-gray-100">
//                   <button
//                     className="flex items-center justify-between w-full px-6 py-3 text-gray-700 font-medium"
//                     onClick={() => toggleMobileDropdown("companies")}
//                   >
//                     <div className="flex items-center gap-3">
//                       <Building2 size={20} />
//                       Our Companies
//                     </div>
//                     <ChevronDown
//                       size={16}
//                       className={`transform transition-transform ${
//                         mobileDropdown === "companies" ? "rotate-180" : ""
//                       }`}
//                     />
//                   </button>
//                   {mobileDropdown === "companies" && (
//                     <div className="bg-gray-50 px-6 py-2 space-y-2">
//                       {companies.map((company) => (
//                         <Link
//                           key={company.id}
//                           href={`/our-companies/${company.slug}`}
//                           className="flex items-center gap-3 py-2 text-gray-600 hover:text-blue-600 transition-colors"
//                           onClick={() => setIsMenuOpen(false)}
//                         >
//                           <Image
//                             src={company.image}
//                             alt={company.name}
//                             width={32}
//                             height={32}
//                             className="rounded object-contain"
//                           />
//                           <div>
//                             <div className="font-medium text-sm">
//                               {company.name}
//                             </div>
//                             {/* <div className="text-xs text-gray-500">
//                               {company.service}
//                             </div> */}
//                           </div>
//                         </Link>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 {/* Services Dropdown Mobile */}
//                 <div className="border-b border-gray-100">
//                   <button
//                     className="flex items-center justify-between w-full px-6 py-3 text-gray-700 font-medium"
//                     onClick={() => toggleMobileDropdown("services")}
//                   >
//                     <div className="flex items-center gap-3">
//                       <Briefcase size={20} />
//                       Our Services
//                     </div>
//                     <ChevronDown
//                       size={16}
//                       className={`transform transition-transform ${
//                         mobileDropdown === "services" ? "rotate-180" : ""
//                       }`}
//                     />
//                   </button>
//                   {mobileDropdown === "services" && (
//                     <div className="bg-gray-50 px-6 py-2 space-y-2">
//                       {services.map((service) => (
//                         <Link
//                           key={service.id}
//                           href={`/our-services/${service.id}`}
//                           className="block py-2 text-gray-600 hover:text-blue-600 transition-colors"
//                           onClick={() => setIsMenuOpen(false)}
//                         >
//                           {service.name}
//                         </Link>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 {/* Other Navigation Items */}
//                 {navigationItems.map((item) => {
//                   const IconComponent = item.icon;
//                   return (
//                     <Link
//                       key={item.name}
//                       href={item.href}
//                       className="flex items-center gap-3 px-6 py-3 text-gray-700 font-medium border-b border-gray-100 hover:bg-gray-50 transition-colors"
//                       onClick={() => setIsMenuOpen(false)}
//                     >
//                       <IconComponent size={20} />
//                       {item.name}
//                     </Link>
//                   );
//                 })}
//               </nav>
//             </div>
//           )}
//         </div>
//       </section>

//       <style jsx>{`
//         @keyframes marquee {
//           0% {
//             transform: translateX(0);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }

//         @keyframes marquee-reverse {
//           0% {
//             transform: translateX(-50%);
//           }
//           100% {
//             transform: translateX(0);
//           }
//         }

//         .animate-marquee {
//           animation: marquee 10s linear infinite;
//         }

//         .animate-marquee-reverse {
//           animation: marquee-reverse 35s linear infinite;
//         }

//         .group:hover .animate-marquee,
//         .group:hover .animate-marquee-reverse {
//           animation-play-state: paused;
//         }

//         /* Responsive animations */
//         @media (max-width: 768px) {
//           .animate-marquee {
//             animation-duration: 10s;
//           }
//           .animate-marquee-reverse {
//             animation-duration: 25s;
//           }
//         }

//         @media (max-width: 640px) {
//           .animate-marquee {
//             animation-duration: 5s;
//           }
//           .animate-marquee-reverse {
//             animation-duration: 20s;
//           }
//         }

//         /* Reduced motion support */
//         @media (prefers-reduced-motion: reduce) {
//           .animate-marquee,
//           .animate-marquee-reverse {
//             animation: none;
//           }
//         }

//         /* Extra small devices */
//         @media (max-width: 480px) {
//           .xs\\:grid-cols-3 {
//             grid-template-columns: repeat(3, 1fr);
//           }
//         }

//         /* Line clamp utility */
//         .line-clamp-2 {
//           overflow: hidden;
//           display: -webkit-box;
//           -webkit-box-orient: vertical;
//           -webkit-line-clamp: 2;
//         }
//       `}</style>
//     </header>
//   );
// };
// export default Header;

// "use client";
// import React, { useState } from "react";
// import {
//   Menu,
//   X,
//   ChevronDown,
//   Home,
//   Building2,
//   Briefcase,
//   Users,
//   FileText,
//   Phone,
//   UserCheck,
// } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// const Header: React.FC = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

//   const companies = [
//     {
//       id: "trs-global",
//       name: "TRS GLOBAL SERVICES LTD.",
//       service:
//         "Domestic & International Courier Service, Importer, Exporter, Supplier, Transport, Indentor & Out Sourcing",
//       image: "/Assets/trs-global-logo1.png",
//       slug: "trs-global-services-ltd",
//     },
//     {
//       id: "promico-logistic",
//       name: "PROMICO LOGISTIC BANGLADESH LTD.",
//       service: "Freight Forwarding",
//       image: "/Assets/promico-logo.png",
//       slug: "promico-logistic-bangladesh-ltd",
//     },
//     {
//       id: "trs-syndicate",
//       name: "TRS SYNDICATE",
//       service: "Govt. Authorised Customs C&F Agent",
//       image: "/Assets/trs-syndicate-logo.png",
//       slug: "trs-syndicate",
//     },
//     {
//       id: "badal-enterprise",
//       name: "BADAL ENTERPRISE",
//       service:
//         "Customs C&F Agent for Chittagong, Mongla, Dhaka A.F.U. , I.C.D. & Benapole",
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
//   ];

//   const services = [
//     { id: "freight-forwarding", name: "Worldwide Freight Forwarding" },
//     {
//       id: "worldwide-courier-service",
//       name: "Worldwide Courier Service (Domestic & International)",
//     },
//     {
//       id: "Customs-Clearing-Forwarding",
//       name: "Govt. Authorised Customs Clearing & Forwarding Agent",
//     },
//     { id: "Indentor-&-Out-Sourcing", name: "Indentor & Outsourcing" },
//     {
//       id: "Importar-Exporter-Supplier",
//       name: "Importer, Exporter, Supplier & Our Brand TRS GROUP Readymade Garments and Others",
//     },
//     { id: "Transportion", name: "Transportation" },
//   ];

//   const navigationItems = [
//     { name: "Careers", href: "/careers", icon: UserCheck },
//     { name: "Blogs", href: "/blogs", icon: FileText },
//     { name: "About", href: "/about-us", icon: Users },
//     { name: "Contact", href: "/contact-us", icon: Phone },
//   ];
//   const slcompanies = [
//     {
//       id: 1,
//       name: "TRS GLOBAL SERVICES LTD.",
//       icon: "/Assets/pic/1.png",
//       href: "/our-companies/trs-global-services-ltd",
//       services:
//         "Domestic & International Courier Service, Importar, Exporter, Supplier, Transport, Indentor & Out Sourcing",
//     },
//     {
//       id: 2,
//       name: "PROMICO LOGISTIC BANGLADESH LTD.",
//       icon: "/Assets/pic/2.png",
//       href: "/our-companies/promico-logistic-bangladesh-ltd",
//       services: "Freight Forward",
//     },
//     {
//       id: 3,
//       name: "TRS SYNDICATE",
//       icon: "/Assets/pic/3.png",
//       href: "/our-companies/trs-syndicate",
//       services:
//         "Govt Authorised Customs C&F Agent for Dhaka, Chattogram, Mongla, Benapole DEPZ, AEPZ & Cumilla EPZ",
//     },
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

//   const toggleMobileDropdown = (dropdown: string) => {
//     setMobileDropdown(mobileDropdown === dropdown ? null : dropdown);
//   };

//   return (
//     <header className="fixed w-full z-50 bg-white shadow-sm ">
//       <div className="flex my-2 group">
//         <div className="flex animate-marquee group-hover:animate-pause space-x-4 sm:space-x-6 md:space-x-8">
//           {[...slcompanies, ...slcompanies].map((company, index) => (
//             <div
//               key={`first-${company.id}-${index}`}
//               className="flex-shrink-0 border-1 border-gray-300 rounded-lg 0 transition-all duration-300"
//             >
//               <Link href={company.href} passHref>
//                 <div className="cursor-pointer">
//                   {/* Only the image is visible and clickable */}
//                   <div className="relative h-[100px] w-auto px-3 sm:px-4">
//                     <Image
//                       src={company.icon}
//                       alt={`${company.name} logo`}
//                       width={0}
//                       height={30}
//                       className="object-contain h-[100px] w-auto"
//                       sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, 150px"
//                     />
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//       {/* Main Navigation */}
//       <section className="border-4 border-transparent bg-gradient-to-r from-[#2e3192] via-[#c77a2a] to-[#2b8a44] bg-origin-border">
//         <div className="max-w-[100%] mx-auto  bg-white">
//           <div className="flex items-center px-2 py-4">
//             {/* Logo - 80% on mobile, 20% on desktop */}
//             <div className="w-4/5 lg:w-1/3 flex items-start">
//               <Link href="/" className="flex items-start justify-start">
//                 <Image
//                   src="/Assets/trsgroup-sologan.png"
//                   alt="TRS Group Logo"
//                   width={360}
//                   height={300}
//                   className="w-full h-full object-contain"
//                 />
//               </Link>
//             </div>

//             {/* Desktop Navigation - 80% width on desktop */}
//             <nav className="hidden lg:flex items-center justify-end gap-1 w-4/5 text-lg ">
//               <Link
//                 href="/"
//                 className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors text-xl"
//               >
//                 Home
//               </Link>

//               {/* Companies Dropdown */}
//               <div className="relative group">
//                 <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
//                   {/* <Building2 size={18} /> */}
//                   Companies
//                   <ChevronDown size={16} />
//                 </button>
//                 <div className="left-1/2 -translate-x-1/2 absolute top-full mt-2 w-[53rem] bg-blue-800 p-6 shadow-2xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 grid grid-cols-2 gap-6">
//                   {companies.map((company) => (
//                     <Link
//                       key={company.id}
//                       href={`/our-companies/${company.slug}`}
//                       className="flex items-center gap-2 bg-white rounded-xl p-4 transition cursor-pointer"
//                     >
//                       <Image
//                         src={company.image}
//                         alt={company.name}
//                         width={100}
//                         height={100}
//                         className="rounded-lg object-contain"
//                       />
//                       <div>
//                         <h3 className="font-ethnocentric font text-lg">
//                           {company.name}
//                         </h3>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>
//               </div>
//               {/* Services Dropdown */}
//               <div className="relative group">
//                 <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
//                   {/* <Briefcase size={18} /> */}
//                   Services
//                   <ChevronDown size={16} />
//                 </button>
//                 <div className="absolute left-0 top-full mt-2 w-104 bg-blue-800  shadow-lg  opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
//                   <div className="p-2">
//                     {services.map((service) => (
//                       <Link
//                         key={service.id}
//                         href={`/our-services/${service.id}`}
//                         className="block px-4 py-3 text-white hover:text-blue-600 mb-2 border border-gray-50/20 hover:bg-gray-50 transition-colors"
//                       >
//                         {service.name}
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//               {navigationItems.map((item) => {
//                 return (
//                   <Link
//                     key={item.name}
//                     href={item.href}
//                     className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors"
//                   >
//                     {item.name}
//                   </Link>
//                 );
//               })}
//             </nav>
//             {/* Mobile Menu Button - 20% on mobile */}
//             <div className="w-1/5 lg:hidden flex justify-end">
//               <button
//                 className="p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//               >
//                 {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//               </button>
//             </div>

//             <div className="hidden md:flex gap-1 justify-center">
//   {socialLinks.map((social, idx) => {
//     const Icon = social.icon;
//     return (
//       <a
//         key={idx}
//         href={social.href}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center transition-all duration-200"
//         aria-label={social.label}
//       >
//         <Image
//           src={Icon}
//           alt="TRS Group Logo"
//           width={30}
//           height={30}
//           className="object-contain"
//         />
//       </a>
//     );
//   })}
// </div>
//             {/* Here I want place the logos */}
//           </div>
//           {/* Mobile Menu */}
//           {isMenuOpen && (
//             <div className="lg:hidden bg-white border-t border-gray-200">
//               <nav className="flex flex-col py-2">
//                 {/* Home */}
//                 <Link
//                   href="/"
//                   className="flex items-center gap-3 px-6 py-3 text-gray-700 font-medium border-b border-gray-100"
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   <Home size={20} />
//                   Home
//                 </Link>
//                 {/* Companies Dropdown Mobile */}
//                 <div className="border-b border-gray-100">
//                   <button
//                     className="flex items-center justify-between w-full px-6 py-3 text-gray-700 font-medium"
//                     onClick={() => toggleMobileDropdown("companies")}
//                   >
//                     <div className="flex items-center gap-3">
//                       <Building2 size={20} />
//                       Our Companies
//                     </div>
//                     <ChevronDown
//                       size={16}
//                       className={`transform transition-transform ${
//                         mobileDropdown === "companies" ? "rotate-180" : ""
//                       }`}
//                     />
//                   </button>
//                   {mobileDropdown === "companies" && (
//                     <div className="bg-gray-50 px-6 py-2 space-y-2">
//                       {companies.map((company) => (
//                         <Link
//                           key={company.id}
//                           href={`/our-companies/${company.slug}`}
//                           className="flex items-center gap-3 py-2 text-gray-600 hover:text-blue-600 transition-colors"
//                           onClick={() => setIsMenuOpen(false)}
//                         >
//                           <Image
//                             src={company.image}
//                             alt={company.name}
//                             width={32}
//                             height={32}
//                             className="rounded object-contain"
//                           />
//                           <div>
//                             <div className="font-medium text-sm">
//                               {company.name}
//                             </div>
//                           </div>
//                         </Link>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//                 {/* Services Dropdown Mobile */}
//                 <div className="border-b border-gray-100">
//                   <button
//                     className="flex items-center justify-between w-full px-6 py-3 text-gray-700 font-medium"
//                     onClick={() => toggleMobileDropdown("services")}
//                   >
//                     <div className="flex items-center gap-3">
//                       <Briefcase size={20} />
//                       Our Services
//                     </div>
//                     <ChevronDown
//                       size={16}
//                       className={`transform transition-transform ${
//                         mobileDropdown === "services" ? "rotate-180" : ""
//                       }`}
//                     />
//                   </button>
//                   {mobileDropdown === "services" && (
//                     <div className="bg-gray-50 px-6 py-2 space-y-2">
//                       {services.map((service) => (
//                         <Link
//                           key={service.id}
//                           href={`/our-services/${service.id}`}
//                           className="block py-2 text-gray-600 hover:text-blue-600 transition-colors"
//                           onClick={() => setIsMenuOpen(false)}
//                         >
//                           {service.name}
//                         </Link>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//                 {/* Other Navigation Items */}
//                 {navigationItems.map((item) => {
//                   const IconComponent = item.icon;
//                   return (
//                     <Link
//                       key={item.name}
//                       href={item.href}
//                       className="flex items-center gap-3 px-6 py-3 text-gray-700 font-medium border-b border-gray-100 hover:bg-gray-50 transition-colors"
//                       onClick={() => setIsMenuOpen(false)}
//                     >
//                       <IconComponent size={20} />
//                       {item.name}
//                     </Link>
//                   );
//                 })}
//                 <div className="flex gap-1 justify-center">
//                   {socialLinks.map((social, idx) => {
//                     const Icon = social.icon;
//                     return (
//                       <a
//                         key={idx}
//                         href={social.href}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className={`w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center transition-all duration-200 `}
//                         aria-label={social.label}
//                       >
//                         <Image
//                           src={Icon}
//                           alt="TRS Group Logo"
//                           width={30}
//                           height={30}
//                           className="object-contain"
//                         />
//                       </a>
//                     );
//                   })}
//                 </div>
//               </nav>
//             </div>
//           )}
//         </div>
//       </section>

//       <style jsx>{`
//         @keyframes marquee {
//           0% {
//             transform: translateX(0);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }

//         @keyframes marquee-reverse {
//           0% {
//             transform: translateX(-50%);
//           }
//           100% {
//             transform: translateX(0);
//           }
//         }

//         .animate-marquee {
//           animation: marquee 10s linear infinite;
//         }

//         .animate-marquee-reverse {
//           animation: marquee-reverse 35s linear infinite;
//         }

//         .group:hover .animate-marquee,
//         .group:hover .animate-marquee-reverse {
//           animation-play-state: paused;
//         }

//         /* Responsive animations */
//         @media (max-width: 768px) {
//           .animate-marquee {
//             animation-duration: 10s;
//           }
//           .animate-marquee-reverse {
//             animation-duration: 25s;
//           }
//         }

//         @media (max-width: 640px) {
//           .animate-marquee {
//             animation-duration: 5s;
//           }
//           .animate-marquee-reverse {
//             animation-duration: 20s;
//           }
//         }

//         /* Reduced motion support */
//         @media (prefers-reduced-motion: reduce) {
//           .animate-marquee,
//           .animate-marquee-reverse {
//             animation: none;
//           }
//         }

//         /* Extra small devices */
//         @media (max-width: 480px) {
//           .xs\\:grid-cols-3 {
//             grid-template-columns: repeat(3, 1fr);
//           }
//         }

//         /* Line clamp utility */
//         .line-clamp-2 {
//           overflow: hidden;
//           display: -webkit-box;
//           -webkit-box-orient: vertical;
//           -webkit-line-clamp: 2;
//         }
//       `}</style>
//     </header>
//   );
// };
// export default Header;



"use client";
import React, { useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Home,
  Building2,
  Briefcase,
  Users,
  FileText,
  Phone,
  UserCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  const companies = [
    {
      id: "trs-global",
      name: "TRS GLOBAL SERVICES LTD.",
      service:
        "Domestic & International Courier Service, Importer, Exporter, Supplier, Transport, Indentor & Out Sourcing",
      image: "/Assets/trs-global-logo1.png",
      slug: "trs-global-services-ltd",
    },
    {
      id: "promico-logistic",
      name: "PROMICO LOGISTIC BANGLADESH LTD.",
      service: "Freight Forwarding",
      image: "/Assets/promico-logo.png",
      slug: "promico-logistic-bangladesh-ltd",
    },
    {
      id: "trs-syndicate",
      name: "TRS SYNDICATE",
      service: "Govt. Authorised Customs C&F Agent",
      image: "/Assets/trs-syndicate-logo.png",
      slug: "trs-syndicate",
    },
    {
      id: "badal-enterprise",
      name: "BADAL ENTERPRISE",
      service:
        "Customs C&F Agent for Chittagong, Mongla, Dhaka A.F.U. , I.C.D. & Benapole",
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
  ];

  const services = [
    { id: "freight-forwarding", name: "Worldwide Freight Forwarding" },
    {
      id: "worldwide-courier-service",
      name: "Worldwide Courier Service (Domestic & International)",
    },
    {
      id: "Customs-Clearing-Forwarding",
      name: "Govt. Authorised Customs Clearing & Forwarding Agent",
    },
    { id: "Indentor-&-Out-Sourcing", name: "Indentor & Outsourcing" },
    {
      id: "Importar-Exporter-Supplier",
      name: "Importer, Exporter, Supplier & Our Brand TRS GROUP Readymade Garments and Others",
    },
    { id: "Transportion", name: "Transportation" },
  ];

  const navigationItems = [
    { name: "Careers", href: "/careers", icon: UserCheck },
    { name: "Blogs", href: "/blogs", icon: FileText },
    { name: "About", href: "/about-us", icon: Users },
    { name: "Contact", href: "/contact-us", icon: Phone },
  ];
  const slcompanies = [
    {
      id: 1,
      name: "TRS GLOBAL SERVICES LTD.",
      icon: "/Assets/pic/1.png",
      href: "/our-companies/trs-global-services-ltd",
      services:
        "Domestic & International Courier Service, Importar, Exporter, Supplier, Transport, Indentor & Out Sourcing",
    },
    {
      id: 2,
      name: "PROMICO LOGISTIC BANGLADESH LTD.",
      icon: "/Assets/pic/2.png",
      href: "/our-companies/promico-logistic-bangladesh-ltd",
      services: "Freight Forward",
    },
    {
      id: 3,
      name: "TRS SYNDICATE",
      icon: "/Assets/pic/3.png",
      href: "/our-companies/trs-syndicate",
      services:
        "Govt Authorised Customs C&F Agent for Dhaka, Chattogram, Mongla, Benapole DEPZ, AEPZ & Cumilla EPZ",
    },
  ];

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

  const toggleMobileDropdown = (dropdown: string) => {
    setMobileDropdown(mobileDropdown === dropdown ? null : dropdown);
  };

  return (
    <>
      {/* Fixed Header */}
      <header className="fixed w-full z-50 bg-white shadow-sm">
        <div className="flex my-1 group">
          <div className="flex animate-marquee group-hover:animate-pause space-x-4 sm:space-x-6 md:space-x-8">
            {[...slcompanies, ...slcompanies].map((company, index) => (
              <div
                key={`first-${company.id}-${index}`}
                className="flex-shrink-0 border-1 border-gray-300 rounded-lg 0 transition-all duration-300"
              >
                <Link href={company.href} passHref>
                  <div className="cursor-pointer">
                    {/* Only the image is visible and clickable */}
                    <div className="relative h-[90px] w-auto ">
                      <Image
                        src={company.icon}
                        alt={`${company.name} logo`}
                        width={0}
                        height={30}
                        className="object-contain h-[90px] w-auto"
                        sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, 150px"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
        {/* Main Navigation */}
        <section className="border-4 border-transparent bg-gradient-to-r from-[#2e3192] via-[#c77a2a] to-[#2b8a44] bg-origin-border">
          <div className="max-w-[100%] mx-auto  bg-white">
            <div className="flex items-center px-2 pb-1">
              {/* Logo - 80% on mobile, 20% on desktop */}
              <div className="w-4/5 lg:w-1/3 flex items-start">
                <Link href="/" className="flex items-start justify-start">
                  <Image
                    src="/Assets/trsgroup-sologan.png"
                    alt="TRS Group Logo"
                    width={360}
                    height={300}
                    className="w-full h-full object-contain"
                  />
                </Link>
              </div>

              {/* Desktop Navigation - 80% width on desktop */}
              <nav className="hidden lg:flex items-center justify-end gap-1 w-4/5 text-lg ">
                <Link
                  href="/"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors text-xl"
                >
                  Home
                </Link>

                {/* Companies Dropdown */}
                <div className="relative group">
                  <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
                    {/* <Building2 size={18} /> */}
                    Companies
                    <ChevronDown size={16} />
                  </button>
                  <div className="left-1/2 -translate-x-1/2 absolute top-full mt-2 w-[53rem] bg-blue-800 p-6 shadow-2xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 grid grid-cols-2 gap-6">
                    {companies.map((company) => (
                      <Link
                        key={company.id}
                        href={`/our-companies/${company.slug}`}
                        className="flex items-center gap-2 bg-white rounded-xl p-4 transition cursor-pointer"
                      >
                        <Image
                          src={company.image}
                          alt={company.name}
                          width={100}
                          height={100}
                          className="rounded-lg object-contain"
                        />
                        <div>
                          <h3 className="font-ethnocentric font text-lg">
                            {company.name}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
                {/* Services Dropdown */}
                <div className="relative group">
                  <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
                    {/* <Briefcase size={18} /> */}
                    Services
                    <ChevronDown size={16} />
                  </button>
                  <div className="absolute left-0 top-full mt-2 w-104 bg-blue-800  shadow-lg  opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
                    <div className="p-2">
                      {services.map((service) => (
                        <Link
                          key={service.id}
                          href={`/our-services/${service.id}`}
                          className="block px-4 py-3 text-white hover:text-blue-600 mb-2 border border-gray-50/20 hover:bg-gray-50 transition-colors"
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
                {navigationItems.map((item) => {
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
              {/* Mobile Menu Button - 20% on mobile */}
              <div className="w-1/5 lg:hidden flex justify-end">
                <button
                  className="p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>

              <div className="hidden md:flex gap-1 justify-center">
                {socialLinks.map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center transition-all duration-200"
                      aria-label={social.label}
                    >
                      <Image
                        src={Icon}
                        alt="TRS Group Logo"
                        width={30}
                        height={30}
                        className="object-contain"
                      />
                    </a>
                  );
                })}
              </div>
              {/* Here I want place the logos */}
            </div>
            {/* Mobile Menu */}
            {isMenuOpen && (
              <div className="lg:hidden bg-white border-t border-gray-200">
                <nav className="flex flex-col py-2">
                  {/* Home */}
                  <Link
                    href="/"
                    className="flex items-center gap-3 px-6 py-3 text-gray-700 font-medium border-b border-gray-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Home size={20} />
                    Home
                  </Link>
                  {/* Companies Dropdown Mobile */}
                  <div className="border-b border-gray-100">
                    <button
                      className="flex items-center justify-between w-full px-6 py-3 text-gray-700 font-medium"
                      onClick={() => toggleMobileDropdown("companies")}
                    >
                      <div className="flex items-center gap-3">
                        <Building2 size={20} />
                        Our Companies
                      </div>
                      <ChevronDown
                        size={16}
                        className={`transform transition-transform ${
                          mobileDropdown === "companies" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileDropdown === "companies" && (
                      <div className="bg-gray-50 px-6 py-2 space-y-2">
                        {companies.map((company) => (
                          <Link
                            key={company.id}
                            href={`/our-companies/${company.slug}`}
                            className="flex items-center gap-3 py-2 text-gray-600 hover:text-blue-600 transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            <Image
                              src={company.image}
                              alt={company.name}
                              width={32}
                              height={32}
                              className="rounded object-contain"
                            />
                            <div>
                              <div className="font-medium text-sm">
                                {company.name}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* Services Dropdown Mobile */}
                  <div className="border-b border-gray-100">
                    <button
                      className="flex items-center justify-between w-full px-6 py-3 text-gray-700 font-medium"
                      onClick={() => toggleMobileDropdown("services")}
                    >
                      <div className="flex items-center gap-3">
                        <Briefcase size={20} />
                        Our Services
                      </div>
                      <ChevronDown
                        size={16}
                        className={`transform transition-transform ${
                          mobileDropdown === "services" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileDropdown === "services" && (
                      <div className="bg-gray-50 px-6 py-2 space-y-2">
                        {services.map((service) => (
                          <Link
                            key={service.id}
                            href={`/our-services/${service.id}`}
                            className="block py-2 text-gray-600 hover:text-blue-600 transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* Other Navigation Items */}
                  {navigationItems.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 px-6 py-3 text-gray-700 font-medium border-b border-gray-100 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <IconComponent size={20} />
                        {item.name}
                      </Link>
                    );
                  })}
                  <div className="flex gap-1 justify-center">
                    {socialLinks.map((social, idx) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={idx}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center transition-all duration-200 `}
                          aria-label={social.label}
                        >
                          <Image
                            src={Icon}
                            alt="TRS Group Logo"
                            width={30}
                            height={30}
                            className="object-contain"
                          />
                        </a>
                      );
                    })}
                  </div>
                </nav>
              </div>
            )}
          </div>
        </section>

        <style jsx>{`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          @keyframes marquee-reverse {
            0% {
              transform: translateX(-50%);
            }
            100% {
              transform: translateX(0);
            }
          }

          .animate-marquee {
            animation: marquee 10s linear infinite;
          }

          .animate-marquee-reverse {
            animation: marquee-reverse 35s linear infinite;
          }

          .group:hover .animate-marquee,
          .group:hover .animate-marquee-reverse {
            animation-play-state: paused;
          }

          /* Responsive animations */
          @media (max-width: 768px) {
            .animate-marquee {
              animation-duration: 10s;
            }
            .animate-marquee-reverse {
              animation-duration: 25s;
            }
          }

          @media (max-width: 640px) {
            .animate-marquee {
              animation-duration: 5s;
            }
            .animate-marquee-reverse {
              animation-duration: 20s;
            }
          }

          /* Reduced motion support */
          @media (prefers-reduced-motion: reduce) {
            .animate-marquee,
            .animate-marquee-reverse {
              animation: none;
            }
          }

          /* Extra small devices */
          @media (max-width: 480px) {
            .xs\\:grid-cols-3 {
              grid-template-columns: repeat(3, 1fr);
            }
          }

          /* Line clamp utility */
          .line-clamp-2 {
            overflow: hidden;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
          }
        `}</style>
      </header>
      
      {/* Header Spacer - This creates space for the fixed header */}
      <div className="h-[180px] md:h-[190px] "></div>
    </>
  );
};
export default Header;