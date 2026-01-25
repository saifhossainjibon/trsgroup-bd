"use client";
import React from "react";
import Link from "next/link";
import {
  Truck,
  Shield,
  Users,
  CheckCircle,
  MapPin,
  ArrowRight,
  Star,
} from "lucide-react";
import Image from "next/image";
import Mission from "@/app/components/Mission";
// import Client from "@/app/components/client";
// import Testimonials from "@/app/components/important";
export default function BadalEnterprisePage() {
  const leadership = [
    {
      name: "Badal Chandra Dey",
      position: "Proprietor",
      phoneNumber: "+8801711-772287",
      email: "badal@trsgroup-bd.com",
      image: "/founders/TRS GROUP 2.jpg",
      message: `
At TRS Group, we believe that our true strength lies in our Honesty, Integrity, and commitment to quality Work. Every service we deliver is backed by a trustful approach and a fast and spirit mindset that keeps us ahead in this competitive industry. Our focus is always on building long-term partnerships based on respect, transparency, and performance. These values have made TRS Group a trusted name both at home and abroad.

The bondness between our clients, partners, and team members comes from our deep belief in being cooperative and fair in every aspect of our work. We understand that lasting success is not measured by profit alone but by the trust we earn from those we serve. With Honesty and Integrity as our guiding principles, TRS Group will continue to move forward — stronger, faster, and more united.
      `,
    },
  ];

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Hero Section */}

      <section className="relative bg-gradient-to-br  from-amber-900 via-orange-900 to-amber-800 text-white overflow-hidden -mt-6">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
        <div
          className="relative mx-auto bg-black/100"
          style={{
            backgroundImage: `url('/Assets/herobanner1.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="relative container mx-auto px-4 md:px-6 py-24 md:py-22">
            <div className="flex items-center justify-between gap-8">
              {/* Content Section - left */}
              <div className="w-full text-center bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="mb-4 text-center">
  <h2
    className="font-ethnocentric text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
    style={{
      WebkitTextFillColor: "white",
      WebkitTextStroke: "2px #bb4d00", // orange stroke
      filter: "drop-shadow(0 2px 4px rgba(34, 197, 94, 0.4))", // green shadow
      textShadow:
        "0 0 20px rgba(187, 77, 0, 1), 0 0 40px rgba(187, 77, 0, 1)", // glow
    }}
  >
    BADAL ENTERPRISE
  </h2>
  <div className="h-1 bg-gradient-to-r from-transparent via-amber-700 to-transparent mt-2 w-3/4 mx-auto rounded-full animate-pulse"></div>
</div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Trusted Customs C&F Agent Across Bangladesh
                </h1>
                <p className="mt-6 text-xl text-white leading-relaxed">
                  Based in Bangladesh, <strong>BADAL ENTERPRISE</strong> is a
                  <strong> Government Authorized Customs C&F Agent</strong>{" "}
                  serving Chittagong, Mongla, Dhaka A.F.U., I.C.D., and
                  Benapole. We provide professional customs clearance,
                  import/export documentation, and freight handling solutions,
                  ensuring
                  <strong>
                    {" "}
                    efficient, compliant, and seamless shipments
                  </strong>{" "}
                  nationwide.
                </p>
                <div className="mt-8 flex flex-col justify-center sm:flex-row gap-4">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center bg-amber-700 text-white font-semibold px-8 py-4 rounded-lg hover:bg-amber-800 transition-all duration-200  hover:shadow-xl "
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
                        { number: "10+", label: "Years Experience" },
                        { number: "20k+", label: "Clearances Handled" },
                        { number: "6", label: "Customs Zones Covered" },
                        { number: "100%", label: "Compliance Rate" },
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
      <section className="pt-20 bg-amber-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-amber-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
            About BADAL ENTERPRISE
          </h2>
          <p className="pb-10 text-center text-xl text-gray-700 leading-relaxed">
            Simplifying Customs & Freight — Your trusted Government Authorized
            C&F Agent in Bangladesh.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-8 py-4">
              {/* Description */}
              <div className="bg-gradient-to-br from-amber-200 to-amber-100 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-green-200 rounded-xl p-6">
                <p className="text-lg text-gray-700 leading-relaxed md:text-justify">
                  <strong>BADAL ENTERPRISE</strong> is a{" "}
                  <strong>Government Authorized Customs C&F Agent</strong>{" "}
                  operating in Chittagong, Mongla, Dhaka A.F.U., I.C.D., and
                  Benapole. We specialize in providing end-to-end customs
                  clearance and freight forwarding solutions tailored to
                  businesses of all sizes. <br />
                  <br />
                  With extensive experience and{" "}
                  <strong>trusted partnerships</strong> with customs
                  authorities, we ensure your{" "}
                  <strong>imports and exports</strong> move
                  <strong> smoothly, efficiently, and securely</strong> through
                  all major ports and land border points. <br />
                  <br />
                  Our dedicated team manages documentation, duty calculations,
                  compliance audits, and cargo handling, helping you avoid
                  delays, minimize costs, and maintain full regulatory
                  compliance. <br />
                  <br />
                  Whether you are a small business or a large enterprise,{" "}
                  <strong>BADAL ENTERPRISE</strong> delivers
                  <strong>
                    {" "}
                    reliable, professional, and hassle-free customs C&F services
                  </strong>{" "}
                  that keep your trade operations running seamlessly.
                </p>
              </div>
            </div>

            {/* Right Image Section */}
            <div className="relative py-4">
              {/* Main Image Container */}
              <div className="relative bg-white rounded-2xl p-8 shadow-lg shadow-amber-300 hover:shadow-xl transition-all duration-300">
                <Image
                  src="/Assets/trs-hroup-badal-enterprise.png"
                  alt="BADAL ENTERPRISE"
                  width={600}
                  height={500}
                  className="w-full rounded-xl"
                />

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-10 right-50 bg-amber-800 text-white px-6 py-3 rounded-xl shadow-lg z-10">
                  <div className="text-center">
                    <div className="font-bold text-lg">10+ Years</div>
                    <div className="text-xs opacity-90 font-semibold">
                      Trusted Experience
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Decorative Elements */}
              <div className="absolute -z-10 top-6 -right-6 w-full h-full bg-gradient-to-br from-green-50 to-gray-100 rounded-2xl"></div>
            </div>
          </div>
          <Mission />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-amber-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-amber-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Our Services
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive Customs C&F services across all major ports and land
              borders in Bangladesh.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                img: "/Assets/services/ctg.jpg",
                title: "Chittagong C&F Services",
                desc: "Complete customs clearance, import/export documentation, and bonded warehouse handling at Chittagong Port and Shah Amanat Airport.",
                features: [
                  "Import & Export Clearance",
                  "Bonded Warehouse Management",
                  "Container & Cargo Handling",
                ],
              },
              {
                img: "/Assets/services/mongla.jpg",
                title: "Mongla C&F Services",
                desc: "Efficient customs clearance and logistics support for Mongla Port, Khulna region, and Mongla EPZ.",
                features: [
                  "Sea Freight Clearance",
                  "Project Cargo Handling",
                  "EPZ Operations",
                ],
              },
              {
                img: "/Assets/services/dhaka c&f.jpg",
                title: "Dhaka C&F Services",
                desc: "Customs clearance and cargo handling at Dhaka Airport (HSIA), Kamalapur ICD, and surrounding areas.",
                features: [
                  "Air Cargo & Transit Handling",
                  "Import/Export Documentation",
                  "Project Import Support",
                ],
              },
              {
                img: "/Assets/services/project cargo.jpg",
                title: "I.C.D. Services",
                desc: "Efficient inland container depot management, customs processing, and cargo transit facilitation.",
                features: [
                  "Container Handling",
                  "CFS & ICD Operations",
                  "Transit Cargo Management",
                ],
              },
              {
                img: "/Assets/services/benapole.jpg",
                title: "Benapole C&F Services",
                desc: "Land border customs clearance and transit services at Benapole, Bhomra, and Burimari Land Ports.",
                features: [
                  "Land Import & Export Clearance",
                  "Transit & Transshipment",
                  "Truck & Container Movement Management",
                ],
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow border border-amber-200 group"
              >
                <div className="mb-6 overflow-hidden rounded-2xl shadow-md group-hover:shadow-lg transition-shadow">
                  <Image
                    src={service.img}
                    alt={service.title}
                    width={500}
                    height={300}
                    className="w-full h-48 object-cover"
                  />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-700 leading-relaxed mb-4">
                  {service.desc}
                </p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle className="w-4 h-4 text-amber-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/our-services/Customs-Clearing-Forwarding"
                  className="inline-flex items-center gap-2 text-amber-700 font-semibold group-hover:text-amber-800 transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Areas */}
      <section className="py-20 bg-amber-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto mb-10">
            <h2 className="text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-amber-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Our Coverage Areas
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive Customs C&F services across Bangladesh&apos;s major
              ports and land borders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                zone: "Chattogram Customs House",
                ports: [
                  "Chattogram Sea Port",
                  "Shah Amanat International Airport",
                  "CEPZ (Chattogram Export Processing Zone)",
                ],
              },
              {
                zone: "Dhaka Customs House",
                ports: [
                  "Hazrat Shahjalal International Airport (HSIA)",
                  "Kamalapur Inland Container Depot (ICD)",
                ],
              },
              {
                zone: "Mongla Customs House",
                ports: ["Mongla Sea Port", "Khulna Region", "BEPZA – Mongla"],
              },
              {
                zone: "Benapole Customs House",
                ports: [
                  "Benapole Land Port",
                  "Bhomra Land Port",
                  "Burimari Land Port",
                ],
              },
              {
                zone: "Sylhet Customs House",
                ports: [
                  "Osmani International Airport, Sylhet",
                  "Tamabil Land Port",
                ],
              },
              {
                zone: "Comilla Customs House",
                ports: ["Comilla EPZ", "Brahmanbaria ICD", "Akhaura Land Port"],
              },
            ].map((area, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl p-6 border border-amber-200 hover:shadow-xl transition-shadow group shadow-lg shadow-amber-600/60"
              >
                <div className="w-12 h-12 bg-amber-700 rounded-xl flex items-center justify-center mb-4  transition-colors">
                  <MapPin className="w-6 h-6 text-amber-100" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  {area.zone}
                </h3>
                <div className="space-y-2 mb-4">
                  {area.ports.map((port, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle className="w-3 h-3 text-amber-500" />
                      {port}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <div className="bg-amber-50 px-4">
        <section className="py-20 bg-gradient-to-br from-amber-900 to-orange-900 text-white max-w-7xl mx-auto rounded-3xl shadow-lg shadow-amber-500/25 border border-amber-500/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="mb-6 text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-amber-50 to-amber-100 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
                Why To Choose Us
              </h2>
              <p className="text-lg text-amber-50">
                Trusted Customs C&F Agent with expertise across Chittagong,
                Mongla, Dhaka A.F.U., I.C.D., and Benapole.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Truck,
                  title: "Efficient Customs Clearance",
                  desc: "Fast and accurate import/export processing at all major customs zones.",
                },
                {
                  icon: Shield,
                  title: "Secure Cargo Handling",
                  desc: "Safe handling and management of your goods through bonded and non-bonded warehouses.",
                },
                {
                  icon: Users,
                  title: "Local Expertise",
                  desc: "In-depth knowledge of Bangladesh ports, land borders, and regulations for smooth operations.",
                },
                {
                  icon: Star,
                  title: "Reliable & Affordable",
                  desc: "Professional services at competitive rates without compromising efficiency.",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="text-center group rounded-2xl p-8 border border-amber-500/20 bg-white/10 backdrop-blur-md shadow-lg shadow-amber-500/25 transition-all duration-300 hover:scale-105"
                >
                  <div className="w-20 h-20 bg-amber-100/20 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-amber-200/30 group-hover:scale-110">
                    <benefit.icon className="w-10 h-10 text-amber-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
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
                className="inline-flex items-center justify-center bg-amber-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-amber-600 transition-all duration-200 shadow-lg shadow-amber-500/25"
              >
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Clients Served */}
      <section className="py-20 bg-amber-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-amber-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Clients We Serve
            </h2>
            <p className="text-lg text-slate-600">
              Trusted by businesses across Bangladesh for efficient customs C&F
              services
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "Importers & Exporters", count: "500+", icon: "📦" },
              { name: "Industrial Companies", count: "150+", icon: "🏭" },
              { name: "Freight Forwarders", count: "100+", icon: "🚛" },
              {
                name: "Trading & Distribution Firms",
                count: "80+",
                icon: "📑",
              },
              { name: "Project Cargo Clients", count: "50+", icon: "⚙️" },
              { name: "EPZ Companies", count: "30+", icon: "🏗️" },
              { name: "Government & Public Sector", count: "20+", icon: "🏛️" },
              {
                name: "Custom Brokers & Logistics Partners",
                count: "40+",
                icon: "🧭",
              },
            ].map((client, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-amber-100 to-amber-200 shadow-lg shadow-amber-100 rounded-xl border border-amber-200 hover:shadow-2xl transition-shadow"
              >
                <div className="text-3xl mb-3">{client.icon}</div>
                <div className="text-2xl font-bold text-amber-600 mb-1">
                  {client.count}
                </div>
                <div className="text-sm font-medium text-slate-700">
                  {client.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* <Testimonials accentColor="amber"/> */}
      {/* Founders Section */}
   
        <section className="bg-amber-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-amber-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
                Meet The Founder
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Guided by industry pioneers with decades of combined experience
                in customs clearance, freight forwarding, and trade facilitation
                in Bangladesh.
              </p>
            </div>

            <div className="grid md:grid-cols-1 gap-8">
              {leadership.map((leader, index) => (
                <div
                  key={index}
                  className="group relative bg-gradient-to-r from-amber-100 to-amber-200  rounded-3xl border-1 border-amber-600 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden shadow-lg"
                >
                  {/* Modern header with image */}
                  <div className="mx-auto gap-6 flex flex-col items-center">
                    <div className="relative h-90 flex justify-center p-4">
                      <div className="relative h-full aspect-[3/4] overflow-hidden rounded-xl border border-gray-400 shadow-2xl">
                        <Image
                          src={leader.image}
                          alt={leader.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {leader.name}
                      </h3>
                      <p className="font-semibold text-amber-600 mb-3">
                        {leader.position}
                      </p>
                    </div>
                  </div>

                  {/* Content container */}
                  <div className="p-8">
                    <div className="text-gray-700 text-base leading-relaxed space-y-4">
                      <p className="leading-7 text-justify">{leader.message}</p>
                    </div>

                    {/* Signature section */}
                    <div className="mt-8 pt-6 border-t border-amber-600">
                      <p className="font-semibold text-gray-800">
                        Warm regards,
                        <br />
                        <span className="text-amber-600">{leader.name}</span>
                        <br />
                        {leader.position}, BADAL ENTERPRISE
                        <br />
                        {leader.phoneNumber && (
                          <>
                            Phone:{" "}
                            <a
                              href={`tel:${leader.phoneNumber}`}
                              className="text-amber-600 hover:underline"
                            >
                              {leader.phoneNumber}
                            </a>
                            <br />
                          </>
                        )}
                        {leader.email && (
                          <>
                            Email:{" "}
                            <a
                              href={`mailto:${leader.email}`}
                              className="text-amber-600 hover:underline"
                            >
                              {leader.email}
                            </a>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* Testimonials */}
      {/* <Client color="amber"/> */}
    </div>
  );
}
