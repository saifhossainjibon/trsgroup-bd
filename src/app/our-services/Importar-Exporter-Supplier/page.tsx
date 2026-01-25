"use client";
import React from "react";
import Link from "next/link";
import {
  Clock,
  Shield,
  Sparkles,
  CheckCircle,

  ArrowRight,
  Users,
  Award,
  BarChart3,
  Target,
  Ship,
  Plane,
  Warehouse,
  FileText,
  //   Customs,
} from "lucide-react";
// import Client from "@/app/components/client";

const ImportExportSupplier: React.FC = () => {
  const exports = [
    {
      industry: "Ready-Made Garments",
      icon: "👕",
      services: ["Apparel", "Knitwear", "Denim"],
    },
    {
      industry: "Jute Products",
      icon: "👜",
      services: ["Shopping Bags", "Carpets", "Textiles"],
    },
    {
      industry: "Leather Goods",
      icon: "👞",
      services: ["Footwear", "Bags", "Accessories"],
    },
    {
      industry: "Pharmaceuticals",
      icon: "💊",
      services: ["Generic Drugs", "API", "Herbal Medicine"],
    },
    {
      industry: "Frozen Foods",
      icon: "🐟",
      services: ["Seafood", "Vegetables", "Fruits"],
    },
  ];

  return (
    <div className="min-h-screen bg-green-50 -mt-6">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900 via-emerald-900 to-green-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
        <section className="p-8 relative flex items-end overflow-hidden">
          <div className="absolute inset-0 bg-[url('/Assets/trs-group-importer-expoter.png')] bg-cover bg-center bg-no-repeat"></div>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative max-w-6xl p-6">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 mb-8">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-white font-medium underline">
                Home / Import, Export & Supplier
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Import, Export
              <span className="block bg-gradient-to-r from-emerald-300 to-green-300 bg-clip-text text-transparent">
                & Supplier Services
              </span>
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed mb-8">
              Complete end-to-end trade solutions. Import from Bangladesh to
              worldwide, export globally, and connect with verified suppliers.
              Your trusted partner in international trade and supply chain
              management.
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
                href="#services"
                className="inline-flex items-center justify-center border border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
              >
                Our Services
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <div className="relative bg-white/10 backdrop-blur-md border-t border-white/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-8">
              {[
                { number: "50+", label: "Countries Exported To" },
                { number: "1000+", label: "Verified Suppliers" },
                { number: "24/7", label: "Trade Support" },
                { number: "99%", label: "Customs Clearance Success" },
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
      <section id="services" className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-4xl  font-bold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
                Comprehensive Trade Solutions
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                We provide complete import-export services with a specialized
                focus on{" "}
                <span className="text-emerald-600 font-semibold">
                  Bangladesh imports
                </span>{" "}
                and worldwide exports. Our expertise covers sourcing, logistics,
                customs clearance, and supply chain management.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-10">
                With established networks and partnerships, we ensure seamless
                trade operations, competitive pricing, and reliable delivery
                timelines for businesses of all sizes.
              </p>

              {/* Feature Icons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    icon: Ship,
                    title: "Import from Bangladesh",
                    desc: "Sourcing and shipping from Bangladeshi suppliers",
                  },
                  {
                    icon: Plane,
                    title: "Worldwide Export",
                    desc: "Global distribution network",
                  },
                  {
                    icon: Warehouse,
                    title: "Supplier Network",
                    desc: "Verified suppliers across industries",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="w-12 h-12 mb-4 bg-emerald-100 rounded-full flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Grid - Key Industries */}
<div className="bg-white rounded-2xl p-8 shadow-md border border-slate-200 hover:shadow-lg transition-all">
  <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">
    Key Industries
  </h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
    {[
      {
        name: "Garments & Textiles",
        specialty: "RMG, Fabrics, Yarn",
        emoji: "👕",
      },
      {
        name: "Leather Goods",
        specialty: "Footwear, Bags",
        emoji: "👞",
      },
      {
        name: "Jute Products",
        specialty: "Natural Fiber Goods",
        emoji: "🧵",
      },
      {
        name: "Pharmaceuticals",
        specialty: "Medicines, APIs",
        emoji: "💊",
      },
      {
        name: "Agriculture",
        specialty: "Tea, Spices, Fruits",
        emoji: "🌾",
      },
      {
        name: "Handicrafts",
        specialty: "Artisan Products",
        emoji: "🎨",
      },
    ].map((industry, index) => (
      <div
        key={index}
        className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-white transition-all duration-300 group"
      >
        <div className="w-16 h-16 rounded-lg bg-white border border-slate-100 shadow-sm group-hover:shadow-md flex items-center justify-center text-4xl">
          {industry.emoji}
        </div>
        <div>
          <div className="font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors">
            {industry.name}
          </div>
          <div className="text-sm text-slate-600">
            {industry.specialty}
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
      <section className=" bg-green-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-5">
              Our Core Services
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive trade and supply chain solutions for global business
            </p>
          </div>

          {/* Service Grid */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Ship,
                title: "Import from Bangladesh",
                desc: "Complete sourcing and import solutions from Bangladeshi manufacturers",
                features: [
                  "Supplier Identification",
                  "Quality Assurance",
                  "Competitive Pricing",
                ],
              },
              {
                icon: Plane,
                title: "Worldwide Export",
                desc: "Global distribution network for products worldwide",
                features: [
                  "Market Research",
                  "Export Documentation",
                  "Logistics Management",
                ],
              },
              {
                icon: Users,
                title: "Supplier Verification",
                desc: "Verified and certified supplier network across industries",
                features: [
                  "Background Checks",
                  "Quality Audits",
                  "Performance Monitoring",
                ],
              },
              {
                icon: Users,
                title: "Customs Clearance",
                desc: "Expert handling of customs documentation and procedures",
                features: [
                  "Document Preparation",
                  "Duty Optimization",
                  "Regulatory Compliance",
                ],
              },
              {
                icon: BarChart3,
                title: "Market Intelligence",
                desc: "Comprehensive market research and trade analytics",
                features: [
                  "Trend Analysis",
                  "Competitor Research",
                  "Market Entry Strategy",
                ],
              },
              {
                icon: Shield,
                title: "Quality Assurance",
                desc: "End-to-end quality control and inspection services",
                features: [
                  "Factory Audits",
                  "Product Inspection",
                  "Quality Certification",
                ],
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 hover:border-emerald-200"
              >
                {/* Accent Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-100/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Icon */}
                <div className="relative w-14 h-14 mb-5 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                {/* Title & Desc */}
                <h3 className="relative text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="relative text-slate-600 mb-5 leading-relaxed">
                  {feature.desc}
                </p>

                {/* Features */}
                <ul className="relative space-y-2">
                  {feature.features.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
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
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-5">
              Our Trade Process
            </h2>
            <p className="text-lg text-slate-600">
              Streamlined process for efficient import-export operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Consultation & Planning",
                description:
                  "Understand your requirements and market opportunities",
                icon: Users,
                details: [
                  "Needs Assessment",
                  "Market Research",
                  "Strategy Development",
                ],
              },
              {
                step: "2",
                title: "Supplier Sourcing",
                description:
                  "Identify and verify suitable suppliers and manufacturers",
                icon: Search,
                details: [
                  "Supplier Identification",
                  "Quality Verification",
                  "Price Negotiation",
                ],
              },
              {
                step: "3",
                title: "Documentation & Logistics",
                description:
                  "Handle all trade documentation and shipping arrangements",
                icon: FileText,
                details: [
                  "Customs Documentation",
                  "Shipping Arrangements",
                  "Insurance Coverage",
                ],
              },
              {
                step: "4",
                title: "Delivery & Support",
                description:
                  "Ensure timely delivery and provide after-sales support",
                icon: CheckCircle,
                details: [
                  "Quality Assurance",
                  "Delivery Tracking",
                  "Customer Support",
                ],
              },
            ].map((process, index) => (
              <div
                key={index}
                className="text-center bg-white group border border-emerald-300 shadow-emerald-300/30 shadow-2xl rounded-2xl px-4 py-6 hover:shadow-lg transition-all duration-300"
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
      <section className="pb-10 bg-green-50 relative overflow-hidden">
        {/* Soft Glow Orbs */}
        <div className="absolute top-10 left-20 w-40 h-40 bg-emerald-200/30 blur-3xl rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 right-20 w-48 h-48 bg-green-200/30 blur-3xl rounded-full animate-pulse"></div>

        <div className="relative container mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="text-center max-w-5xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-emerald-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-5">
              Global-Standard Export Sectors
            </h2>
            <p className="text-lg text-slate-600">
              Leading export categories from Bangladesh with global demand
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {exports.map((item, index) => (
              <div
                key={index}
                className="relative bg-white border border-slate-100 rounded-2xl p-8 text-center shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
              >
                {/* Gradient Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-100/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Icon */}
                <div className="relative mx-auto mb-5 w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-500 text-3xl shadow-md group-hover:scale-110 transition-transform duration-300">
                  <span className="drop-shadow-sm">{item.icon}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 mb-4 relative">
                  {item.industry}
                </h3>

                {/* Services */}
                <ul className="relative space-y-2">
                  {item.services.map((service, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      {service}
                    </li>
                  ))}
                </ul>

                {/* Decorative Border Animation */}
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-emerald-400 to-green-500 group-hover:w-full transition-all duration-500"></span>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Enhanced Why Choose Us */}
      <section className="bg-green-50 px-4">
        <section className="max-w-7xl mx-auto lg:p-15 md:p-15 px-4  rounded-4xl shadow-2xl mb-20 py-20 bg-gradient-to-br from-slate-900 to-green-900 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-5xl mx-auto mb-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white bg-clip-text font-serif tracking-wide leading-tight mb-5">Why To Choose Us</h2>
              <p className="text-xl text-slate-300">
                Decades of trade expertise, established networks, and commitment
                to your business success
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Award,
                  title: "Verified Suppliers",
                  desc: "Thoroughly vetted and certified supplier network",
                },
                {
                  icon: Shield,
                  title: "Quality Assurance",
                  desc: "Rigorous quality control and inspection processes",
                },
                {
                  icon: Clock,
                  title: "Timely Delivery",
                  desc: "Reliable shipping and on-time delivery guarantees",
                },
                {
                  icon: Target,
                  title: "Competitive Pricing",
                  desc: "Best market rates with transparent costing",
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
                className="inline-flex items-center justify-center bg-green-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-emerald-600 transition-all duration-200 shadow-lg shadow-emerald-500/25"
              >
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </section>

      {/* Enhanced Testimonials */}
      {/* <Client color="green" /> */}
    </div>
  );
};

// Search icon component
const Search = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 20 20" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
      clipRule="evenodd"
    />
  </svg>
);

export default ImportExportSupplier;
