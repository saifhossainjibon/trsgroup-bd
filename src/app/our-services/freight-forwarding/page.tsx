// "use client";
// import React from "react";
// import Link from "next/link";
// import {
//   Globe,
//   // Clock,
//   Shield,
//   Sparkles,
//   CheckCircle,
//   // MapPin,
//   Phone,
//   // Mail,
//   ArrowRight,
//   Users,
//   Target,
//   Ship,
//   Plane,
//   Container,
//   FileText,
//   Warehouse,
// } from "lucide-react";
// // import Image from "next/image";

// const FreightForwardingService: React.FC = () => {
//   return (
//     <div className="min-h-screen bg-white">
//       {/* Enhanced Hero Section */}
//       <section className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800 text-white overflow-hidden">
//         <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
//         <section className="p-8 pt-45 relative flex items-end overflow-hidden">
//           <div className="absolute inset-0 bg-[url('/Assets/trs-group-fright-forward.png')] bg-cover bg-center bg-no-repeat"></div>
//           <div className="absolute inset-0 bg-black/40"></div>
//           <div className="relative max-w-6xl p-6">
//             <div className="inline-flex items-center gap-3 px-6 py-3 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 mb-8">
//               <Sparkles className="w-5 h-5 text-amber-400" />
//               <span className="text-white font-medium underline">
//                 Home / Freight Forwarding Services
//               </span>
//             </div>
//             <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
//               Freight Forwarding
//               <span className="block bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">
//                 & Logistics
//               </span>
//             </h1>
//             <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed mb-8">
//               End-to-end freight forwarding solutions from Bangladesh to global destinations. 
//               Expert customs clearance, multimodal transport, and supply chain management for seamless international trade.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4">
//               <Link
//                 href="/contact"
//                 className="inline-flex items-center justify-center bg-blue-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-600 transition-all duration-200 shadow-lg shadow-blue-500/25"
//               >
//                 Get Freight Quote
//                 <ArrowRight className="ml-2 w-5 h-5" />
//               </Link>
//               <Link
//                 href="#process"
//                 className="inline-flex items-center justify-center border border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
//               >
//                 Our Services
//               </Link>
//             </div>
//           </div>
//         </section>

