"use client";
// import React, { useState } from "react";
// import Link from "next/link";
import {
  // FileCheck,
  Shield,
  // Award,
  Users,
  CheckCircle,
  MapPin,
  Clock,
  ArrowRight,
  Target,
  // Building,
  // Target,
  // BarChart3,
} from "lucide-react";
import Link from "next/link";
import Mission from "@/app/components/Mission";
import Image from "next/image";
// import Testimonials from "@/app/components/important";
// import Client from "@/app/components/client";
export default function TRSSyndicatePage() {
  const cfServices = [
    {
      slug: "Customs-Clearing-Forwarding",
      img: "/Assets/services/customeClearence.jpg",
      title: "Customs Clearance",
      desc: "Efficient and fully compliant customs clearance for imports and exports across all major ports and land customs points in Bangladesh.",
      features: [
        "Government Authorized C&F Agent",
        "Import & Export Documentation",
        "Fast & Secure Clearance",
      ],
    },
    {
      slug: "freight-forwarding",
      img: "/Assets/services/warehousing.jpg",
      title: "Freight Handling",
      desc: "Professional handling of goods at ports, ensuring safety, proper documentation, and timely delivery for all shipments.",
      features: [
        "Cargo Management",
        "Port & Warehouse Handling",
        "Secure Transportation",
      ],
    },
    {
      slug: "Customs-Clearing-Forwarding",
      img: "/Assets/services/land ship air.jpg",

      title: "Trade Compliance",
      desc: "Expert guidance on regulatory requirements, customs regulations, and trade compliance to avoid delays and penalties.",
      features: [
        "Regulatory Compliance",
        "Duty Management",
        "Customs Advisory",
      ],
    },
  ];
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className=" relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden -mt-6">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
        <div
          className="relative mx-auto bg-black/100"
          style={{
            backgroundImage: ` url('/Assets/herobanner1.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="relative container mx-auto px-4 md:px-6 py-24 md:py-22">
            <div className="flex items-center justify-between gap-8">
              {/* Content Section - left */}
              <div className="w-full text-center bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="mb-4 text-4xl md:text-5xl">
                  <h2
                    className="font-ethnocentric"
                    style={{
                      WebkitTextFillColor: "white",
                      WebkitTextStroke: "2px #00a6f4",
                      filter: "drop-shadow(0 2px 4px rgba(0, 166, 244, 0.4))",
                      textShadow:
                        "0 0 20px rgba(0, 166, 244, 0.6), 0 0 40px rgba(0, 166, 244, 0.3)",
                    }}
                  >
                    TRS SYNDICATE
                  </h2>
                  <div className="h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent mt-2 w-3/4 mx-auto rounded-full animate-pulse"></div>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Trusted & Government Authorized Customs C&F Agent in
                  Bangladesh
                </h1>
                <p className="mt-6 text-xl text-white leading-relaxed">
                  Based in Bangladesh, <strong>TRS SYNDICATE</strong> is a
                  <strong> Government Authorized Customs C&F Agent</strong>,
                  providing expert customs clearance, import/export
                  documentation, and freight handling services. We ensure{" "}
                  <strong>
                    compliant, efficient, and hassle-free shipments
                  </strong>{" "}
                  for businesses across the country.
                </p>
                <div className="mt-8 flex flex-col justify-center sm:flex-row gap-4">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center bg-sky-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-sky-600 transition-all duration-200 shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/30"
                  >
                    Contact Us
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                  <Link
                    href="#services"
                    className="inline-flex items-center justify-center border border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
                  >
                    Explore All Services
                  </Link>
                </div>
                {/* Stats Bar */}
                <div className="relative bg-white/10 backdrop-blur-md border-t border-white/20 rounded-2xl mt-10 max-w-4xl mx-auto">
                  <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-8">
                      {[
                        { number: "8+", label: "Years Experience" },
                        { number: "15k+", label: "Clearances Handled" },
                        { number: "9", label: "Customs Zones" },
                        { number: "100%", label: "Success Rate" },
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="pt-20  bg-gray-50 ">
        <div className="container mx-auto px-4 md:px-6 ">
          <h2 className="mb-3 text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
            About TRS SYNDICATE
          </h2>
          <p className="pb-10 text-center text-lg text-gray-700 leading-relaxed">
            Simplifying Customs, Securing Trade — Your trusted Government
            Authorized C&F Agent in Bangladesh.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-8 py-4">
              {/* Description */}
              <div className=" bg-gradient-to-br from-sky-50 to-blue-100  shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-sky-200 rounded-xl p-6 ">
                <p className="text-lg text-gray-700 leading-relaxed md:text-justify">
                  <strong>TRS Syndicate</strong> is a{" "}
                  <strong>Government Authorized Customs C&F Agent </strong>
                  based in <strong>Bangladesh</strong>, dedicated to providing{" "}
                  comprehensive customs clearance and rade compliance solutions
                  for businesses of all sizes. <br /> <br /> With years of
                  experience and <strong>trusted relationships</strong> with
                  customs authorities , we ensure that your{" "}
                  <strong>imports and exports</strong> move{" "}
                  <strong>smoothly, efficiently, and securely </strong>
                  through all major ports and customs stations nationwide.{" "}
                  <br /> <br /> Our team specializes in documentation, duty
                  management, compliance audits, and freight handling , helping
                  you avoid delays, minimize costs, and maintain full regulatory
                  compliance. <br /> <br />
                  Whether you are a small business or a large enterprise{" "}
                  <strong>TRS Syndicate</strong> delivers{" "}
                  <strong>
                    reliable, professional, and hassle-free C&F services
                  </strong>{" "}
                  that keep your trade operations running seamlessly.
                </p>
              </div>
            </div>

            {/* Right Image Section */}
            <div className="relative py-4">
              {/* Main Image Container */}
              <div className="relative bg-white rounded-2xl p-8 shadow-lg shadow-blue-300 hover:shadow-xl transition-all duration-300 ">
                <Image
                  src="/Assets/trs-syndicate-logo.png"
                  alt="TRS Global Services Ltd."
                  width={600}
                  height={500}
                  className="w-full rounded-xl"
                />

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-10 right-50 bg-blue-900 text-white px-6 py-3 rounded-xl shadow-lg z-10">
                  <div className="text-center">
                    <div className="font-bold text-lg">8+ Years</div>
                    <div className="text-xs opacity-90 font-semibold">
                      Trusted Experience
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Decorative Elements */}
              <div className="absolute -z-10 top-6 -right-6 w-full h-full bg-gradient-to-br from-blue-50 to-gray-100 rounded-2xl"></div>
            </div>
          </div>
          <Mission />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="pb-20 pt-10 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight">
              Our Services
            </h2>
            <p className="text-lg text-slate-600">
              Trusted Government Authorized Customs C&F Agent services from
              Bangladesh to ensure smooth import and export operations.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cfServices.map((service, index) => (
              <Link
                key={index}
                href={`/our-services/${service.slug}`}
                className="group bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-sky-200"
              >
                <div className="mb-6 overflow-hidden rounded-xl">
                  <Image
                    src={service.img}
                    alt={service.title}
                    width={500}
                    height={300}
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-sky-700 transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-600 leading-relaxed mb-4">
                  {service.desc}
                </p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle className="w-4 h-4 text-sky-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="inline-flex items-center gap-2 text-sky-700 font-semibold group-hover:text-sky-700 transition-colors">
                  See In Details
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Locations */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight">
              Our Nationwide Customs & Port Presence
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive coverage across all major Customs Houses and Land
              Ports in Bangladesh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                zone: "Chattogram Customs House",
                ports: [
                  "Chattogram Sea Port",
                  "Shah Amanat International Airport",
                  "CEPZ (Chattogram Export Processing Zone)",
                ],
                services: [
                  "Import & Export Clearance",
                  "Bonded Warehouse Management",
                  "Container Freight Handling",
                ],
              },
              {
                zone: "Dhaka Customs House",
                ports: [
                  "Hazrat Shahjalal International Airport (HSIA)",
                  "Kamalapur Inland Container Depot (ICD)",
                ],
                services: [
                  "Air Cargo Clearance",
                  "Transit Cargo Processing",
                  "Project Import Handling",
                ],
              },
              {
                zone: "Mongla Customs House",
                ports: ["Mongla Sea Port", "Khulna Region", "BEPZA – Mongla"],
                services: [
                  "Sea Freight Clearance",
                  "Project Cargo Handling",
                  "Export Processing Zone (EPZ) Operations",
                ],
              },
              {
                zone: "Benapole Customs House",
                ports: [
                  "Benapole Land Port",
                  "Bhomra Land Port",
                  "Burimari Land Port",
                ],
                services: [
                  "Land Border Import & Export Clearance",
                  "Transit & Transshipment Services",
                  "Truck and Container Movement Management",
                ],
              },
              {
                zone: "Sylhet Customs House",
                ports: [
                  "Osmani International Airport, Sylhet",
                  "Tamabil Land Port",
                ],
                services: [
                  "Passenger Baggage & Commercial Cargo Clearance",
                  "Land Customs Operations",
                  "Bonded Truck Services",
                ],
              },
              {
                zone: "Comilla Customs House",
                ports: ["Comilla EPZ", "Brahmanbaria ICD", "Akhaura Land Port"],
                services: [
                  "Export Processing Zone Support",
                  "Import Documentation",
                  "Land Border Cargo Handling",
                ],
              },
            ].map((location, index) => (
              <div
                key={index}
                className="shadow-xl shadow-blue-200 bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:shadow-md transition-all">
                  <MapPin className="w-8 h-8 text-sky-600" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {location.zone}
                </h3>

                <div className="mb-4">
                  <h4 className="font-semibold text-slate-700 mb-2">
                    Ports Covered:
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {location.ports.map((port, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-white border border-slate-200 rounded text-sm text-slate-600"
                      >
                        {port}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-700 mb-2">
                    Services:
                  </h4>
                  <ul className="space-y-2">
                    {location.services.map((service, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle className="w-3 h-3 text-sky-500" />
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <Client />
      <Testimonials /> */}
      {/* Why Choose Us */}
      <section className="px-4 bg-gray-50 pb-20 pt-10">
        <section className="max-w-7xl mx-auto lg:p-15 p-6 rounded-4xl shadow-2xl  bg-gradient-to-br from-slate-900 to-blue-900 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-4xl mx-auto mb-8">
              <h2 className="pb-4 text-center text-3xl lg:text-5xl font-extrabold text-white font-serif tracking-wide leading-tight">
                Why To Choose Us
              </h2>

              <p className="text-lg text-slate-300">
                Trusted Government Authorized Customs C&F Agent with decades of
                experience, reliable compliance, and seamless freight handling
                across Bangladesh.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Clock,
                  title: "Timely Clearance",
                  desc: "Fast and efficient customs clearance to avoid delays at ports and land borders.",
                },
                {
                  icon: Shield,
                  title: "Secure Handling",
                  desc: "Ensuring your cargo is handled safely and securely during transit and customs processes.",
                },
                {
                  icon: Users,
                  title: "Expert Team",
                  desc: "Experienced C&F professionals managing documentation, compliance, and port operations.",
                },
                {
                  icon: Target,
                  title: "Regulatory Compliance",
                  desc: "Accurate adherence to customs regulations and trade laws to ensure smooth import/export.",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="text-center group rounded-2xl md:p-10 lg:p-10 p-4 border border-white/20 bg-white/10 backdrop-blur-md shadow-lg shadow-sky-300/20 transition-all duration-300 hover:scale-105"
                >
                  <div className="w-16 h-16 bg-sky-400/90 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-200 text-sm leading-relaxed">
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
      </section>

      {/* Founders Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-center text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
            Meet The Founders
          </h2>
        </div>

        <div className="grid md:grid-cols-1 gap-8">
          <div className="group relative  bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-300 hover:border-sky-200  hover:-translate-y-2 overflow-hidden ">
            <div className="mx-auto gap-6 flex flex-col items-center">
              <div className="relative h-90 flex justify-center p-4">
                <div className="relative h-full aspect-[3/4] overflow-hidden rounded-xl border border-gray-400 shadow-2xl">
                  <Image
                    src="/founders/TRS GROUP 5.jpg"
                    alt=" Muhammad Rafiqul Islam"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Muhammad Rafiqul Islam
                </h3>
                <p className="font-semibold text-blue-600 mb-3">Proprietor</p>
              </div>
            </div>

            <div className="p-8">
              <div className="text-gray-700 text-base leading-relaxed space-y-4">
                <p className="leading-7 text-justify">
                  As the Managing Director of TRS Syndicate, I take great pride
                  in our commitment to honesty, integrity, and trustful business
                  practices. Every success we achieve is built upon the strong
                  foundation of teamwork, responsibility, and dedication to
                  work. Our team performs with fast spirit, always striving to
                  exceed expectations while maintaining ethical standards in
                  everything we do. The bond between our organization and our
                  clients is what truly sets us apart. We have built this trust
                  over years of cooperative work and sincere effort. TRS
                  Syndicate will always move forward with a spirit of innovation
                  and integrity, ensuring our services remain dependable and
                  efficient for both domestic and international markets.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="font-semibold text-gray-800">
                  Warm regards,
                  <br />
                  <span className="text-blue-600">Muhammad Rafiqul Islam</span>
                  <br />
                  Proprietor, TRS Syndicate
                  <br />
                  Phone:{" "}
                  <a
                    href={`tel:+8801711778444`}
                    className="text-blue-600 hover:underline"
                  >
                    +8801711778444
                  </a>
                  <br />
                  Email:{" "}
                  <a
                    href={`mailto:rafiqul@trsgroup-bd.com`}
                    className="text-blue-600 hover:underline"
                  >
                    rafiqul@trsgroup-bd.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Metrics */}
      <section className="pb-20 pt-10 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight">
              Success Metrics
            </h2>
            <p className="text-lg text-slate-600">
              Delivering measurable results in customs clearance and C&F
              services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                metric: "Average Clearance Time",
                value: "2 Days",
                improvement: "Faster clearance than industry standard",
              },
              {
                metric: "Successful Shipments",
                value: "50,000+",
                improvement: "Annual shipments handled smoothly",
              },
              {
                metric: "Client Retention",
                value: "100%",
                improvement: "Satisfied clients return for repeat services",
              },
              {
                metric: "Compliance Accuracy",
                value: "100%",
                improvement: "Error-free documentation and trade compliance",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="shadow-lg shadow-blue-100 bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow group text-center"
              >
                <div className="text-3xl font-bold text-sky-600 mb-2">
                  {item.value}
                </div>
                <div className="font-semibold text-slate-900 mb-2">
                  {item.metric}
                </div>
                <div className="text-sm text-slate-700">{item.improvement}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
