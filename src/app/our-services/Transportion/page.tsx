"use client";
import React from "react";
import Link from "next/link";
import {
  // Clock,
  Shield,
  Truck,
  Sparkles,
  CheckCircle,
  MapPin,
  Phone,
  // Mail,
  ArrowRight,
  Users,
  Award,
  BarChart3,
  Target,
  Ship,
  Warehouse,
} from "lucide-react";
// import Testimonials from "@/app/components/important";
// import Client from "@/app/components/client";
// import Image from "next/image";

const TransportationService: React.FC = () => {
  return (
    <div className="min-h-screen bg-green-50 pb-20 -mt-6">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900 via-emerald-900 to-green-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
        <section className="relative flex items-end overflow-hidden">
          <div className="absolute inset-0 bg-[url('/Assets/trs-group-transportation.png')] bg-cover bg-center bg-no-repeat"></div>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative max-w-6xl p-6">
            <div className="mt-4 inline-flex items-center gap-3 px-6 py-3 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 mb-8">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-white font-medium underline">
                Home / Transportation Services
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl  font-bold leading-tight mb-6">
              Transportation
              <span className="block bg-gradient-to-r from-emerald-300 to-green-300 bg-clip-text text-transparent">
                Services Bangladesh
              </span>
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed mb-8">
              Comprehensive logistics and transportation solutions across
              Bangladesh. From Chittagong Port to Dhaka EPZ, we connect your
              business with reliable, efficient, and cost-effective transport
              services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center bg-emerald-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-emerald-600 transition-all duration-200 shadow-lg shadow-emerald-500/25"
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
                { number: "64", label: "Districts Covered" },
                { number: "500+", label: "Fleet Vehicles" },
                { number: "24/7", label: "Operations" },
                { number: "98.5%", label: "On-Time Delivery" },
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

      {/* Enhanced Service Overview */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl  font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
                Nationwide Transportation Excellence
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                TRS Group Transportation provides comprehensive logistics
                solutions across Bangladesh. From port clearance to last-mile
                delivery, we ensure your goods move seamlessly through
                Bangladeshs unique infrastructure challenges.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                With deep understanding of local regulations, port procedures,
                and distribution networks, we offer tailored transportation
                services for garments, pharmaceuticals, consumer goods, and
                industrial materials.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    icon: Truck,
                    title: "Road Transport",
                    desc: "Nationwide coverage with modern fleet",
                  },
                  {
                    icon: Ship,
                    title: "Port Services",
                    desc: "Chittagong & Mongla port expertise",
                  },
                  {
                    icon: Award,
                    title: "Customs Clearance",
                    desc: "Fast and efficient clearance services",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex flex-col justify-center bg-white p-4 border border-green-300 rounded-xl shadow-xl items-start gap-3"
                  >
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-green-300 shadow-xl">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-6">
                Key Routes & Corridors
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    name: "Dhaka - Chittagong",
                    specialty: "Main Economic Corridor",
                    time: "6-8 Hours",
                  },
                  {
                    name: "Dhaka - Sylhet",
                    specialty: "North-East Connection",
                    time: "4-5 Hours",
                  },
                  {
                    name: "Chittagong Port",
                    specialty: "Import/Export Hub",
                    time: "24/7 Access",
                  },
                  {
                    name: "Mongla Port",
                    specialty: "Western Zone Gateway",
                    time: "8-10 Hours",
                  },
                  {
                    name: "Dhaka - Khulna",
                    specialty: "Southern Route",
                    time: "5-6 Hours",
                  },
                  {
                    name: "EPZ Connectivity",
                    specialty: "Export Processing Zones",
                    time: "Direct Access",
                  },
                ].map((route, index) => (
                  <div
                    key={index}
                    className="flex flex-col justify-center items-center gap-3 p-4 bg-white rounded-xl border border-green-200 shadow-lg hover:border-emerald-300 transition-colors"
                  >
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <Truck className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">
                        {route.name}
                      </div>
                      <div className="text-sm text-slate-600">
                        {route.specialty}
                      </div>
                      <div className="text-xs text-emerald-600 font-medium">
                        {route.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Key Features */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-5xl  font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Transportation Solutions
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive logistics services designed for Bangladeshs unique
              needs
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Truck,
                title: "FTL & LTL Services",
                desc: "Full Truckload and Less Than Truckload services across Bangladesh",
                features: [
                  "Door-to-Door Delivery",
                  "Multiple Pickup Points",
                  "Flexible Scheduling",
                ],
              },
              {
                icon: Ship,
                title: "Port Transportation",
                desc: "Efficient container movement from Chittagong and Mongla ports",
                features: [
                  "Container Stuffing",
                  "Port Clearance",
                  "CY/CFS Operations",
                ],
              },
              {
                icon: Warehouse,
                title: "Warehousing & Distribution",
                desc: "Strategic storage solutions with nationwide distribution",
                features: [
                  "Bonded Warehouses",
                  "Inventory Management",
                  "Just-in-Time",
                ],
              },
              {
                icon: Shield,
                title: "Secure Cargo",
                desc: "GPS tracked vehicles with comprehensive insurance coverage",
                features: [
                  "Real-time Tracking",
                  "Cargo Insurance",
                  "Security Escort",
                ],
              },
              {
                icon: Users,
                title: "Project Cargo",
                desc: "Specialized handling for oversized and heavy equipment",
                features: ["Heavy Lift", "Oversized Cargo", "Special Permits"],
              },
              {
                icon: BarChart3,
                title: "Supply Chain Management",
                desc: "End-to-end logistics and inventory optimization",
                features: [
                  "Vendor Management",
                  "Order Processing",
                  "Reverse Logistics",
                ],
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:border-emerald-200"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-4">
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
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Process Section */}
      <section id="process" className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Our Transportation Process
            </h2>
            <p className="text-lg text-slate-600">
              Streamlined logistics process for efficient cargo movement in
              Bangladesh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Booking & Planning",
                description: "Route optimization and vehicle allocation",
                icon: Phone,
                details: [
                  "Online Booking",
                  "Route Survey",
                  "Vehicle Allocation",
                ],
              },
              {
                step: "2",
                title: "Pickup & Documentation",
                description: "Secure loading with complete documentation",
                icon: Truck,
                details: ["Secure Loading", "Documentation", "Quality Check"],
              },
              {
                step: "3",
                title: "In-Transit Management",
                description: "Real-time tracking and route monitoring",
                icon: Shield,
                details: ["GPS Tracking", "Route Updates", "Safety Checks"],
              },
              {
                step: "4",
                title: "Delivery & Support",
                description: "Timely delivery with proof and support",
                icon: CheckCircle,
                details: [
                  "Scheduled Delivery",
                  "Proof of Delivery",
                  "Customer Feedback",
                ],
              },
            ].map((process, index) => (
              <div
                key={index}
                className="bg-white  text-center groupborder border border-emerald-300  shadow-2xl rounded-2xl px-4 py-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-emerald-200 transition-colors">
                    <process.icon className="w-8 h-8 text-emerald-600" />
                  </div>
                  {/* <div className="absolute -top-2 -right-2 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {process.step}
                  </div> */}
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

      {/* Enhanced Industries Served */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-5xl  font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Industries We Serve in Bangladesh
            </h2>
            <p className="text-lg text-slate-600">
              Specialized transportation solutions for key Bangladeshi
              industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                industry: "RMG & Textiles",
                icon: "👕",
                services: [
                  "Raw Materials",
                  "Finished Goods",
                  "Sample Delivery",
                ],
              },
              {
                industry: "Pharmaceuticals",
                icon: "💊",
                services: [
                  "Medicine Transport",
                  "Cold Chain",
                  "Regulatory Compliance",
                ],
              },
              {
                industry: "Consumer Goods",
                icon: "🛒",
                services: ["Distribution", "Retail Supply", "FMCG Logistics"],
              },
              {
                industry: "Construction",
                icon: "🏗️",
                services: ["Cement", "Steel", "Equipment Transport"],
              },
              {
                industry: "Agriculture",
                icon: "🌾",
                services: ["Fertilizers", "Crops", "Agri-Equipment"],
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-green-300 shadow-xl hover:shadow-lg transition-shadow text-center group"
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
                      <CheckCircle className="w-3 h-3 text-emerald-500" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Coverage */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-5xl  font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Bangladesh Coverage
            </h2>
            <p className="text-lg text-slate-600">
              Extensive network covering all major economic zones and districts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                region: "Dhaka Division",
                districts: [
                  "Dhaka",
                  "Gazipur",
                  "Narayanganj",
                  "Tangail",
                  "Manikganj",
                  "Faridpur",
                  "Kishoreganj",
                  "Madaripur",
                  "Rajbari",
                  "Gopalganj",
                  "Munshiganj",
                  "Shariatpur",
                  "Narsingdi",
                ],
                features: ["Capital Access", "EPZ Connectivity", "Central Hub"],
              },
              {
                region: "Chattogram Division",
                districts: [
                  "Chattogram",
                  "Cox's Bazar",
                  "Comilla",
                  "Noakhali",
                  "Feni",
                  "Brahmanbaria",
                  "Chandpur",
                  "Rangamati",
                  "Khagrachhari",
                  "Bandarban",
                  "Lakshmipur",
                ],
                features: ["Port Access", "Economic Zone", "Coastal Routes"],
              },
              {
                region: "Khulna Division",
                districts: [
                  "Khulna",
                  "Jessore",
                  "Satkhira",
                  "Bagerhat",
                  "Kushtia",
                  "Magura",
                  "Jhenaidah",
                  "Meherpur",
                  "Chuadanga",
                  "Narail",
                ],
                features: ["Mongla Port", "South-West", "Agri-Hub"],
              },
              {
                region: "Sylhet Division",
                districts: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
                features: ["Tea Gardens", "North-East", "Border Trade"],
              },
              {
                region: "Rajshahi Division",
                districts: [
                  "Rajshahi",
                  "Pabna",
                  "Natore",
                  "Sirajganj",
                  "Bogra",
                  "Joypurhat",
                  "Naogaon",
                  "Chapainawabganj",
                ],
                features: [
                  "Agricultural Belt",
                  "Industrial Growth",
                  "North-West Hub",
                ],
              },
              {
                region: "Rangpur Division",
                districts: [
                  "Rangpur",
                  "Dinajpur",
                  "Thakurgaon",
                  "Panchagarh",
                  "Nilphamari",
                  "Kurigram",
                  "Lalmonirhat",
                  "Gaibandha",
                ],
                features: [
                  "Agro Economy",
                  "Border Trade",
                  "Northern Logistics",
                ],
              },
              {
                region: "Barishal Division",
                districts: [
                  "Barishal",
                  "Bhola",
                  "Patuakhali",
                  "Pirojpur",
                  "Jhalokathi",
                  "Barguna",
                ],
                features: ["River Transport", "Fisheries", "Coastal Network"],
              },
              {
                region: "Mymensingh Division",
                districts: ["Mymensingh", "Jamalpur", "Sherpur", "Netrokona"],
                features: ["Agro Industry", "Educational Hub", "Central-North"],
              },
            ].map((region, index) => (
              <div
                key={index}
                className="bg-white shadow-xl rounded-2xl p-6 border border-slate-300 hover:border-emerald-400 transition-colors"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {region.region}
                </h3>
                <div className="space-y-2 mb-4">
                  {region.districts.map((district, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <CheckCircle className="w-3 h-3 text-emerald-500" />
                      {district}
                    </div>
                  ))}
                </div>
                <div className="space-y-1">
                  {region.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="text-xs bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full font-medium inline-block mr-1"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* <Client color="green" /> */}
      {/* Enhanced Why Choose Us */}
      <section className=" px-4">
        <section className="max-w-7xl mx-auto   rounded-4xl shadow-2xl mb-20 py-20 bg-gradient-to-br from-slate-900 to-green-900 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-5xl mx-auto mb-6">
              <h2 className="text-4xl md:text-5xl lg:text-5xl  font-bold text-white  font-serif tracking-wide leading-tight mb-4">
                Why To Choose Us
              </h2>
              <p className="text-xl text-slate-300">
                Local expertise, modern fleet, and unwavering commitment to
                Bangladeshs logistics needs
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Truck,
                  title: "Modern Fleet",
                  desc: "Well-maintained trucks and trailers for all cargo types",
                },
                {
                  icon: Shield,
                  title: "Safety First",
                  desc: "Comprehensive safety protocols and trained drivers",
                },
                {
                  icon: Users,
                  title: "Local Expertise",
                  desc: "Deep understanding of Bangladesh's logistics landscape",
                },
                {
                  icon: Target,
                  title: "Cost Effective",
                  desc: "Competitive pricing with reliable service quality",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="text-center group border-1 border-emerald-300/50 shadow-2xl shadow-emerald-300/20 py-10 px-5 rounded-2xl"
                >
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                    <benefit.icon className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold mt-6 mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center bg-emerald-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-emerald-600 transition-all duration-200 shadow-lg shadow-emerald-500/25"
              >
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </section>

      {/* Enhanced Testimonials */}
      {/* <Testimonials accentColor="green" /> */}
    </div>
  );
};

export default TransportationService;