//         {/* Stats Bar */}
//         <div className="relative bg-white/10 backdrop-blur-md border-t border-white/20">
//           <div className="container mx-auto px-4 md:px-6">
//             <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-8">
//               {[
//                 { number: "50+", label: "Countries Served" },
//                 { number: "10K+", label: "Annual Shipments" },
//                 { number: "99.7%", label: "Customs Clearance Success" },
//                 { number: "24/7", label: "Cargo Tracking" },
//               ].map((stat, index) => (
//                 <div key={index} className="text-center">
//                   <div className="text-2xl md:text-3xl font-bold text-white">
//                     {stat.number}
//                   </div>
//                   <div className="text-sm text-slate-300 mt-1">
//                     {stat.label}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Service Overview */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//             <div>
//               <h2 className="text-4xl font-bold text-slate-900 mb-6">
//                 Global Freight Forwarding Excellence
//               </h2>
//               <p className="text-lg text-slate-600 leading-relaxed mb-8">
//                 TRS Freight Forwarding provides comprehensive logistics solutions connecting 
//                 Bangladesh to the world. We specialize in air freight, sea freight, and multimodal 
//                 transport with expert customs brokerage and documentation services.
//               </p>
//               <p className="text-lg text-slate-600 leading-relaxed mb-8">
//                 With strategic partnerships with major airlines and shipping lines, we offer 
//                 competitive rates and reliable schedules for your import-export needs from 
//                 Chittagong, Mongla, and Hazrat Shahjalal International Airport.
//               </p>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//                 {[
//                   {
//                     icon: Ship,
//                     title: "Sea Freight",
//                     desc: "FCL & LCL services worldwide",
//                   },
//                   {
//                     icon: Plane,
//                     title: "Air Freight",
//                     desc: "Express and consolidated air cargo",
//                   },
//                   {
//                     icon: Plane,
//                     title: "Customs Clearance",
//                     desc: "Expert brokerage and documentation",
//                   },
//                 ].map((feature, index) => (
//                   <div key={index} className="flex items-start gap-3">
//                     <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
//                       <feature.icon className="w-5 h-5 text-blue-600" />
//                     </div>
//                     <div>
//                       <h3 className="font-semibold text-slate-900">
//                         {feature.title}
//                       </h3>
//                       <p className="text-sm text-slate-600 mt-1">
//                         {feature.desc}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
//               <h3 className="text-2xl font-bold text-slate-900 mb-6">
//                 Key Trade Lanes
//               </h3>
//               <div className="grid grid-cols-2 gap-4">
//                 {[
//                   { name: "Bangladesh - Europe", specialty: "Main Export Route", transit: "18-25 Days" },
//                   { name: "Bangladesh - USA", specialty: "RMG & Textiles", transit: "20-28 Days" },
//                   { name: "Bangladesh - Middle East", specialty: "Consumer Goods", transit: "7-12 Days" },
//                   { name: "Bangladesh - Far East", specialty: "Raw Materials", transit: "10-15 Days" },
//                   { name: "Intra-Asia", specialty: "Regional Trade", transit: "5-10 Days" },
//                   { name: "Australia Route", specialty: "Specialized Cargo", transit: "15-20 Days" },
//                 ].map((route, index) => (
//                   <div
//                     key={index}
//                     className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 hover:border-blue-300 transition-colors"
//                   >
//                     <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                       <Globe className="w-6 h-6 text-blue-600" />
//                     </div>
//                     <div>
//                       <div className="font-semibold text-slate-900">
//                         {route.name}
//                       </div>
//                       <div className="text-sm text-slate-600">
//                         {route.specialty}
//                       </div>
//                       <div className="text-xs text-blue-600 font-medium">
//                         {route.transit}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Key Features */}
//       <section className="py-20 bg-slate-50">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="text-center max-w-3xl mx-auto mb-16">
//             <h2 className="text-4xl font-bold text-slate-900 mb-4">
//               Freight Forwarding Services
//             </h2>
//             <p className="text-lg text-slate-600">
//               Comprehensive logistics solutions for international trade from Bangladesh
//             </p>
//           </div>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//             {[
//               {
//                 icon: Ship,
//                 title: "Sea Freight",
//                 desc: "Full Container Load (FCL) and Less than Container Load (LCL) services",
//                 features: [
//                   "Port-to-Port & Door-to-Door",
//                   "Container Stuffing",
//                   "Bill of Lading",
//                 ],
//               },
//               {
//                 icon: Plane,
//                 title: "Air Freight",
//                 desc: "Express and economy air cargo services with airline partnerships",
//                 features: [
//                   "Airway Bill Processing",
//                   "Consolidation Services",
//                   "Airport Handling",
//                 ],
//               },
//               {
//                 icon: Plane,
//                 title: "Customs Brokerage",
//                 desc: "Expert customs clearance and regulatory compliance services",
//                 features: ["Import/Export Documentation", "Customs Valuation", "Duty Optimization"],
//               },
//               {
//                 icon: Container,
//                 title: "Project Cargo",
//                 desc: "Specialized handling for oversized and heavy equipment",
//                 features: ["Heavy Lift", "Oversized Cargo", "Special Permits"],
//               },
//               {
//                 icon: Warehouse,
//                 title: "Warehousing & CFS",
//                 desc: "Bonded warehousing and container freight station services",
//                 features: ["Bonded Storage", "CFS Operations", "Inventory Management"],
//               },
//               {
//                 icon: FileText,
//                 title: "Trade Compliance",
//                 desc: "Documentation and compliance management for international trade",
//                 features: ["Export Documentation", "Import Regulations", "Certificate of Origin"],
//               },
//             ].map((feature, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:border-blue-200"
//               >
//                 <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-4">
//                   <feature.icon className="w-6 h-6 text-white" />
//                 </div>
//                 <h3 className="text-xl font-bold text-slate-900 mb-3">
//                   {feature.title}
//                 </h3>
//                 <p className="text-slate-600 mb-4">{feature.desc}</p>
//                 <ul className="space-y-2">
//                   {feature.features.map((item, idx) => (
//                     <li
//                       key={idx}
//                       className="flex items-center gap-2 text-sm text-slate-700"
//                     >
//                       <CheckCircle className="w-4 h-4 text-blue-500" />
//                       {item}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Process Section */}
//       <section id="process" className="py-20 bg-white">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="text-center max-w-3xl mx-auto mb-16">
//             <h2 className="text-4xl font-bold text-slate-900 mb-4">
//               Freight Forwarding Process
//             </h2>
//             <p className="text-lg text-slate-600">
//               Streamlined process for efficient international cargo movement
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {[
//               {
//                 step: "1",
//                 title: "Consultation & Booking",
//                 description: "Cargo assessment and shipping mode selection",
//                 icon: Phone,
//                 details: ["Cargo Assessment", "Route Planning", "Carrier Selection"],
//               },
//               {
//                 step: "2",
//                 title: "Documentation & Customs",
//                 description: "Complete export documentation and customs clearance",
//                 icon: FileText,
//                 details: ["Export Documentation", "Customs Clearance", "Regulatory Compliance"],
//               },
//               {
//                 step: "3",
//                 title: "Cargo Handling & Transport",
//                 description: "Secure loading and multimodal transportation",
//                 icon: Ship,
//                 details: ["Container Stuffing", "Port Handling", "Multimodal Transport"],
//               },
//               {
//                 step: "4",
//                 title: "Tracking & Delivery",
//                 description: "Real-time tracking and final destination delivery",
//                 icon: CheckCircle,
//                 details: ["Real-time Tracking", "Destination Clearance", "Proof of Delivery"],
//               },
//             ].map((process, index) => (
//               <div key={index} className="text-center group  border border-blue-300 shadow-blue-300/30 shadow-2xl rounded-2xl px-4 py-6 hover:shadow-lg transition-all duration-300">
//                 <div className="relative mb-6">
//                   <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-blue-200 transition-colors">
//                     <process.icon className="w-8 h-8 text-blue-600" />
//                   </div>
//                   {/* <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
//                     {process.step}
//                   </div> */}
//                 </div>
//                 <h3 className="text-xl font-bold text-slate-900 mb-3">
//                   {process.title}
//                 </h3>
//                 <p className="text-slate-600 mb-4">{process.description}</p>
//                 <ul className="space-y-1">
//                   {process.details.map((detail, idx) => (
//                     <li key={idx} className="text-sm text-slate-500">
//                       {detail}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Industries Served */}
//       <section className="py-20 bg-slate-50">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="text-center max-w-3xl mx-auto mb-16">
//             <h2 className="text-4xl font-bold text-slate-900 mb-4">
//               Industries We Serve
//             </h2>
//             <p className="text-lg text-slate-600">
//               Specialized freight solutions for key export-import industries in Bangladesh
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
//             {[
//               {
//                 industry: "RMG & Textiles",
//                 icon: "👕",
//                 services: ["Fabric Imports", "Garment Exports", "Sample Shipping"],
//               },
//               {
//                 industry: "Pharmaceuticals",
//                 icon: "💊",
//                 services: ["API Imports", "Medicine Exports", "Cold Chain"],
//               },
//               {
//                 industry: "Leather Goods",
//                 icon: "👞",
//                 services: ["Raw Material", "Finished Products", "Compliance"],
//               },
//               {
//                 industry: "Agriculture",
//                 icon: "🌾",
//                 services: ["Fertilizer Imports", "Crop Exports", "Agri-Machinery"],
//               },
//               {
//                 industry: "Electronics",
//                 icon: "📱",
//                 services: ["Component Imports", "Device Exports", "Sensitive Cargo"],
//               },
//             ].map((item, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow text-center group"
//               >
//                 <div className="text-3xl mb-4">{item.icon}</div>
//                 <h3 className="font-semibold text-slate-900 mb-4">
//                   {item.industry}
//                 </h3>
//                 <ul className="space-y-2">
//                   {item.services.map((service, idx) => (
//                     <li
//                       key={idx}
//                       className="text-sm text-slate-600 flex items-center justify-center gap-2"
//                     >
//                       <CheckCircle className="w-3 h-3 text-blue-500" />
//                       {service}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Service Coverage */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="text-center max-w-3xl mx-auto mb-16">
//             <h2 className="text-4xl font-bold text-slate-900 mb-4">
//               Global Network Coverage
//             </h2>
//             <p className="text-lg text-slate-600">
//               Extensive international network with strategic partners worldwide
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {[
//               {
//                 region: "Europe",
//                 countries: ["UK", "Germany", "France", "Italy", "Spain", "Netherlands"],
//                 services: ["FCL/LCL", "Air Freight", "Customs Clearance"],
//               },
//               {
//                 region: "North America",
//                 countries: ["USA", "Canada", "Mexico"],
//                 services: ["Port Services", "Inland Transport", "Distribution"],
//               },
//               {
//                 region: "Middle East",
//                 countries: ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman"],
//                 services: ["Express Services", "Project Cargo", "Logistics"],
//               },
//               {
//                 region: "Asia Pacific",
//                 countries: ["China", "Singapore", "Japan", "Korea", "Australia"],
//                 services: ["Regional Hub", "Transshipment", "Intra-Asia"],
//               },
//             ].map((region, index) => (
//               <div
//                 key={index}
//                 className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-blue-300 transition-colors"
//               >
//                 <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
//                   <Globe className="w-6 h-6 text-blue-600" />
//                 </div>
//                 <h3 className="text-xl font-bold text-slate-900 mb-3">
//                   {region.region}
//                 </h3>
//                 <div className="space-y-2 mb-4">
//                   {region.countries.map((country, idx) => (
//                     <div
//                       key={idx}
//                       className="flex items-center gap-2 text-sm text-slate-600"
//                     >
//                       <CheckCircle className="w-3 h-3 text-blue-500" />
//                       {country}
//                     </div>
//                   ))}
//                 </div>
//                 <div className="space-y-1">
//                   {region.services.map((service, idx) => (
//                     <div key={idx} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium inline-block mr-1 mb-1">
//                       {service}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Shipping Partners */}
//       <section className="py-20 bg-slate-50">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="text-center max-w-3xl mx-auto mb-16">
//             <h2 className="text-4xl font-bold text-slate-900 mb-4">
//               Our Shipping Partners
//             </h2>
//             <p className="text-lg text-slate-600">
//               Strategic partnerships with leading global carriers and airlines
//             </p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
//             {[
//               { name: "Maersk", type: "Shipping Line" },
//               { name: "MSC", type: "Shipping Line" },
//               { name: "CMA CGM", type: "Shipping Line" },
//               { name: "COSCO", type: "Shipping Line" },
//               { name: "Emirates", type: "Airline" },
//               { name: "Qatar Airways", type: "Airline" },
//               { name: "Singapore Airlines", type: "Airline" },
//               { name: "Turkish Cargo", type: "Airline" },
//               { name: "DHL Global", type: "Logistics" },
//               { name: "FedEx", type: "Express" },
//               { name: "UPS", type: "Logistics" },
//               { name: "DB Schenker", type: "Logistics" },
//             ].map((partner, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow text-center group hover:border-blue-300"
//               >
//                 <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
//                   <Container className="w-8 h-8 text-blue-600" />
//                 </div>
//                 <h3 className="font-semibold text-slate-900 mb-2">
//                   {partner.name}
//                 </h3>
//                 <div className="text-xs text-blue-600 font-medium">
//                   {partner.type}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Why Choose Us */}
//       <section className="max-w-7xl mx-auto p-15 rounded-4xl shadow-2xl mb-20 py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="text-center max-w-5xl mx-auto mb-6">
//             <h2 className="text-4xl font-bold mb-4">Why To Choose Us</h2>
//             <p className="text-xl text-slate-300">
//               Global expertise, local knowledge, and unwavering commitment to your supply chain success
//             </p>
//           </div>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
//             {[
//               {
//                 icon: Globe,
//                 title: "Global Network",
//                 desc: "Strategic partnerships with carriers worldwide",
//               },
//               {
//                 icon: Shield,
//                 title: "Compliance Experts",
//                 desc: "Deep knowledge of international trade regulations",
//               },
//               {
//                 icon: Users,
//                 title: "Dedicated Team",
//                 desc: "Experienced professionals managing your shipments",
//               },
//               {
//                 icon: Target,
//                 title: "Cost Optimization",
//                 desc: "Competitive rates with reliable service quality",
//               },
//             ].map((benefit, index) => (
//               <div key={index} className="text-center group border-1 border-blue-300/50 shadow-2xl shadow-blue-300/20 py-10 px-5 rounded-2xl">
//                 <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
//                   <benefit.icon className="w-8 h-8 text-blue-400" />
//                 </div>
//                 <h3 className="text-xl font-bold mt-6 mb-4">{benefit.title}</h3>
//                 <p className="text-slate-300 text-sm leading-relaxed">
//                   {benefit.desc}
//                 </p>
//               </div>
//             ))}
//           </div>

//           <div className="text-center mt-12">
//             <Link
//               href="/contact"
//               className="inline-flex items-center justify-center bg-blue-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-600 transition-all duration-200 shadow-lg shadow-blue-500/25"
//             >
//               Get Freight Quote
//               <ArrowRight className="ml-2 w-5 h-5" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Testimonials */}
//       <section className="py-20 bg-slate-50">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="text-center max-w-3xl mx-auto mb-16">
//             <h2 className="text-4xl font-bold text-slate-900 mb-4">
//               Client Success Stories
//             </h2>
//             <p className="text-lg text-slate-600">
//               Trusted by leading exporters and importers in Bangladesh for reliable freight services
//             </p>
//           </div>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//             {[
//               {
//                 quote:
//                   "TRS Freight has been our logistics partner for 8 years. Their expertise in customs clearance and documentation has streamlined our export process significantly.",
//                 author: "Textile Exporters Ltd.",
//                 role: "Export Manager",
//                 rating: 5,
//               },
//               {
//                 quote:
//                   "The team's knowledge of international shipping regulations and their global network ensures our pharmaceutical products reach worldwide markets efficiently.",
//                 author: "Pharma Global Inc.",
//                 role: "Supply Chain Director",
//                 rating: 5,
//               },
//               {
//                 quote:
//                   "Outstanding service! Their real-time tracking and proactive communication give us complete visibility and peace of mind for our international shipments.",
//                 author: "Electronics Manufacturers",
//                 role: "Logistics Head",
//                 rating: 5,
//               },
//             ].map((testimonial, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow"
//               >
//                 <div className="flex items-center gap-1 mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <Star
//                       key={i}
//                       className="w-4 h-4 text-amber-400 fill-current"
//                     />
//                   ))}
//                 </div>
//                 <div className="text-blue-400 text-2xl mb-4">&quot;</div>
//                 <p className="text-slate-700 leading-relaxed mb-6">
//                   {testimonial.quote}
//                 </p>
//                 <div className="border-t border-slate-200 pt-4">
//                   <div className="font-semibold text-slate-900">
//                     {testimonial.author}
//                   </div>
//                   <div className="text-sm text-slate-600">
//                     {testimonial.role}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Enhanced Contact Form */}
//       {/* <section className="py-20 bg-white">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
//             <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
//               <h3 className="text-3xl font-bold mb-6">Get Your Freight Quote</h3>
//               <p className="text-blue-100 mb-8 text-lg">
//                 Need reliable freight forwarding from Bangladesh? Contact us for competitive rates and comprehensive logistics solutions.
//               </p>

//               <div className="space-y-6">
//                 <div className="flex items-start gap-4">
//                   <MapPin className="w-6 h-6 text-blue-300 mt-1" />
//                   <div>
//                     <div className="font-semibold">Head Office</div>
//                     <div className="text-blue-100">
//                       Port Link Road, Chittagong 4100, Bangladesh
//                     </div>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-4">
//                   <Phone className="w-6 h-6 text-blue-300" />
//                   <div>
//                     <div className="font-semibold">Freight Hotline</div>
//                     <div className="text-blue-100">+880 1234-567890</div>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-4">
//                   <Mail className="w-6 h-6 text-blue-300" />
//                   <div>
//                     <div className="font-semibold">Email</div>
//                     <div className="text-blue-100">freight@trsglobal.com</div>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-4">
//                   <Clock className="w-6 h-6 text-blue-300" />
//                   <div>
//                     <div className="font-semibold">Operations</div>
//                     <div className="text-blue-100">24/7 Cargo Monitoring</div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
//               <h4 className="text-2xl font-bold text-slate-900 mb-2">
//                 Request Freight Quote
//               </h4>
//               <p className="text-slate-600 mb-6">
//                 Fill out the form below and our freight experts will contact you with the best shipping solutions.
//               </p>

//               <form className="space-y-4">
//                 <div className="grid grid-cols-1 gap-4">
//                   <input
//                     type="text"
//                     placeholder="Company Name"
//                     className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                   />
//                   <input
//                     type="email"
//                     placeholder="Email Address"
//                     className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                   />
//                   <input
//                     type="tel"
//                     placeholder="Phone Number"
//                     className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                   />
//                   <div className="grid grid-cols-2 gap-4">
//                     <input
//                       type="text"
//                       placeholder="Origin"
//                       className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                     />
//                     <input
//                       type="text"
//                       placeholder="Destination"
//                       className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                     />
//                   </div>
//                   <select className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
//                     <option>Select Shipping Mode</option>
//                     <option>Sea Freight - FCL</option>
//                     <option>Sea Freight - LCL</option>
//                     <option>Air Freight</option>
//                     <option>Multimodal</option>
//                     <option>Project Cargo</option>
//                   </select>
//                   <textarea
//                     placeholder="Cargo Details (weight, dimensions, commodity type, special requirements)"
//                     rows={4}
//                     className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
//                   ></textarea>
//                 </div>
//                 <button
//                   type="submit"
//                   className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   Get Freight Quote
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section> */}
//     </div>
//   );
// };

// // Star icon component for ratings
// const Star = ({ className }: { className?: string }) => (
//   <svg className={className} viewBox="0 0 20 20" fill="currentColor">
//     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//   </svg>
// );

// export default FreightForwardingService;



"use client";
import React from "react";
import Link from "next/link";
import {
  Globe,
  Shield,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Users,
  Target,
  Ship,
  Plane,
  Container,
  FileText,
  Warehouse,
  Phone
} from "lucide-react";
// import Client from "@/app/components/client";
// import Testimonials from "@/app/components/important";

const FreightForwardingService: React.FC = () => {
  return (
    <div className="min-h-screen bg-blue-50 -mt-6 ">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
        <section className=" relative flex items-end overflow-hidden">
          <div className="absolute inset-0 bg-[url('/Assets/trs-group-fright-forward.png')] bg-cover bg-center bg-no-repeat"></div>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative max-w-6xl p-6">
            <div className="mt-4 inline-flex items-center gap-3 px-6 py-3 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 mb-8">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-white font-medium underline">
                Home / Freight Forwarding Services
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Freight Forwarding
              <span className="block bg-gradient-to-r from-blue-300 to-sky-300 bg-clip-text text-transparent">
                & Logistics
              </span>
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed mb-8">
              End-to-end freight forwarding solutions from Bangladesh to global destinations. 
              Expert customs clearance, multimodal transport, and supply chain management for seamless international trade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-blue-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-600 transition-all duration-200 shadow-lg shadow-blue-500/25"
              >
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="#process"
                className="inline-flex items-center justify-center border border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
              >
                Our Process
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <div className="relative bg-white/10 backdrop-blur-md border-t border-white/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-8">
              {[
                { number: "50+", label: "Countries Served" },
                { number: "10K+", label: "Annual Shipments" },
                { number: "99.7%", label: "Successful Customs Clearance" },
                { number: "24/7", label: "Cargo Tracking" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white">
                    {stat.number}
                  </div>
                  <div className="text-sm text-slate-300 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl  font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
                Global Freight Forwarding Excellence
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                TRS Freight Forwarding provides comprehensive logistics solutions connecting 
                Bangladesh to the world. We specialize in air freight, sea freight, and multimodal 
                transport with expert customs clearance and documentation services.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                With strategic partnerships with major airlines and shipping lines, we offer 
                competitive rates and reliable schedules for your import-export needs from 
                Chittagong, Mongla, and Hazrat Shahjalal International Airport.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    icon: Ship,
                    title: "Sea Freight",
                    desc: "FCL & LCL services worldwide",
                  },
                  {
                    icon: Plane,
                    title: "Air Freight",
                    desc: "Express and consolidated air cargo",
                  },
                  {
                    icon: Plane,
                    title: "Customs Clearance",
                    desc: "Expert brokerage and documentation",
                  },
                ].map((feature, index) => (
<div
  key={index}
  className="flex flex-col items-start gap-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-sky-200"
>
  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-sky-500 rounded-xl flex items-center justify-center flex-shrink-0">
    <feature.icon className="w-6 h-6 text-white" />
  </div>
  <div>
    <h3 className="font-semibold text-slate-900 text-lg mb-1">
      {feature.title}
    </h3>
    <p className="text-sm text-slate-600">
      {feature.desc}
    </p>
  </div>
</div>

                ))}
              </div>
            </div>

<section className="w-full  bg-sky-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="bg-white rounded-2xl p-4 sm:p-6 lg:p-8 border border-blue-400 shadow-md hover:shadow-lg transition-all w-full">
      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-6 text-center lg:text-left">
        Key Trade Lanes
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-4 sm:gap-6">
        {[
          { name: "Bangladesh - Europe", specialty: "Main Export Route", transit: "Approx. 18–25 Days" },
          { name: "Bangladesh - USA", specialty: "RMG & Textiles", transit: "Approx. 20–28 Days" },
          { name: "Bangladesh - Middle East", specialty: "Consumer Goods", transit: "Approx. 7–12 Days" },
          { name: "Bangladesh - Far East", specialty: "Raw Materials", transit: "Approx. 10–15 Days" },
          { name: "Intra-Asia", specialty: "Regional Trade", transit: "Approx. 5–10 Days" },
          { name: "Australia Route", specialty: "Specialized Cargo", transit: "Approx. 15–20 Days" },
        ].map((route, index) => (
          <div
            key={index}
            className="flex items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-sky-50 rounded-xl border border-blue-400 hover:border-blue-400 hover:bg-white hover:shadow-md transition-all duration-300"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>

            <div className="space-y-1">
              <div className="font-semibold text-slate-900 text-sm sm:text-base md:text-lg">
                {route.name}
              </div>
              <div className="text-xs sm:text-sm text-slate-600">
                {route.specialty}
              </div>
              <div className="text-xs sm:text-sm text-blue-600 font-medium">
                {route.transit}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

          </div>
        </div>
      </section>

      {/* Key Services */}
      <section className="pb-20 bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl  font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Freight Forwarding Services
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive logistics solutions for international trade from Bangladesh
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Ship,
                title: "Sea Freight",
                desc: "FCL & LCL services with door-to-door options",
                features: [
                  "Port-to-Port & Door-to-Door",
                  "Container Stuffing",
                  "Bill of Lading",
                ],
              },
              {
                icon: Plane,
                title: "Air Freight",
                desc: "Express and economy air cargo services",
                features: [
                  "Airway Bill Processing",
                  "Consolidation Services",
                  "Airport Handling",
                ],
              },
              {
                icon: Plane,
                title: "Customs Brokerage",
                desc: "Expert customs clearance for import/export",
                features: ["Documentation", "Customs Valuation", "Duty Optimization"],
              },
              {
                icon: Container,
                title: "Project Cargo",
                desc: "Handling of oversized and heavy equipment",
                features: ["Heavy Lift", "Oversized Cargo", "Special Permits"],
              },
              {
                icon: Warehouse,
                title: "Warehousing & CFS",
                desc: "Bonded storage and container freight station services",
                features: ["Bonded Storage", "CFS Operations", "Inventory Management"],
              },
              {
                icon: FileText,
                title: "Trade Compliance",
                desc: "Documentation & compliance management",
                features: ["Export Documentation", "Import Regulations", "Certificate of Origin"],
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-sky-100 group hover:border-blue-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-sky-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 mb-4">{feature.desc}</p>
                <ul className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle className="w-4 h-4 text-blue-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl  font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Freight Forwarding Process
            </h2>
            <p className="text-lg text-slate-600">
              Streamlined process for efficient international cargo movement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Consultation & Booking",
                description: "Cargo assessment and shipping mode selection",
                icon: Phone,
                details: ["Cargo Assessment", "Route Planning", "Carrier Selection"],
              },
              {
                step: "2",
                title: "Documentation & Customs",
                description: "Complete export documentation and customs clearance",
                icon: FileText,
                details: ["Export Documentation", "Customs Clearance", "Regulatory Compliance"],
              },
              {
                step: "3",
                title: "Cargo Handling & Transport",
                description: "Secure loading and multimodal transportation",
                icon: Ship,
                details: ["Container Stuffing", "Port Handling", "Multimodal Transport"],
              },
              {
                step: "4",
                title: "Tracking & Delivery",
                description: "Real-time tracking and final destination delivery",
                icon: CheckCircle,
                details: ["Real-time Tracking", "Destination Clearance", "Proof of Delivery"],
              },
            ].map((process, index) => (
              <div key={index} className="bg-white text-center group border border-blue-300 shadow-blue-300/30 shadow-2xl rounded-2xl px-4 py-6 hover:shadow-lg transition-all duration-300">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-blue-200 transition-colors">
                    <process.icon className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {process.title}
                </h3>
                <p className="text-slate-600 mb-4">{process.description}</p>
                <ul className="space-y-1">
                  {process.details.map((detail, idx) => (
                    <li key={idx} className="text-sm text-slate-500">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl  font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg text-slate-600">
              Specialized freight solutions for key export-import industries in Bangladesh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                industry: "RMG & Textiles",
                icon: "👕",
                services: ["Fabric Imports", "Garment Exports", "Sample & Cargo Shipment"],
              },
              {
                industry: "Pharmaceuticals",
                icon: "💊",
                services: ["API Imports", "Medicine Exports", "Cold Chain"],
              },
              {
                industry: "Leather Goods",
                icon: "👞",
                services: ["Raw Material", "Finished Products", "Compliance"],
              },
              {
                industry: "Agriculture",
                icon: "🌾",
                services: ["Fertilizer Imports", "Crop Exports", "Agri-Machinery"],
              },
              {
                industry: "Electronics",
                icon: "📱",
                services: ["Component Imports", "Device Exports", "Sensitive Cargo"],
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-sky-200 hover:shadow-lg transition-shadow text-center group"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-4">
                  {item.industry}
                </h3>
                <ul className="space-y-2">
                  {item.services.map((service, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-slate-600 flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-3 h-3 text-blue-500" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
{/* <Testimonials accentColor="blue"/> */}
      {/* Global Network */}
      {/* <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl  font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Global Network Coverage
            </h2>
            <p className="text-lg text-slate-600">
              Extensive international network with strategic partners worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                region: "Europe",
                countries: ["UK", "Germany", "France", "Italy", "Spain", "Netherlands"],
                services: ["FCL/LCL", "Air Freight", "Customs Clearance"],
              },
              {
                region: "North America",
                countries: ["USA", "Canada", "Mexico"],
                services: ["Port Services", "Inland Transport", "Distribution"],
              },
              {
                region: "Middle East",
                countries: ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman"],
                services: ["Express Services", "Project Cargo", "Logistics"],
              },
              {
                region: "Asia Pacific",
                countries: ["China", "Singapore", "Japan", "Korea", "Australia"],
                services: ["Regional Hub", "Transshipment", "Intra-Asia"],
              },
            ].map((region, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-sky-200 hover:border-blue-400 transition-colors"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {region.region}
                </h3>
                <div className="space-y-2 mb-4">
                  {region.countries.map((country, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <CheckCircle className="w-3 h-3 text-blue-500" />
                      {country}
                    </div>
                  ))}
                </div>
                <div className="space-y-1">
                  {region.services.map((service, idx) => (
                    <div key={idx} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium inline-block mr-1 mb-1">
                      {service}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Why Choose Us */}
      <section className="px-4">
      <section className="max-w-7xl mx-auto  rounded-4xl shadow-2xl mb-20 py-20 bg-gradient-to-br from-sky-900 to-blue-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto mb-6">
            <h2 className="text-5xl  font-bold text-white font-serif tracking-wide leading-tight mb-4">Why To Choose Us</h2>
            <p className="text-xl text-slate-300">
              Global expertise, local knowledge, and unwavering commitment to your supply chain success
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Globe,
                title: "Global Network",
                desc: "Strategic partnerships with carriers worldwide",
              },
              {
                icon: Shield,
                title: "Compliance Experts",
                desc: "Deep knowledge of international trade regulations",
              },
              {
                icon: Users,
                title: "Dedicated Team",
                desc: "Experienced professionals managing your shipments",
              },
              {
                icon: Target,
                title: "Cost Optimization",
                desc: "Competitive rates with reliable service quality",
              },
            ].map((benefit, index) => (
              <div key={index} className="text-center group border-1 border-blue-300/50 shadow-2xl shadow-blue-300/20 py-10 px-5 rounded-2xl">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                  <benefit.icon className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold mt-6 mb-4">{benefit.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center bg-blue-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-600 transition-all duration-200 shadow-lg shadow-blue-500/25"
            >
              Contact Us
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
      </section>


      {/* <Client color="blue"/> */}
    </div>
  );
};



export default FreightForwardingService;
