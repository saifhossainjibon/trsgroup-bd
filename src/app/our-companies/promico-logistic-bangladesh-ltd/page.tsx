"use client";
import React from "react";
import Link from "next/link";
import {
  Shield,
  CheckCircle,
  ArrowRight,
  Users,
  Target,
  Clock,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import Mission from "@/app/components/Mission";
// import Client from "@/app/components/client";
// import Testimonials from "@/app/components/important";
export default function PromicoLogisticPage() {
  const leadership = [
    {
      name: "Badal Chandra Dey",
      position: "Chairman",
      phoneNumber: "+8801711-772287",
      email: "badal@trsgroup-bd.com",
      image: "/founders/TRS GROUP 2.jpg",
      message: `
At TRS Group, we believe that our true strength lies in our Honesty, Integrity, and commitment to quality Work. Every service we deliver is backed by a trustful approach and a fast and spirit mindset that keeps us ahead in this competitive industry. Our focus is always on building long-term partnerships based on respect, transparency, and performance. These values have made TRS Group a trusted name both at home and abroad.

The bondness between our clients, partners, and team members comes from our deep belief in being cooperative and fair in every aspect of our work. We understand that lasting success is not measured by profit alone but by the trust we earn from those we serve. With Honesty and Integrity as our guiding principles, TRS Group will continue to move forward — stronger, faster, and more united.
      `,
    },
    {
      name: "Muhammad Rafiqul Islam",
      position: "Managing Director",
      phoneNumber: "+8801711-778444",
      email: "rafiqul@trsgroup-bd.com",
      image: "/founders/TRS GROUP 5.jpg",
      message: `
        As the Managing Director of TRS Group, I take great pride in our commitment to honesty,
        integrity, and trustful business practices. Every success we achieve
        is built upon the strong foundation of teamwork, responsibility, and dedication to work.
        Our team performs with fast spirit, always striving to exceed expectations while
        maintaining ethical standards in everything we do.
        
        The bond between our organization and our clients is what truly sets us apart.
        We have built this trust over years of cooperative work and sincere effort.
        TRS Group will always move forward with a spirit of innovation and integrity,
        ensuring our services remain dependable and efficient for both domestic and international markets.
      `,
    },
    {
      name: "Jahidul Islam",
      position: "Deputy Managing Director",
      phoneNumber: "+8801711-778333",
      email: "jahid@trsgroup-bd.com",
      image: "/founders/TRS GROUP.jpg",
      message: `
        At TRS Group, our journey has always been shaped by honesty and integrity.
        From day one, we have aimed to build a trustful and long-lasting relationship with our clients,
        partners, and our hardworking team. Every project we complete carries our dedication and fast-spirited
        attitude, which reflects our passion for delivering excellence in every step. We understand that great work
        is not only about performance but also about values.
        
        Over the years, the bond between TRS Group and our clients has grown stronger because of our
        cooperative mindset and our promise to stand by our commitments. I truly believe that when a company
        operates with honesty and integrity, success naturally follows. Our mission is to continue
        this tradition — serving with trust, speed, and professionalism.
      `,
    },

    {
      name: "Md. Eusuf Ali",
      position: "Director",
      image: "/founders/TRS GROUP 1.jpg",
      phoneNumber: "+8801711-778555",
      email: "eusuf@trsgroup-bd.com",
      message: `
        At TRS Group, we stand proud as a symbol of honesty and integrity.
        Every member of our team works with a trustful mindset and brings a fast-spirited
        energy to every challenge. We know that success only comes through consistent work and
        a cooperative approach that respects both our clients and our partners.
        
        The deep bond within our organization reflects our unity and shared purpose.
        We have always focused on building long-term relationships through honesty and reliability.
        With a clear vision and a strong foundation, TRS Group continues to grow — driven by passion, discipline,
        and a commitment to deliver the best.
      `,
    },
    {
      name: "Bristi Day",
      position: "Director",
      image: "/founders/TRS GROUP 3.jpg",
      phoneNumber: "+8801711-772286",
      email: "bristi@trsgroup-bd.com",
      message: `
TRS Group has always been a company where Honesty and Integrity come before everything else. I have witnessed how our trustful relationships with clients and partners have helped us grow stronger year after year. Our fast and spirit attitude keeps us motivated to achieve more, while our dedication to quality Work ensures we always deliver on our promises.

What I admire most about TRS Group is the cooperative environment that connects our entire team and the deep bondness we share across every level of the organization. Together, we continue to expand our services and strengthen our reputation by staying true to our values of Honesty and Integrity. These principles are not just words for us — they are the spirit of who we are.
      `,
    },

    {
      name: "Maysha Rahman Sraya",
      position: "Director",
      image: "/founders/maysha rahman sraya.png",
      phoneNumber: "+8801873-936717",
      email: "maysha@trsgroup-bd.com",
      message: `
At TRS Group, we are more than just a business — we are a community rooted in trust and dedication. Our relationships with clients and partners are built on a foundation of transparency, hard work, and a shared drive for excellence. We believe that open communication and collaboration are the cornerstones of lasting partnerships and mutual growth.

Our commitment to our customers is unwavering. By prioritizing reliability, honesty, and responsiveness in every interaction, we continue to nurture strong connections and deliver meaningful results. Guided by integrity, [Your Company Name] strives to provide innovative solutions, exceptional quality, and efficient service at every step of our journey.
      `,
    },
  ];
  const locations = [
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
      ports: ["Benapole Land Port", "Bhomra Land Port", "Burimari Land Port"],
      services: [
        "Land Border Import & Export Clearance",
        "Transit & Transshipment Services",
        "Truck and Container Movement Management",
      ],
    },
    {
      zone: "Sylhet Customs House",
      ports: ["Osmani International Airport, Sylhet", "Tamabil Land Port"],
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
  ];
  return (
    <div className="min-h-screen bg-green-50">
      {/* Hero Section */}
      <section className=" relative bg-gradient-to-br from-green-900 via-green-900 to-green-800 text-white overflow-hidden -mt-6">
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
                <div className="mb-4 text-center">
                  <h2
                    className="font-ethnocentric text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
                    style={{
                      WebkitTextFillColor: "white",
                      WebkitTextStroke: "2px #006400", // dark green stroke
                      filter: "drop-shadow(0 2px 4px rgba(0, 100, 0, 0.4))", // dark green shadow
                      textShadow:
                        "0 0 20px rgba(0, 100, 0, 0.6), 0 0 40px rgba(0, 100, 0, 0.3)", // dark green glow
                    }}
                  >
                    PROMICO LOGISTIC BANGLADESH LTD.
                  </h2>

                  <div className="h-1 bg-gradient-to-r from-transparent via-green-600 to-transparent mt-2 w-3/4 mx-auto rounded-full animate-pulse"></div>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Reliable Freight Forwarding Solutions in Bangladesh
                </h1>
                <p className="mt-6 text-xl text-white leading-relaxed">
                  Based in Bangladesh,{" "}
                  <strong>PROMICO LOGISTIC BANGLADESH LTD.</strong> is a
                  <strong> professional Freight Forwarder</strong> providing
                  end-to-end services including{" "}
                  <strong>
                    sea, air, and land freight forwarding, import/export
                    documentation, and cargo management
                  </strong>
                  . We ensure{" "}
                  <strong>
                    efficient, compliant, and timely delivery of goods
                  </strong>{" "}
                  for businesses across the country.
                </p>
                <div className="mt-8 flex flex-col justify-center sm:flex-row gap-4">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center bg-green-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-green-600 transition-all duration-200 shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/30"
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
                        { number: "20k+", label: "Shipments Handled" },
                        { number: "9", label: "Customs Zones Covered" },
                        { number: "100%", label: "On-Time Delivery Rate" },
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
      <section className="pt-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
            About PROMICO LOGISTIC BANGLADESH LTD.
          </h2>
          <p className="pb-10 text-center text-xl text-gray-700 leading-relaxed">
            Streamlining Global Trade — Your Trusted Freight Forwarding Partner
            in Bangladesh.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-8 py-4">
              {/* Description */}
              <div className="bg-gradient-to-br from-emerald-50 to-green-100 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-sky-200 rounded-xl p-6">
                <p className="text-lg text-gray-700 leading-relaxed md:text-justify">
                  <strong>PROMICO LOGISTIC BANGLADESH LTD.</strong> is a leading{" "}
                  <strong>Freight Forwarder</strong> based in{" "}
                  <strong>Bangladesh</strong>, offering comprehensive
                  <strong> sea, air, and land freight solutions</strong> for
                  businesses of all sizes. <br />
                  <br />
                  With extensive experience and{" "}
                  <strong>trusted partnerships</strong> with shipping lines,
                  airlines, and customs authorities, we ensure that your{" "}
                  <strong>imports and exports</strong> are handled
                  <strong> efficiently, securely, and on time</strong> across
                  all major ports and airports nationwide. <br />
                  <br />
                  Our expert team manages documentation, cargo handling, customs
                  compliance, and shipment tracking, helping you{" "}
                  <strong>
                    minimize delays, reduce costs, and maintain regulatory
                    compliance
                  </strong>
                  . <br />
                  <br />
                  Whether you are a small business or a large enterprise,{" "}
                  <strong>PROMICO LOGISTIC BANGLADESH LTD.</strong> delivers
                  <strong>
                    {" "}
                    reliable, professional, and end-to-end freight forwarding
                    solutions
                  </strong>{" "}
                  that keep your trade operations running smoothly.
                </p>
              </div>
            </div>

            {/* Right Image Section */}
            <div className="relative py-4">
              <div className="relative bg-white rounded-2xl p-8 shadow-lg shadow-green-300 hover:shadow-xl transition-all duration-300">
                <Image
                  src="/Assets/promico-logo.png"
                  alt="PROMICO LOGISTIC BANGLADESH LTD."
                  width={600}
                  height={500}
                  className="w-full rounded-xl"
                />

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-4 right-50 bg-emerald-700 text-white px-6 py-3 rounded-xl shadow-lg z-10">
                  <div className="text-center">
                    <div className="font-bold text-lg">10+ Years</div>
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
      <section id="services" className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Our Services
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive Freight Forwarding solutions for your import and
              export needs.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                img: "/Assets/services/sea fright.jpg",
                title: "Sea Freight",
                slug: "freight-forwarding",
                desc: "Reliable FCL/LCL services across global sea routes with timely delivery and documentation support.",
                features: [
                  "FCL & LCL Services",
                  "Port Handling & Coordination",
                  "Shipping Documentation",
                ],
              },
              {
                img: "/Assets/services/air frieght.jpg",
                title: "Air Freight",
                slug: "freight-forwarding",
                desc: "Fast and secure air cargo services with customs clearance, door-to-door delivery, and real-time shipment tracking.",
                features: [
                  "Express Air Cargo",
                  "Customs Clearance",
                  "Door-to-Door Delivery",
                ],
              },
              {
                img: "/Assets/services/land transportaion.jpg",
                title: "Land Transportation",
                slug: "Transportion",
                desc: "Domestic and cross-border trucking solutions with modern fleet management and real-time cargo monitoring.",
                features: [
                  "Cross-Border Transport",
                  "Real-time Tracking",
                  "FTL & LTL Options",
                ],
              },
              {
                img: "/Assets/services/Warehousing.jpg",
                title: "Warehousing",
                slug: "Importar-Exporter-Supplier",
                desc: "Secure storage facilities with inventory management, bonded warehousing, and distribution support.",
                features: [
                  "Bonded & Non-Bonded Storage",
                  "Inventory Management",
                  "Distribution Support",
                ],
              },
              {
                img: "/Assets/services/customeClearence.jpg",
                title: "Customs Clearance",
                slug: "Customs-Clearing-Forwarding",
                desc: "Expert customs brokerage and compliance support for smooth import and export clearance.",
                features: [
                  "Customs Brokerage",
                  "Documentation",
                  "Regulatory Compliance",
                ],
              },
              {
                img: "/Assets/services/project cargo.jpg",
                title: "Project Cargo",
                slug: "Transportion",
                desc: "Specialized handling and logistics solutions for oversized, heavy-lift, or complex shipments.",
                features: [
                  "Heavy-Lift Handling",
                  "Oversized Cargo",
                  "Specialized Logistics",
                ],
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-emerald-100 to-green-200 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow border border-green-200 group"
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
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/our-services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-green-700 font-semibold group-hover:text-green-800 transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Industries We Serve
            </h2>
            <p className="text-lg text-slate-600">
              PROMICO LOGISTIC BANGLADESH LTD. provides specialized freight
              forwarding and logistics solutions tailored for diverse industry
              needs.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                img: "/Assets/services/Manufacturing.jpg",
                name: "Manufacturing",
                desc: "Seamless import/export logistics for raw materials and finished goods",
                features: [
                  "JIT Delivery",
                  "Supply Chain Management",
                  "Reliable Freight",
                ],
                clients: "100+ Manufacturers",
              },
              {
                img: "/Assets/services/garments.jpg",
                name: "Garments & Textiles",
                desc: "Efficient logistics for apparel, fabrics, and fashion supply chains",
                features: [
                  "Hanger Services",
                  "Fast Turnaround",
                  "Custom Handling",
                ],
                clients: "80+ Garment Factories",
              },
              {
                img: "/Assets/services/electric.jpg",
                name: "Electronics & Electric",
                desc: "Safe handling for sensitive tech products with temperature control",
                features: [
                  "ESD Protection",
                  "Temperature Controlled",
                  "Secure Handling",
                ],
                clients: "50+ Electronics Companies",
              },
              {
                img: "/Assets/services/pharmaci.jpg",
                name: "Pharmaceuticals",
                desc: "Cold chain and GDP-compliant logistics for pharma and healthcare",
                features: [
                  "Temperature Control",
                  "GDP Compliance",
                  "Timely Delivery",
                ],
                clients: "30+ Pharma Companies",
              },
            ].map((industry, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-emerald-100 to-green-200 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow border border-green-200 group"
              >
                <div className="mb-6 overflow-hidden rounded-2xl shadow-sm group-hover:shadow-md transition-shadow">
                  <Image
                    src={industry.img}
                    alt={industry.name}
                    width={500}
                    height={300}
                    className="w-full h-36 object-cover"
                  />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {industry.name}
                </h3>
                <p className="text-slate-700 mb-4">{industry.desc}</p>
                <div className="text-sm text-emerald-600 font-semibold mb-4">
                  {industry.clients}
                </div>
                <ul className="space-y-2">
                  {industry.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle className="w-3 h-3 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Network Coverage */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Our Network Coverage
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive coverage across all major Customs Zones and Ports in
              Bangladesh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location, index) => (
              <div
                key={index}
                className="shadow-lg bg-gradient-to-br from-green-200 to-green-100 rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-shadow group"
              >
                {/* Icon instead of Image */}
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:shadow-md transition-all">
                  <MapPin className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {location.zone}
                </h3>

                <div className="mb-4">
                  <h4 className="font-semibold text-slate-700 mb-2">
                    Ports Covered:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {location.ports.map((port, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-white border border-slate-200 rounded-full text-sm text-slate-700"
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
                        <CheckCircle className="w-3 h-3 text-emerald-500" />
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

      {/* Why Work With Us */}
      <section className="px-4 bg-green-50 pb-20 pt-10">
        <section className="max-w-7xl mx-auto lg:p-15 p-6 rounded-4xl shadow-2xl bg-gradient-to-br from-emerald-900 to-green-900 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-4xl mx-auto mb-8">
              <h2 className="pb-4 text-center text-3xl lg:text-5xl font-extrabold text-white font-serif tracking-wide leading-tight">
                Why To Choose Us
              </h2>
              <p className="text-lg text-slate-300">
                Trusted Freight Forwarding Experts in Bangladesh, providing
                seamless import/export operations, efficient documentation, and
                secure cargo handling across all major ports and borders.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Clock,
                  title: "Timely Delivery",
                  desc: "Fast and efficient freight forwarding services to meet deadlines and ensure smooth transit.",
                },
                {
                  icon: Shield,
                  title: "Secure Handling",
                  desc: "Ensuring your shipments are safely managed throughout transportation and customs clearance.",
                },
                {
                  icon: Users,
                  title: "Expert Team",
                  desc: "Experienced logistics professionals handling documentation, compliance, and freight operations.",
                },
                {
                  icon: Target,
                  title: "Custom Solutions",
                  desc: "Tailored freight forwarding solutions for businesses of all sizes, ensuring regulatory compliance and efficiency.",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="text-center group rounded-2xl md:p-10 p-4 border border-white/20 bg-white/10 backdrop-blur-md shadow-lg shadow-emerald-300/20 transition-all duration-300 hover:scale-105"
                >
                  <div className="w-16 h-16 bg-emerald-400/90 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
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
                className="inline-flex items-center justify-center bg-emerald-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-emerald-600 transition-all duration-200 shadow-lg shadow-emerald-500/25"
              >
                Contact Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </section>
      {/* <Testimonials accentColor="green" />
      <Client color="green" /> */}
      {/* Founders Section */}

      <section className="bg-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Meet The Founders
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Guided by industry pioneers with decades of combined experience in
              global freight forwarding, customs clearance, and logistics
              solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {leadership.map((leader, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-emerald-50 to-green-100  group relative bg-white rounded-3xl border-2 border-emerald-600 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden shadow-lg"
              >
                {/* Leader Image */}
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
                    <p className="font-semibold text-emerald-600 mb-3">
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
                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <p className="font-semibold text-gray-800">
                      Warm regards,
                      <br />
                      <span className="text-emerald-600">{leader.name}</span>
                      <br />
                      {leader.position}, PROMICO LOGISTIC BANGLADESH LTD.
                      <br />
                      {leader.phoneNumber && (
                        <>
                          Phone:{" "}
                          <a
                            href={`tel:${leader.phoneNumber}`}
                            className="text-emerald-600 hover:underline"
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
                            className="text-emerald-600 hover:underline"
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
    </div>
  );
}
