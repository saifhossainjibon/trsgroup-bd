"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  // Scissors,
  Truck,
  Award,
  Users,
  Clock,
  ArrowRight,
  Star,
  Heart,
  Shield,
  Package,
} from "lucide-react";
// import Founders from "@/app/components/Founders";
// import Testimonials from "@/app/components/important";
import Mission from "@/app/components/Mission";
import Image from "next/image";
// import Client from "@/app/components/client";
export default function RRFashionsPage() {
  const [activeCategory, setActiveCategory] = useState(0);

  const productCategories = [
    {
      name: "Knitwear",
      products: ["Sweaters", "Cardigans", "Knit Tops", "Knit Dresses"],
      materials: ["Cotton", "Wool", "Acrylic", "Blends"],
      features: ["Comfortable", "Stretchable", "Breathable"],
    },
    {
      name: "Woven",
      products: ["Shirts", "Trousers", "Blazers", "Skirts"],
      materials: ["Cotton", "Linen", "Polyester", "Silk"],
      features: ["Structured", "Durable", "Professional"],
    },
    {
      name: "Denim",
      products: ["Jeans", "Jackets", "Shorts", "Skirts"],
      materials: ["Denim", "Stretch Denim", "Raw Denim"],
      features: ["Durable", "Trendy", "Versatile"],
    },
    {
      name: "Accessories",
      products: ["Bags", "Scarves", "Belts", "Hats"],
      materials: ["Leather", "Fabric", "Straw", "Metal"],
      features: ["Complementary", "Stylish", "Functional"],
    },
  ];
  const leadership = [
    {
      name: "Muhammad Rafiqul Islam",
      position: "Proprietor",
      phoneNumber: "+8801711-778444",
      email: "rafiqul@trsgroup-bd.com",
      image: "/founders/TRS GROUP 5.jpg",
      message: `
        As the Managing Director of R.R Fashions, I take great pride in our commitment to honesty,
        integrity, and trustful business practices. Every success we achieve
        is built upon the strong foundation of teamwork, responsibility, and dedication to work.
        Our team performs with fast spirit, always striving to exceed expectations while
        maintaining ethical standards in everything we do.
        
        The bond between our organization and our clients is what truly sets us apart.
        We have built this trust over years of cooperative work and sincere effort.
        R.R Fashions will always move forward with a spirit of innovation and integrity,
        ensuring our services remain dependable and efficient for both domestic and international markets.
      `,
    },
  ];
  return (
    <div className="min-h-screen bg-green-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white overflow-hidden -mt-6">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
        <div
          className="relative mx-auto bg-black/20"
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
                <div className="mb-4 text-4xl md:text-5xl">
                  <h2
                    className="font-ethnocentric"
                    style={{
                      WebkitTextFillColor: "white",
                      WebkitTextStroke: "2px #22c55e",
                      filter: "drop-shadow(0 2px 4px rgba(34, 197, 94, 0.4))",
                      textShadow:
                        "0 0 20px rgba(34, 197, 94, 0.6), 0 0 40px rgba(34, 197, 94, 0.3)",
                    }}
                  >
                    R.R. FASHIONS
                  </h2>
                  <div className="h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent mt-2 w-3/4 mx-auto rounded-full animate-pulse"></div>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Trusted Importer, Exporter, Supplier & Premium Garment
                  Manufacturer
                </h1>

                <p className="mt-6 text-xl text-white leading-relaxed">
                  Based in Bangladesh, <strong>R.R. FASHIONS</strong> is a
                  <strong>
                    {" "}
                    trusted Importer, Exporter, Supplier & Premium Garment
                    Manufacturer
                  </strong>
                  , delivering high-quality apparel, raw materials, and garment
                  solutions to global markets. We ensure{" "}
                  <strong>
                    efficient, compliant, and seamless transactions
                  </strong>{" "}
                  for businesses of all sizes.
                </p>

                <div className="mt-8 flex flex-col justify-center sm:flex-row gap-4">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center bg-green-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-green-600 transition-all duration-200 shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30"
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
                        { number: "25+", label: "Markets Served Worldwide" },
                        { number: "100%", label: "Client Satisfaction" },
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
            About R.R. FASHIONS
          </h2>
          <p className="pb-10 text-center text-xl text-gray-700 leading-relaxed">
            Premium Garment Manufacturing & Global Trading — Your trusted
            partner in apparel import, export, and supply.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-8 py-4">
              {/* Description */}
              <div className="bg-gradient-to-br from-green-200 to-green-100 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-green-300 rounded-xl p-6">
                <p className="text-lg text-gray-700 leading-relaxed md:text-justify">
                  <strong>R.R. FASHIONS</strong> is a leading{" "}
                  <strong>
                    Importer, Exporter, Supplier & Premium Garment Manufacturer
                  </strong>{" "}
                  based in Bangladesh. We specialize in delivering high-quality
                  garments, apparel raw materials, and tailored manufacturing
                  solutions to meet the needs of local and international
                  clients. <br />
                  <br />
                  With years of expertise and{" "}
                  <strong>trusted relationships</strong> with global buyers,
                  suppliers, and textile authorities, we ensure your{" "}
                  <strong>imports and exports</strong> are handled{" "}
                  <strong>efficiently, securely, and on time</strong>. <br />
                  <br />
                  Our dedicated team manages sourcing, quality control,
                  compliance checks, and supply chain logistics, helping you
                  reduce operational risks, minimize delays, and maintain
                  consistent product quality. <br />
                  <br />
                  Whether you are a retailer, wholesaler, or large enterprise,{" "}
                  <strong>R.R. FASHIONS</strong> provides{" "}
                  <strong>
                    reliable, professional, and hassle-free garment
                    manufacturing, import, export, and supply services
                  </strong>{" "}
                  that keep your business running smoothly and competitively.
                </p>
              </div>
            </div>

            {/* Right Image Section */}
            <div className="relative py-4">
              {/* Main Image Container */}
              <div className="relative bg-white rounded-2xl p-8 shadow-lg shadow-green-300 hover:shadow-xl transition-all duration-300">
                <Image
                  src="/Assets/rr-fashion-logo.png"
                  alt="R.R. FASHIONS"
                  width={600}
                  height={500}
                  className="w-full rounded-xl"
                />

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-12 right-50 bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg z-10">
                  <div className="text-center">
                    <div className="font-bold text-lg">15+ Years</div>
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
      <section id="services" className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="mb-4 text-center text-4xl lg:text-4xl xl:text-5xl font-extrabold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Our Services
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive Garment Manufacturing, Import, Export & Supply
              Solutions
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Package, // you can replace with an appropriate icon
                title: "Importer",
                desc: "Sourcing and importing high-quality fabrics, garments, and raw materials from trusted international suppliers.",
              },
              {
                icon: Truck,
                title: "Exporter",
                desc: "Reliable export services delivering premium garments and apparel products to global markets efficiently.",
              },
              {
                icon: Users,
                title: "Supplier",
                desc: "Trusted supplier of fabrics, apparel, and finished garments to retailers, wholesalers, and brands.",
              },
              {
                icon: Award,
                title: "Premium Garment Manufacturing",
                desc: "State-of-the-art manufacturing of premium garments with strict quality control and attention to detail.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:border-green-300 text-center"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-6 mx-auto">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section id="products" className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-center text-4xl lg:text-4xl xl:text-5xl font-extrabold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Product Categories
            </h2>
            <p className="text-lg text-slate-600">
              Explore our premium garments, apparel materials, and fashion
              products
            </p>
          </div>

          {/* Category Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {productCategories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveCategory(index)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === index
                    ? "bg-green-600 text-white shadow-lg shadow-green-500/25"
                    : "bg-white text-green-700 hover:bg-green-100"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Active Category Details */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  {productCategories[activeCategory].name}
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">
                      Products
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {productCategories[activeCategory].products.map(
                        (product, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-green-100 border border-green-200 rounded-full text-sm text-green-700"
                          >
                            {product}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">
                      Materials
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {productCategories[activeCategory].materials.map(
                        (material, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-green-100 border border-green-200 rounded-full text-sm text-green-700"
                          >
                            {material}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <h4 className="font-semibold text-slate-900 mb-4">
                  Key Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {productCategories[activeCategory].features.map(
                    (feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200"
                      >
                        <Star className="w-4 h-4 text-green-600" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    )
                  )}
                </div>

                <div className="bg-green-100 rounded-xl p-4 border border-green-200">
                  <h4 className="font-semibold text-slate-900 mb-2">
                    Production Capacity
                  </h4>
                  <p className="text-slate-700 text-sm">
                    Monthly production capacity: 15,000–20,000 garments
                    depending on design, material, and client requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing & Quality */}
      <section className="py-20 bg-green-50 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <h2 className="text-center text-4xl lg:text-4xl xl:text-5xl font-extrabold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Manufacturing & Quality Assurance
            </h2>
            <p className="text-lg text-slate-600">
              Excellence in every stitch, premium quality in every garment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Design & Sampling",
                description:
                  "Collaborative design process with clients and creation of high-quality garment samples for approval.",
              },
              {
                step: "2",
                title: "Material Sourcing",
                description:
                  "Procurement of premium fabrics and accessories from trusted suppliers to ensure durability and comfort.",
              },
              {
                step: "3",
                title: "Garment Manufacturing",
                description:
                  "Production of premium garments using advanced machinery combined with skilled craftsmanship for precision finishes.",
              },
              {
                step: "4",
                title: "Quality Inspection & Compliance",
                description:
                  "Rigorous multi-stage inspections to maintain consistent quality, compliance with international standards, and customer satisfaction.",
              },
            ].map((process, index) => (
              <div
                key={index}
                className="relative bg-white border border-emerald-100 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:border-emerald-300 hover:-translate-y-1 group"
              >
                {/* Decorative Glow Border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-200/10 to-green-100/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-50 border border-green-200 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner group-hover:scale-105 transition-transform duration-300">
                  <div className="text-2xl font-bold text-green-600">
                    {process.step}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  {process.title}
                </h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <h2 className="text-center text-4xl lg:text-4xl xl:text-5xl font-extrabold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Product Showcase
            </h2>
            <p className="text-lg text-slate-600">
              A glimpse of R.R. FASHIONS’ premium garment manufacturing and
              diverse product range
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { name: "TRS GROUP", img: "/Assets/cloth/1.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/2.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/3.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/4.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/5.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/6.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/7.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/8.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/9.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/10.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/11.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/12.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/13.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/14.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/15.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/16.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/17.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/18.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/19.jpg" },
              { name: "TRS GROUP", img: "/Assets/cloth/20.jpg" },
            ].map((item, index) => (
              <div
                key={index}
                className="aspect-square bg-slate-100 rounded-xl overflow-hidden border border-slate-200 hover:shadow-lg transition-shadow flex items-center justify-center"
              >
                <Image
                  src={item.img}
                  alt={item.name}
                  width={300}
                  height={300}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6">
        <section className="rounded-2xl max-w-7xl mx-auto py-20 bg-gradient-to-br from-green-900 to-green-800 text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="pb-4 text-center text-3xl lg:text-5xl font-extrabold text-white font-serif tracking-wide leading-tight">
                Why To Choose Us
              </h2>
              <p className="text-lg text-green-50">
                Premium garments, reliable supply, and ethical global
                manufacturing
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Award,
                  title: "Premium Quality",
                  desc: "High-quality garments and apparel raw materials crafted with precision for international and local clients",
                },
                {
                  icon: Clock,
                  title: "Timely Delivery",
                  desc: "Strict adherence to production schedules ensuring shipments reach clients on time",
                },
                {
                  icon: Shield,
                  title: "Ethical Production",
                  desc: "Safe working conditions, fair labor practices, and responsible sourcing in all manufacturing processes",
                },
                {
                  icon: Users,
                  title: "Skilled Workforce",
                  desc: "Experienced designers, tailors, and quality specialists ensuring exceptional output",
                },
                {
                  icon: Star,
                  title: "Competitive Pricing",
                  desc: "Affordable solutions for importers, exporters, and suppliers without compromising quality",
                },
                {
                  icon: Heart,
                  title: "Client-Focused Service",
                  desc: "Dedicated support, customized solutions, and strong relationships with all business partners",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="text-center group rounded-2xl p-10 border border-white/20 bg-white/10 backdrop-blur-md shadow-lg shadow-emerald-300/20 transition-all duration-300 hover:scale-105"
                >
                  <div className="w-16 h-16 bg-green-400/90 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
                    <benefit.icon className="w-8 h-8 text-white" />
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
          </div>
        </section>
      </section>

      {/* <Testimonials accentColor="green" />
      <Client color="green" /> */}

      {/* Founders Section */}
      <section className="bg-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-center text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-green-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Meet The Founders
            </h2>
          </div>

          <div className="grid md:grid-cols-1 gap-8">
            {leadership.map((leader, index) => (
              <div
                key={index}
                className=" group relative  bg-gradient-to-br from-emerald-50 to-green-100 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-emerald-600 hover:border-green-700  hover:-translate-y-2 overflow-hidden "
              >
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

                <div className="md:p-8 lg:p-8 p-4">
                  <div className="text-gray-700 text-base leading-relaxed space-y-4">
                    <p className="leading-7 md:text-justify">
                      {leader.message}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <p className="font-semibold text-gray-800">
                      Warm regards,
                      <br />
                      <span className="text-green-600">{leader.name}</span>
                      <br />
                      {leader.position}, R.R Fashions
                      <br />
                      {leader.phoneNumber && (
                        <>
                          Phone:{" "}
                          <a
                            href={`tel:${leader.phoneNumber}`}
                            className="text-green-600 hover:underline"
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
                            className="text-green-600 hover:underline"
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
