"use client";
import React from "react";
import Link from "next/link";
import {
  Shield,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Users,
  Award,
  Target,
  Building,
  Ship,
  FileText,
  Handshake,
  Scale,
} from "lucide-react";
// import Testimonials from "@/app/components/important";
// import Client from "@/app/components/client";

const IndentorOutsourcingService: React.FC = () => {
  return (
    <div className="min-h-screen bg-blue-50 -mt-6">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
        <section className=" relative flex items-end overflow-hidden">
          <div className="absolute inset-0 bg-[url('/Assets/trs-group-indentor-outsourcing.png')] bg-cover bg-[position:65%_70%] bg-no-repeat"></div>
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative max-w-6xl p-6">
            <div className="mt-4 inline-flex items-center gap-3 px-6 py-3 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 mb-8">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-white font-medium underline">
                Home / Indentor & Outsourcing
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Indentor &{" "}
              <span className="block bg-gradient-to-r from-sky-300 to-blue-300 bg-clip-text text-transparent">
                Outsourcing Services
              </span>
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed mb-8">
              Your trusted sourcing partner in Bangladesh for garments,
              textiles, and manufacturing. We bridge international buyers with
              reliable Bangladeshi manufacturers for seamless global trade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-sky-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-sky-600 transition-all duration-200 shadow-lg shadow-sky-500/25"
              >
                Start Sourcing Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="#process"
                className="inline-flex items-center justify-center border border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
              >
                How It Works
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <div className="relative bg-white/10 backdrop-blur-md border-t border-white/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-8">
              {[
                { number: "500+", label: "Manufacturer Network" },
                { number: "10", label: "Years of Experience" },
                { number: "98%", label: "Client Satisfaction" },
                { number: "50M+", label: "Products Sourced" },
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
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
                Sourcing Excellence in Bangladesh
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                As leading indentors and outsourcing specialists in Bangladesh,
                we connect international buyers with premium manufacturers
                across garments, textiles, and various industries. Our deep
                local expertise ensures quality, compliance, and competitive
                pricing.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                We navigate the complexities of Bangladesh&apos;s manufacturing
                landscape, providing end-to-end solutions from supplier
                identification to quality control and logistics management.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    icon: Building,
                    title: "Factory Vetting",
                    desc: "Thorough assessment of manufacturer capabilities",
                  },
                  {
                    icon: Scale,
                    title: "Quality Assurance",
                    desc: "Comprehensive QC throughout production",
                  },
                  {
                    icon: Award,
                    title: "Best Pricing",
                    desc: "Competitive rates through network leverage",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center gap-3 border border-blue-300 bg-white p-4 rounded-xl shadow-xl"
                  >
                    <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-sky-600" />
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

            <div className="bg-white shadow-xl rounded-2xl p-8 border border-blue-200">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
                Major Industries We Serve
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    name: "Ready Made Garments",
                    specialty: "Apparel Manufacturing",
                    icon: "👕",
                  },
                  {
                    name: "Textiles & Fabrics",
                    specialty: "Raw Materials",
                    icon: "🧵",
                  },
                  {
                    name: "Leather Goods",
                    specialty: "Bags & Accessories",
                    icon: "👜",
                  },
                  {
                    name: "Home Textiles",
                    specialty: "Home Decor",
                    icon: "🏠",
                  },
                  {
                    name: "Jute Products",
                    specialty: "Eco-friendly Items",
                    icon: "🌿",
                  },
                  {
                    name: "Ceramics & Pottery",
                    specialty: "Tableware",
                    icon: "🍽️",
                  },
                ].map((industry, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl border border-blue-200 shadow-lg hover:border-sky-300 transition-colors"
                  >
                    <div className="text-2xl">{industry.icon}</div>
                    <div>
                      <div className="font-semibold text-slate-900">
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
      <section className=" bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Our Sourcing Advantages
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive sourcing solutions tailored for international buyers
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Building,
                title: "Supplier Identification",
                desc: "Vetted network of reliable Bangladeshi manufacturers",
                features: [
                  "Factory Audits",
                  "Capacity Assessment",
                  "Compliance Check",
                ],
              },
              {
                icon: Scale,
                title: "Quality Control",
                desc: "Rigorous quality checks at every production stage",
                features: [
                  "Pre-production Inspection",
                  "During Production QC",
                  "Final Random Inspection",
                ],
              },
              {
                icon: FileText,
                title: "Documentation & Compliance",
                desc: "Handle all export documentation and regulations",
                features: [
                  "Export Documents",
                  "Certification",
                  "Customs Clearance",
                ],
              },
              {
                icon: Handshake,
                title: "Price Negotiation",
                desc: "Expert negotiation for best pricing and terms",
                features: [
                  "Cost Analysis",
                  "Contract Negotiation",
                  "Payment Terms",
                ],
              },
              {
                icon: Users,
                title: "Production Monitoring",
                desc: "Continuous oversight of manufacturing process",
                features: [
                  "Progress Updates",
                  "Issue Resolution",
                  "Timeline Management",
                ],
              },
              {
                icon: Ship,
                title: "Logistics Management",
                desc: "End-to-end shipping and logistics coordination",
                features: [
                  "Freight Booking",
                  "Document Handling",
                  "Delivery Coordination",
                ],
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-300 group hover:border-sky-200"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-800 to-blue-500 shadow-xl rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-4">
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

      {/* Enhanced Process Section */}
      <section id="process" className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Our Sourcing Process
            </h2>
            <p className="text-lg text-slate-800">
              Streamlined process for efficient sourcing from Bangladesh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Requirement Analysis",
                description:
                  "Understand your product specifications and business needs",
                icon: FileText,
                details: ["Product Specs", "Quantity", "Timeline", "Budget"],
              },
              {
                step: "2",
                title: "Supplier Matching",
                description:
                  "Identify and vet suitable manufacturers from our network",
                icon: Building,
                details: [
                  "Factory Shortlisting",
                  "Capability Match",
                  "Quality Assessment",
                ],
              },
              {
                step: "3",
                title: "Sampling & Development",
                description:
                  "Coordinate sample development and approval process",
                icon: Scale,
                details: [
                  "Sample Production",
                  "Quality Check",
                  "Client Approval",
                ],
              },
              {
                step: "4",
                title: "Production & Delivery",
                description: "Monitor bulk production and manage logistics",
                icon: Ship,
                details: ["Production QC", "Logistics", "Final Delivery"],
              },
            ].map((process, index) => (
              <div
                key={index}
                className="text-center group bg-white border border-sky-300 shadow-sky-300/30 shadow-2xl rounded-2xl px-4 py-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-sky-200 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-sky-300 transition-colors shadow-lg">
                    <process.icon className="w-8 h-8 text-sky-600" />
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
      <section className=" bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Bangladesh Manufacturing Expertise
            </h2>
            <p className="text-lg text-slate-600">
              Deep expertise across key export sectors of Bangladesh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                industry: "RMG Sector",
                icon: "👕",
                services: ["Knitwear", "Woven Garments", "Denim Products"],
              },
              {
                industry: "Textiles",
                icon: "🧵",
                services: [
                  "Fabric Sourcing",
                  "Yarn Supply",
                  "Technical Textiles",
                ],
              },
              {
                industry: "Leather",
                icon: "👜",
                services: ["Footwear", "Bags & Wallets", "Leather Goods"],
              },
              {
                industry: "Home Textiles",
                icon: "🏠",
                services: ["Bed Linens", "Curtains", "Towels"],
              },
              {
                industry: "Light Engineering",
                icon: "⚙️",
                services: [
                  "Bicycle Parts",
                  "Auto Components",
                  "Electrical Goods",
                ],
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-xl rounded-xl p-6 border border-blue-300 hover:shadow-lg transition-shadow text-center group"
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
                      <CheckCircle className="w-3 h-3 text-sky-500" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bangladesh Advantage Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Why Source from Bangladesh?
            </h2>
            <p className="text-lg text-slate-600">
              Competitive advantages of manufacturing in Bangladesh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "💼",
                title: "Cost Competitive",
                benefits: [
                  "Competitive labor costs",
                  "Lower production costs",
                  "Economies of scale",
                ],
                highlight: "40-60% Cost Saving",
              },
              {
                icon: "👥",
                title: "Skilled Workforce",
                benefits: [
                  "4M+ garment workers",
                  "Technical training institutes",
                  "English speaking managers",
                ],
                highlight: "Highly Trained",
              },
              {
                icon: "🌍",
                title: "Trade Benefits",
                benefits: [
                  "EU GSP+ benefits",
                  "UK Developing Country",
                  "Duty-free to many countries",
                ],
                highlight: "Preferential Access",
              },
              {
                icon: "🏭",
                title: "Manufacturing Scale",
                benefits: [
                  "5,000+ garment factories",
                  "World's 2nd largest RMG exporter",
                  "LEED certified factories",
                ],
                highlight: "World Class Facilities",
              },
            ].map((advantage, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-blue-300 hover:border-sky-400 shadow-xl transition-colors"
              >
                <div className="text-3xl mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {advantage.title}
                </h3>
                <div className="space-y-2 mb-4">
                  {advantage.benefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <CheckCircle className="w-3 h-3 text-sky-500" />
                      {benefit}
                    </div>
                  ))}
                </div>
                <div className="text-sm bg-sky-100 text-sky-800 px-3 py-1 rounded-full font-medium inline-block">
                  {advantage.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Why Choose Us */}
      <section className="max-w-7xl mx-auto p-15 rounded-4xl shadow-2xl pb-10 py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto mb-6">
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white font-serif tracking-wide leading-tight mb-4">
              Why To Choose Us
            </h2>
            <p className="text-xl text-slate-50">
              Local expertise, global standards, and unwavering commitment to
              your sourcing success
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Building,
                title: "Local Presence",
                desc: "On-ground team in major industrial zones",
              },
              {
                icon: Shield,
                title: "Risk Mitigation",
                desc: "Comprehensive supplier vetting and QC",
              },
              {
                icon: Users,
                title: "Expert Team",
                desc: "Industry veterans with decades of experience",
              },
              {
                icon: Target,
                title: "Custom Solutions",
                desc: "Tailored sourcing strategies for your needs",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="text-center group border border-sky-300/50 shadow-2xl shadow-sky-300/20 py-10 px-5 rounded-2xl"
              >
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                  <benefit.icon className="w-8 h-8 text-sky-400" />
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
              className="inline-flex items-center justify-center bg-sky-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-sky-600 transition-all duration-200 shadow-lg shadow-sky-500/25"
            >
              Contact Us
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
<section className="bg-blue-50 p-5">

</section>
      {/* Enhanced Testimonials */}
      {/* <Testimonials accentColor="blue" />
      <div className="p-4"></div>
      <Client /> */}
    </div>
  );
};

export default IndentorOutsourcingService;
