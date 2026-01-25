"use client";
import React from "react";
import Link from "next/link";
import {
  Clock,
  Shield,
  Truck,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Users,
  Target,
  FileText,
  ClipboardList,
  Search,
  Plane,
  Ship,
  Building,
  Landmark,
} from "lucide-react";
// import Testimonials from "@/app/components/important";
// import Client from "@/app/components/client";
// import Image from "next/image";

const CustomsClearingForwarding: React.FC = () => {
  return (
    <div className="min-h-screen bg-green-50 -mt-6">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900 via-emerald-900 to-green-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
        <section className="p-8  relative flex items-end overflow-hidden">
          <div className="absolute inset-0 bg-[url('/Assets/trs-group-custom-clearance.png')] bg-cover bg-[position:65%_70%] bg-no-repeat"></div>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative max-w-6xl p-6">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 mb-8">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-white font-medium underline">
                Home / Customs Clearing & Forwarding
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Bangladeshi Customs
              <span className="block bg-gradient-to-r from-emerald-300 to-green-300 bg-clip-text text-transparent">
                Clearing & Forwarding
              </span>
            </h1>
            <p className="text-xl text-white max-w-4xl mx-auto leading-relaxed mb-8">
              Expert customs brokerage and freight forwarding services for
              Bangladesh. Navigate complex customs regulations with our
              experienced team handling documentation, compliance, and logistics
              at all Bangladeshi ports.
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
                { number: "10,000+", label: "Customs Entries Cleared" },
                { number: "15+", label: "Years in Bangladesh" },
                { number: "99%", label: "Compliance Rate" },
                { number: "All Ports", label: "Nationwide Coverage" },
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
              <h2 className="text-4xl  font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
                Expert Bangladeshi Customs Solutions
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Our Customs Clearing & Forwarding services specialize in
                Bangladeshi customs procedures. We handle complex documentation,
                NBR compliance, and customs clearance at all major ports
                including Chittagong, Dhaka, and Mongla.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                With deep expertise in Bangladesh Customs Act and NBR
                regulations, TRS provides comprehensive solutions that minimize
                delays, reduce costs, and ensure full compliance with
                Bangladeshi trade laws.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    icon: FileText,
                    title: "Customs Documentation",
                    desc: "Complete Bill of Entry and customs forms",
                  },
                  {
                    icon: Shield,
                    title: "NBR Compliance",
                    desc: "Full compliance with Bangladesh regulations",
                  },
                  {
                    icon: Clock,
                    title: "Fast Clearance",
                    desc: "Quick processing at Bangladeshi ports",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-start gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 text-lg">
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

            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-2xl">
              <h3 className="text-2xl  font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
                Bangladesh Ports Coverage
              </h3>
              <div className="grid grid-cols-2 gap-4 ">
                {[
                  {
                    name: "Chittagong Port",
                    specialty: "Main Seaport",
                    icon: Ship,
                  },
                  {
                    name: "Dhaka Customs",
                    specialty: "Air & Land",
                    icon: Plane,
                  },
                  {
                    name: "Mongla Port",
                    specialty: "Second Seaport",
                    icon: Ship,
                  },
                  {
                    name: "Benapole Land",
                    specialty: "India Border",
                    icon: Truck,
                  },
                  { name: "HSIA Dhaka", specialty: "Air Cargo", icon: Plane },
                  {
                    name: "Chattogram Customs",
                    specialty: "Customs House",
                    icon: Building,
                  },
                ].map((port, index) => (
                  <div
                    key={index}
                    className="shadow-lg flex flex-col items-center gap-3 p-4 bg-green-50 rounded-xl border border-slate-200 hover:border-emerald-300 transition-colors"
                  >
                    <div className="w-12 h-12 bg-green-700 rounded-lg flex items-center justify-center">
                      <port.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-slate-900">
                        {port.name}
                      </div>
                      <div className="text-sm text-slate-600">
                        {port.specialty}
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
          <div className="text-center max-w-7xl mx-auto mb-16">
            <h2 className="text-4xl  font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Comprehensive Bangladeshi Customs Solutions
            </h2>
            <p className="text-lg text-slate-600">
              End-to-end customs and forwarding services for seamless trade in
              Bangladesh
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: FileText,
                title: "Customs Documentation",
                desc: "Complete preparation and submission of Bangladesh customs documents",
                features: [
                  "Bill of Entry Preparation",
                  "Commercial Invoice",
                  "Packing List",
                ],
              },
              {
                icon: Search,
                title: "Customs Valuation",
                desc: "Accurate goods valuation and HS code classification for Bangladesh",
                features: [
                  "HS Code Classification",
                  "Valuation as per NBR",
                  "Duty Optimization",
                ],
              },
              {
                icon: Shield,
                title: "NBR Compliance",
                desc: "Ensuring full compliance with NBR regulations and customs laws",
                features: [
                  "Regulatory Compliance",
                  "Tax Assessment",
                  "Legal Requirements",
                ],
              },
              {
                icon: Truck,
                title: "Port Handling",
                desc: "Efficient cargo handling at Chittagong, Mongla, and Dhaka ports",
                features: [
                  "Port Coordination",
                  "Cargo Examination",
                  "Release Coordination",
                ],
              },
              {
                icon: Plane,
                title: "Freight Forwarding",
                desc: "Air and sea freight coordination through Bangladeshi ports",
                features: [
                  "Import-Export Forwarding",
                  "Route Optimization",
                  "Carrier Management",
                ],
              },
              {
                icon: Users,
                title: "Dedicated Support",
                desc: "Personalized service with licensed Bangladeshi customs agents",
                features: [
                  "Licensed Agents",
                  "24/7 Support",
                  "Quick Resolution",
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
          <div className="text-center max-w-7xl mx-auto mb-6">
            <h2 className="text-5xl  font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Bangladeshi Customs Clearance Process
            </h2>
            <p className="text-lg text-slate-600">
              Streamlined process for efficient customs clearance in Bangladesh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Document Collection",
                description:
                  "Gather all required commercial and shipping documents",
                icon: FileText,
                details: ["Invoice", "Packing List", "Bill of Lading"],
              },
              {
                step: "2",
                title: "Customs Declaration",
                description: "Prepare and submit Bill of Entry to customs",
                icon: ClipboardList,
                details: ["HS Code", "Valuation", "Duty Calculation"],
              },
              {
                step: "3",
                title: "Assessment & Payment",
                description: "Customs assessment and duty payment to NBR",
                icon: Landmark,
                details: ["Tax Assessment", "Duty Payment", "Bank Payment"],
              },
              {
                step: "4",
                title: "Release & Delivery",
                description: "Obtain customs release and arrange delivery",
                icon: Truck,
                details: ["Port Release", "Transport", "Final Delivery"],
              },
            ].map((process, index) => (
              <div
                key={index}
                className="text-center group bg-white border border-emerald-300 shadow-emerald-300/30 shadow-2xl rounded-2xl px-4 py-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-emerald-200 transition-colors">
                    <process.icon className="w-8 h-8 text-emerald-600" />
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

      {/* Enhanced Industries Served */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <h2 className="text-5xl  font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Industries We Serve in Bangladesh
            </h2>
            <p className="text-lg text-slate-600">
              Specialized customs solutions for diverse import-export
              requirements in Bangladesh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                industry: "RMG & Textiles",
                icon: "👕",
                services: [
                  "Fabric Import",
                  "Machinery Import",
                  "Export Documentation",
                ],
              },
              {
                industry: "Pharmaceuticals",
                icon: "💊",
                services: [
                  "Drug Import",
                  "Health Certificates",
                  "DGDA Approval",
                ],
              },
              {
                industry: "Construction",
                icon: "🏗️",
                services: [
                  "Cement Import",
                  "Steel Import",
                  "Equipment Clearance",
                ],
              },
              {
                industry: "Agriculture",
                icon: "🌾",
                services: [
                  "Fertilizer Import",
                  "Seed Import",
                  "Agri Machinery",
                ],
              },
              {
                industry: "Electronics",
                icon: "📱",
                services: [
                  "Component Import",
                  "BTRC Approval",
                  "Technical Clearance",
                ],
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-xl rounded-xl p-6 border border-slate-200 hover:shadow-lg transition-shadow text-center group"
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
      {/* <Client color="green" /> */}
      {/* Service Coverage */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <h2 className="text-5xl  font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Bangladesh Customs Expertise
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive knowledge of customs procedures across all major
              Bangladeshi ports
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                region: "Chittagong Port",
                procedures: [
                  "Sea Cargo Clearance",
                  "Container Handling",
                  "Bonded Warehouse",
                  "Export Documentation",
                ],
                expertise: "Main Seaport",
              },
              {
                region: "Dhaka Customs",
                procedures: [
                  "Air Cargo Clearance",
                  "Land Customs",
                  "ICD Operations",
                  "Value Assessment",
                ],
                expertise: "Capital City",
              },
              {
                region: "Mongla Port",
                procedures: [
                  "Western Zone Clearance",
                  "Bulk Cargo",
                  "Project Cargo",
                  "Port Operations",
                ],
                expertise: "Second Seaport",
              },
              {
                region: "Land Customs",
                procedures: [
                  "Benapole Border",
                  "Petrapole Border",
                  "Transit Goods",
                  "Border Clearance",
                ],
                expertise: "India Border",
              },
            ].map((region, index) => (
              <div
                key={index}
                className="shadow-xl bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-emerald-300 transition-colors"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                  <Building className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {region.region}
                </h3>
                <div className="space-y-2 mb-4">
                  {region.procedures.map((procedure, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <CheckCircle className="w-3 h-3 text-emerald-500" />
                      {procedure}
                    </div>
                  ))}
                </div>
                <div className="text-sm bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-medium inline-block">
                  {region.expertise}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Why Choose Us */}
      <section className="px-4">
        <section className="max-w-7xl mx-auto px-4 rounded-4xl shadow-2xl mb-20 py-20 bg-gradient-to-br from-slate-900 to-green-900 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-4xl mx-auto mb-6">
              <h2 className="text-3xl md:text-5xl  font-bold text-white font-serif tracking-wide leading-tight mb-4">
                Why To Choose Us
              </h2>
              <p className="text-xl text-slate-300">
                Licensed customs agents, NBR expertise, and nationwide port
                coverage in Bangladesh
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Clock,
                  title: "Fast Clearance",
                  desc: "Quick customs processing at all Bangladeshi ports",
                },
                {
                  icon: Shield,
                  title: "NBR Compliance",
                  desc: "Full compliance with Bangladesh customs regulations",
                },
                {
                  icon: Users,
                  title: "Licensed Agents",
                  desc: "Certified customs agents with port access",
                },
                {
                  icon: Target,
                  title: "Cost Optimization",
                  desc: "Duty optimization and tax assessment services",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="text-center group  border-1 border-emerald-300/50 shadow-2xl shadow-emerald-300/20 py-10 px-5 rounded-2xl"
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
      <section className="py-10"></section>
    </div>
  );
};

export default CustomsClearingForwarding;
