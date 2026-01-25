"use client";
import React from "react";
import Link from "next/link";
import {
  Globe,
  Clock,
  Shield,
  Truck,
  Sparkles,
  CheckCircle,
  Phone,
  ArrowRight,
  Users,
  Award,
  BarChart3,
  Target,
} from "lucide-react";
// import Image from "next/image";
// import Testimonials from "@/app/components/important";
import { WorldMap } from "@/app/components/ui/world-map";

const WorldWideCourierService: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 -mt-6">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
        <section className="relative flex items-end  overflow-hidden ">
          <div className="absolute inset-0 bg-[url('/Assets/contactbg.png')] bg-cover bg-center bg-no-repeat"></div>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative max-w-6xl  p-6">
            <div className="mt-4 inline-flex items-center gap-3 px-6 py-3 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 mb-8">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-white font-medium underline">
                Home / World Wide Courier Service
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Worldwide Courier
              <span className="block bg-gradient-to-r from-sky-300 to-blue-300 bg-clip-text text-transparent">
                Service
              </span>
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed mb-8">
              Fast, reliable, and secure document & parcel delivery across 15+
              countries. Your trusted partner for global logistics with
              real-time tracking and competitive rates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 ">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center bg-sky-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-sky-600 transition-all duration-200 shadow-lg shadow-sky-500/25"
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
                { number: "15+", label: "Countries Served" },
                { number: "50k+", label: "Annual Deliveries" },
                { number: "24/7", label: "Customer Support" },
                { number: "99.8%", label: "On-Time Delivery" },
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
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-16 items-center">
            <div>
              <h2 className="text-4xl  font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
                Global Courier Excellence
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Our Worldwide Courier Service ensures your documents and parcels
                reach any destination safely and on time. With strategic global
                courier partnerships and dedicated infrastructure, TRS provides
                unmatched reliability for businesses of all sizes.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                We understand the critical importance of timely communication in
                todays global economy. Our expertise in international shipping
                guarantees competitive rates, comprehensive insurance options,
                and end-to-end tracking for complete peace of mind.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  {
                    icon: Clock,
                    title: "24/7 Service",
                    desc: "Always available to handle your shipments",
                  },
                  {
                    icon: Globe,
                    title: "Global Coverage",
                    desc: "Partnered with leading courier networks",
                  },
                  {
                    icon: Award,
                    title: "Best Rates",
                    desc: "Competitive pricing with quality service",
                  },
                ].map((feature, index) => (
                  <div key={index} className="flex flex-col items-center justify-center text-center p-2 shadow-xl border border-sky-500/50 rounded-xl gap-3 bg-white">
                    <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0 ">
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

            {/* <div className="rounded-2xl p-8  bg-gradient-to-br from-sky-50 to-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-sky-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Global Partners
              </h3>
              <div className="grid lg:grid-cols-2 gap-6">
                {[
                  {
                    name: "FedEx",
                    specialty: "Express Delivery",
                    logo: "/Assets/logPartner/1.jpg",
                  },
                  {
                    name: "DHL",
                    specialty: "International",
                    logo: "/Assets/logPartner/2.jpg",
                  },
                  {
                    name: "UPS",
                    specialty: "Supply Chain",
                    logo: "/Assets/logPartner/3.jpg",
                  },
                  {
                    name: "ARAMEX",
                    specialty: "Middle East",
                    logo: "/Assets/logPartner/4.jpg",
                  },
                  {
                    name: "TNT",
                    specialty: "Road Network",
                    logo: "/Assets/logPartner/5.jpg",
                  },
                  {
                    name: "EMS",
                    specialty: "Postal",
                    logo: "/Assets/logPartner/6.jpg",
                  },
                ].map((partner, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200 hover:border-sky-300 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <div className="w-16 h-16 flex items-center justify-center rounded-lg overflow-hidden bg-slate-50">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={64}
                        height={64}
                        className="object-contain w-full h-full"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">
                        {partner.name}
                      </div>
                      <div className="text-sm text-slate-600">
                        {partner.specialty}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Enhanced Key Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Key Features & Benefits
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive courier solutions designed for your business needs
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Shield,
                title: "Secure Document Delivery",
                desc: "Encrypted handling and tracking for confidential documents",
                features: [
                  "Confidential Handling",
                  "Digital Tracking",
                  "Secure Storage",
                ],
              },
              {
                icon: Truck,
                title: "Parcel Pickup Service",
                desc: "Convenient pickup from your location with flexible scheduling",
                features: [
                  "Flexible Scheduling",
                  "Multiple Locations",
                  "Quick Response",
                ],
              },
              {
                icon: BarChart3,
                title: "Real-Time Tracking",
                desc: "Live tracking updates from pickup to final delivery",
                features: ["Live Updates", "SMS Alerts", "Online Portal"],
              },
              {
                icon: Globe,
                title: "International Express",
                desc: "Fast international delivery with customs clearance",
                features: [
                  "Express Service",
                  "Customs Support",
                  "Door-to-Door",
                ],
              },
              {
                icon: Users,
                title: "Dedicated Support",
                desc: "Personal account management and 24/7 customer service",
                features: [
                  "Account Manager",
                  "24/7 Support",
                  "Quick Resolution",
                ],
              },
              {
                icon: Award,
                title: "Insurance Coverage",
                desc: "Comprehensive insurance options for valuable shipments",
                features: [
                  "Full Value Coverage",
                  "Risk Management",
                  "Claims Support",
                ],
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-6 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:shadow-md transition-all">
                  <feature.icon className="w-8 h-8 text-sky-600" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-slate-700 mb-4">{feature.desc}</p>

                <ul className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle className="w-3 h-3 text-sky-500" />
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
      <section id="process" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600">
              Simple, efficient process for global document and parcel delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Request Quote",
                description:
                  "Submit your shipment details online or contact our team",
                icon: Phone,
                details: ["Online Form", "Phone Support", "Instant Quotes"],
              },
              {
                step: "2",
                title: "Schedule Pickup",
                description:
                  "Our team collects from your location at preferred time",
                icon: Truck,
                details: [
                  "Flexible Timing",
                  "Multiple Locations",
                  "Quick Response",
                ],
              },
              {
                step: "3",
                title: "Documentation & Shipping",
                description: "We handle all customs and shipping documentation",
                icon: Shield,
                details: [
                  "Customs Clearance",
                  "Document Preparation",
                  "Secure Handling",
                ],
              },
              {
                step: "4",
                title: "Delivery & Tracking",
                description: "Real-time tracking with delivery confirmation",
                icon: CheckCircle,
                details: ["Live Tracking", "SMS Updates", "Proof of Delivery"],
              },
            ].map((process, index) => (
              <div
                key={index}
                className="shadow-sky-300/30 shadow-2xl text-center group border border-sky-300 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="relative mb-6">
                  <div className="border border-sky-300 w-20 h-20 bg-sky-100 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-sky-200 transition-colors">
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
      <section className="py-20 relative bg-gray-50">
        {/* Subtle background gradient glow */}
        {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.08),transparent_70%)] pointer-events-none" /> */}

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg text-slate-600">
              Specialized courier solutions for diverse business requirements
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                industry: "Garments & Textiles",
                icon: "👕",
                services: [
                  "Sample Delivery",
                  "Document Exchange",
                  "Urgent Parcels",
                ],
              },
              {
                industry: "Electronics",
                icon: "📱",
                services: [
                  "Component Shipping",
                  "Documentation",
                  "Time-Sensitive",
                ],
              },
              {
                industry: "Pharmaceuticals",
                icon: "💊",
                services: [
                  "Medical Documents",
                  "Regulatory Files",
                  "Urgent Supplies",
                ],
              },
              {
                industry: "E-commerce",
                icon: "🛒",
                services: ["Product Samples", "Returns", "International"],
              },
              {
                industry: "Corporate",
                icon: "💼",
                services: [
                  "Legal Documents",
                  "Contracts",
                  "Confidential Files",
                ],
              },
            ].map((item, index) => (
              <div
                key={index}
                className="relative group bg-white rounded-2xl p-6 border border-sky-400 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 overflow-hidden"
              >
                {/* Animated gradient border effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-100 to-emerald-50 opacity-1000  transition-opacity duration-500 rounded-2xl" />

                {/* Card content */}
                <div className="relative z-10 text-center">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-4 text-lg">
                    {item.industry}
                  </h3>
                  <ul className="space-y-2">
                    {item.services.map((service, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-slate-600 flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4 text-sky-500 group-hover:text-emerald-500 transition-colors duration-300" />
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

      {/* Service Coverage */}
      {/* <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className=" text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Our Global Presence
            </h2>
            <p className="text-xl text-gray-600 max-w-5xl mx-auto">
              With a network spanning 195+ countries, we&apos;re truly global in
              reach and local in expertise.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
            <div className="relative h-96 mb-8">
              <WorldMap
                dots={[
                  {
                    start: {
                      lat: 64.2008,
                      lng: -149.4937,
                    }, // Alaska (Fairbanks)
                    end: {
                      lat: 34.0522,
                      lng: -118.2437,
                    }, // Los Angeles
                  },
                  {
                    start: { lat: 64.2008, lng: -149.4937 }, // Alaska (Fairbanks)
                    end: { lat: -15.7975, lng: -47.8919 }, // Brazil (Brasília)
                  },
                  {
                    start: { lat: -15.7975, lng: -47.8919 }, // Brazil (Brasília)
                    end: { lat: 38.7223, lng: -9.1393 }, // Lisbon
                  },
                  {
                    start: { lat: 51.5074, lng: -0.1278 }, // London
                    end: { lat: 28.6139, lng: 77.209 }, // New Delhi
                  },
                  {
                    start: { lat: 28.6139, lng: 77.209 }, // New Delhi
                    end: { lat: 43.1332, lng: 131.9113 }, // Vladivostok
                  },
                  {
                    start: { lat: 28.6139, lng: 77.209 }, // New Delhi
                    end: { lat: -1.2921, lng: 36.8219 }, // Nairobi
                  },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {[
                {
                  region: "Asia Pacific",
                  countries: [
                    "China",
                    "Singapore",
                    "Hong Kong",
                    "Japan",
                    "Malaysia",
                  ],
                  delivery: "1-3 Days",
                },
                {
                  region: "Middle East",
                  countries: ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman"],
                  delivery: "2-4 Days",
                },
                {
                  region: "Europe",
                  countries: [
                    "UK",
                    "Germany",
                    "France",
                    "Italy",
                    "Netherlands",
                  ],
                  delivery: "2-5 Days",
                },
                {
                  region: "Americas",
                  countries: ["USA", "Canada", "Brazil", "Mexico"],
                  delivery: "3-6 Days",
                },
              ].map((region, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-6 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-4">
                    <Globe className="w-6 h-6 text-sky-600" />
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
                        <CheckCircle className="w-3 h-3 text-sky-500" />
                        {country}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm bg-sky-100 text-sky-800 px-3 py-1 rounded-full font-medium inline-block">
                    {region.delivery} Delivery
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}
<section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Header */}
    <div className="text-center mb-12 sm:mb-16">
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
        Our Global Presence
      </h2>
      <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl md:max-w-5xl mx-auto px-2">
        With a network spanning 195+ countries, we&apos;re truly global in reach and local in expertise.
      </p>
    </div>

    {/* Map container */}
    <div className="bg-white rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg border border-gray-100">
      <div className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] mb-6 sm:mb-8">
        <WorldMap
          dots={[
            { start: { lat: 64.2008, lng: -149.4937 }, end: { lat: 34.0522, lng: -118.2437 } }, // Alaska → LA
            { start: { lat: 64.2008, lng: -149.4937 }, end: { lat: -15.7975, lng: -47.8919 } }, // Alaska → Brazil
            { start: { lat: -15.7975, lng: -47.8919 }, end: { lat: 38.7223, lng: -9.1393 } }, // Brazil → Lisbon
            { start: { lat: 51.5074, lng: -0.1278 }, end: { lat: 28.6139, lng: 77.209 } }, // London → New Delhi
            { start: { lat: 28.6139, lng: 77.209 }, end: { lat: 43.1332, lng: 131.9113 } }, // New Delhi → Vladivostok
            { start: { lat: 28.6139, lng: 77.209 }, end: { lat: -1.2921, lng: 36.8219 } }, // New Delhi → Nairobi
          ]}
        />
      </div>

      {/* Region cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
        {[
          {
            region: "Asia Pacific",
            countries: ["China", "Singapore", "Hong Kong", "Japan", "Malaysia"],
            delivery: "1-3 Days",
          },
          {
            region: "Middle East",
            countries: ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman"],
            delivery: "2-4 Days",
          },
          {
            region: "Europe",
            countries: ["UK", "Germany", "France", "Italy", "Netherlands"],
            delivery: "2-5 Days",
          },
          {
            region: "Americas",
            countries: ["USA", "Canada", "Brazil", "Mexico"],
            delivery: "3-6 Days",
          },
        ].map((region, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-5 sm:p-6 lg:p-8 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-4 mx-auto sm:mx-0">
              <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-sky-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 text-center sm:text-left">
              {region.region}
            </h3>
            <div className="space-y-2 mb-4">
              {region.countries.map((country, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center sm:justify-start gap-2 text-sm sm:text-base text-slate-600"
                >
                  <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-500" />
                  {country}
                </div>
              ))}
            </div>
            <div className="text-xs sm:text-sm bg-sky-100 text-sky-800 px-3 py-1 rounded-full font-medium inline-block">
              {region.delivery} Delivery
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

      {/* Enhanced Why Choose Us */}
      <section className="px-4 bg-gray-50 pb-20">
        <section className="max-w-7xl mx-auto py-15 px-4  rounded-4xl shadow-2xl  bg-gradient-to-br from-slate-900 to-blue-900 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-4xl mx-auto mb-8">
              <h2 className="pb-4 text-center text-4xl lg:text-5xl font-extrabold text-white font-serif tracking-wide leading-tight">
                Why To Choose Us
              </h2>

              <p className="text-xl text-slate-300">
                Decades of experience, global partnerships, and unwavering
                commitment to excellence
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Clock,
                  title: "Fast Delivery",
                  desc: "Express services with guaranteed timeframes",
                },
                {
                  icon: Shield,
                  title: "Secure Handling",
                  desc: "Complete security for confidential documents",
                },
                {
                  icon: Users,
                  title: "Expert Team",
                  desc: "Experienced professionals managing your shipments",
                },
                {
                  icon: Target,
                  title: "Custom Solutions",
                  desc: "Tailored services for specific business needs",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="text-center group rounded-2xl p-10 border border-white/20 bg-white/10 backdrop-blur-md shadow-lg shadow-sky-300/20 transition-all duration-300 hover:scale-105"
                  // className="text-center group bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-10 border border-white/20 bg-white/10 backdrop-blur-md shadow-lg shadow-sky-300/20 transition-all duration-300 hover:scale-105"
                >
                  {/* bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-6 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group */}
                  <div className="w-16 h-16 bg-sky-400/90 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-100 text-sm leading-relaxed">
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

      {/* Enhanced Testimonials */}
      {/* <section className="pb-10">
        <Testimonials />
      </section> */}
    </div>
  );
};
export default WorldWideCourierService;
