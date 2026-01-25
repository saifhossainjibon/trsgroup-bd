"use client";
import Link from "next/link";
import {
  Globe,
  Shield,
  Clock,
  Users,
  Award,
  CheckCircle,
  ArrowRight,
  Target,
  Building,
  Truck,
  Package,
} from "lucide-react";
import Image from "next/image";
import Founders from "@/app/components/Founders";
import Mission from "@/app/components/Mission";
// import Client from "@/app/components/client";
// import Testimonials from "@/app/components/important";
export default function TRSGlobalPage() {
  const services = [
    {
      slug: "worldwide-courier-service",
      img: "/Assets/services/6.jpg",
      title: "Domestic & International Courier",
      desc: "Fast, secure, and trackable delivery of parcels and documents across Bangladesh and worldwide. We ensure timely delivery with end-to-end tracking and safe handling.",
      features: [
        "Nationwide Pickup & Delivery",
        "Global Courier Network",
        "Real-Time Tracking",
      ],
    },
    {
      slug: "Importar-Exporter-Supplier",
      img: "/Assets/services/3.jpg",
      title: "Import Services",
      desc: "We manage the full import process including sourcing, documentation, and customs clearance—helping your business bring goods into Bangladesh efficiently and legally.",
      features: [
        "Product Sourcing",
        "Customs Clearance",
        "Freight Coordination",
      ],
    },
    {
      slug: "Importar-Exporter-Supplier",
      img: "/Assets/services/2.jpg",
      title: "Export Services",
      desc: "Reliable export management for your products — from documentation and packaging to international shipping and delivery, ensuring smooth global trade.",
      features: [
        "Export Documentation",
        "Global Shipping Support",
        "Trade Compliance",
      ],
    },
    {
      slug: "Importar-Exporter-Supplier",
      img: "/Assets/services/7.jpg",
      title: "Supply & Distribution",
      desc: "We act as a trusted supplier of goods and materials, ensuring quality sourcing and on-time distribution for businesses across various industries.",
      features: ["Verified Suppliers", "Bulk Procurement", "Quality Assurance"],
    },
    {
      slug: "Transportion",
      img: "/Assets/services/4.jpg",
      title: "Transport & Logistics",
      desc: "Comprehensive transportation solutions including road, air, and sea freight — designed for efficiency, safety, and cost optimization.",
      features: [
        "Nationwide Fleet Support",
        "Door-to-Door Delivery",
        "Multi-Modal Transport",
      ],
    },
    {
      slug: "Indentor-&-Out-Sourcing",
      img: "/Assets/services/5.jpg",
      title: "Indenting & Outsourcing",
      desc: "We connect local buyers with global manufacturers, managing indenting, sourcing, and outsourcing services with professionalism and transparency.",
      features: [
        "Global Vendor Network",
        "Procurement Services",
        "End-to-End Project Management",
      ],
    },
  ];
  return (
    <div className=" bg-gray-50 ">
      {/* Hero Section */}
      <section className=" relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden -mt-6">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>
        <div
          className="relative mx-auto bg-black/100"
          style={{
            backgroundImage: ` url('/Assets/herobanner2.png')`,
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
                    TRS Global Services Ltd.
                  </h2>
                  <div className="h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent mt-2 w-3/4 mx-auto rounded-full animate-pulse"></div>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Global Logistics Excellence
                </h1>
                <p className="mt-6 text-xl text-white  leading-relaxed">
                  Based in Bangladesh, TRS Global Services Ltd. provides
                  world-class
                  <strong>
                    {" "}
                    Domestic & International Courier Services, Import, Export,
                    Supply, Transport, Indenting,
                  </strong>{" "}
                  and <strong>Outsourcing Solutions</strong>. Connecting 20+
                  countries with reliable logistics, we deliver seamless trade
                  experiences and over{" "}
                  <strong>50,000 successful shipments annually</strong>.
                </p>
                <div className="mt-8 flex flex-col justify-center sm:flex-row gap-4">
                  <Link
                    href="#contact"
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
                        { number: "20+", label: "Countries Served" },
                        { number: "50k+", label: "Annual Deliveries" },
                        { number: "14", label: "Years Experience" },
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className=" bg-gray-50 ">
        <div className="container mx-auto px-4 md:px-6 pt-6">
  
          <h2 className="pb-10 text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
            About TRS Global Services Ltd.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-8 py-4">
              {/* Description */}
              <div className=" bg-gradient-to-br from-sky-50 to-blue-100  shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-sky-200 rounded-xl p-6 ">
                <p className="text-lg text-gray-700 leading-relaxed md:text-justify">
                  Established in 2010,{" "}
                  <strong className="text-gray-900">
                    TRS Global Services Ltd.
                  </strong>{" "}
                  is a trusted name in logistics, trade, and global supply chain
                  management based in <strong>Bangladesh</strong>. Over the
                  years, we have expanded from a specialized courier company to
                  a fully integrated service provider offering{" "}
                  <strong>
                    Domestic & International Courier Services, Import, Export,
                    Supply, Transportation, Indenting, and Outsourcing Solutions
                  </strong>
                  .
                </p>

                <p className="text-lg text-gray-700 leading-relaxed mt-4 md:text-justify">
                  With a strong global network covering{" "}
                  <strong>20+ countries</strong>, we deliver fast, secure, and
                  cost-effective logistics services that connect businesses and
                  individuals worldwide. Our commitment to excellence,
                  reliability, and customer satisfaction has positioned us as a
                  leading partner for both domestic and international clients.
                </p>

                <p className="text-lg text-gray-700 leading-relaxed mt-4 md:text-justify">
                  At{" "}
                  <strong className="text-gray-900">
                    TRS Global Services Ltd.
                  </strong>
                  , we pride ourselves on innovation and integrity. Whether it’s
                  handling time-sensitive courier shipments, managing
                  import/export operations, or providing end-to-end outsourcing
                  solutions — our team ensures quality, compliance, and
                  transparency at every step.
                </p>
              </div>
            </div>

            {/* Right Image Section */}
            <div className="relative py-4">
              {/* Main Image Container */}
              <div className=" relative bg-white rounded-2xl p-8 shadow-lg shadow-blue-300 hover:shadow-xl transition-all duration-300 ">
                <Image
                  src="/Assets/trs-global-logo1.png"
                  alt="TRS Global Services Ltd."
                  width={600}
                  height={500}
                  className="w-full rounded-xl "
                />

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-10 right-50 bg-blue-900 text-white px-6 py-3 rounded-xl shadow-lg z-10">
                  <div className="text-center">
                    <div className="font-bold text-lg">20+ Years</div>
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
            <h2 className=" text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Our Services
            </h2>
            <p className="text-lg text-slate-600">
              Delivering trusted logistics, trade, and sourcing solutions from
              Bangladesh to the world.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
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
      {/* Partners & Associates */}
      {/* <section className="pb-20 pt-10 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-5xl mx-auto mb-16">
            <h2 className=" text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Global Network & Partners
            </h2>
            <p className="text-lg text-slate-600">
              Strategic partnerships that enable seamless global operations
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="rounded-2xl p-8  bg-gradient-to-br from-sky-50 to-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-sky-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Major Logistics Partners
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
            </div>
            <div className="rounded-2xl p-8  bg-gradient-to-br from-sky-50 to-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-sky-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Regional Associates
              </h3>
              <div className="grid lg:grid-cols-2 gap-4">
                {[
                  {
                    country: "India",
                    cities: ["Mumbai", "Delhi", "Kolkata"],
                    img: "/Assets/flag/6.png",
                  },
                  {
                    country: "Nepal",
                    cities: ["Kathmandu", "Pokhara"],
                    img: "/Assets/flag/2.png",
                  },
                  {
                    country: "Canada",
                    cities: ["Toronto", "Vancouver"],
                    img: "/Assets/flag/3.png",
                  },
                  {
                    country: "America",
                    cities: ["New York", "Los Angeles"],
                    img: "/Assets/flag/8.png",
                  },
                  {
                    country: "Japan",
                    cities: ["Tokyo", "Osaka"],
                    img: "/Assets/flag/4.png",
                  },
                  {
                    country: "Pakistan",
                    cities: ["Karachi", "Lahore"],
                    img: "/Assets/flag/5.png",
                  },
                  {
                    country: "Singapore",
                    cities: ["Singapore"],
                    img: "/Assets/flag/7.png",
                  },
                  {
                    country: "Malaysia",
                    cities: ["Kuala Lumpur", "Penang"],
                    img: "/Assets/flag/1.png",
                  },
                ].map((region, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white rounded-lg border border-slate-200 hover:border-sky-300 transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-4"
                  >
                    <div className="w-12 h-12 flex-shrink-0 overflow-hidden rounded-md bg-slate-50">
                      <Image
                        src={region.img}
                        alt={region.country}
                        width={48}
                        height={48}
                        className="object-contain w-full h-full"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 mb-1">
                        {region.country}
                      </div>
                      <div className="text-sm text-slate-600">
                        {region.cities.slice(0, 2).join(", ")}
                        {region.cities.length > 2 &&
                          ` +${region.cities.length - 2} more`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section> */}
      {/* <Client /> */}
      {/* Industries Served */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <h2 className=" text-center text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Industries We Serve
            </h2>

            <p className="text-lg text-slate-600">
              Customized logistics and supply chain solutions for businesses
              worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Courier & Express",
                desc: "Reliable domestic and international courier solutions for parcels and documents.",
                clients: "1000+ Clients",
                features: [
                  "Real-time Tracking",
                  "Express Delivery",
                  "Insurance Coverage",
                ],
                icon: Truck,
              },
              {
                name: "Import & Export",
                desc: "End-to-end support for import and export operations, including documentation and customs clearance.",
                clients: "500+ Businesses",
                features: [
                  "Customs Clearance",
                  "Global Shipping",
                  "Documentation Assistance",
                ],
                icon: Globe,
              },
              {
                name: "Retail & eCommerce",
                desc: "Efficient supply chain and last-mile delivery solutions for online and retail businesses.",
                clients: "300+ Stores",
                features: [
                  "Order Fulfillment",
                  "Flexible Delivery",
                  "Returns Management",
                ],
                icon: Package,
              },
              {
                name: "Corporate & SMEs",
                desc: "Tailored logistics packages for growing businesses and corporate clients.",
                clients: "400+ Companies",
                features: [
                  "Scalable Solutions",
                  "Cost Optimization",
                  "Dedicated Support",
                ],
                icon: Building,
              },
            ].map((industry, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:shadow-md transition-all">
                  <industry.icon className="w-8 h-8 text-sky-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {industry.name}
                </h3>
                <p className="text-slate-700 mb-4">{industry.desc}</p>
                <div className="text-sm text-sky-600 font-semibold mb-4">
                  {industry.clients}
                </div>
                <ul className="space-y-2">
                  {industry.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle className="w-3 h-3 text-sky-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
 <section className="px-4">
       <section className="max-w-7xl mx-auto lg:p-15 p-6  rounded-4xl shadow-2xl mb-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto mb-8">
            <h2 className="pb-4 text-center text-3xl lg:text-5xl font-extrabold text-white font-serif tracking-wide leading-tight">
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

      {/* Client Testimonials */}
    {/* <Testimonials/> */}

      {/* Founders Section */}
      <Founders companyName="TRS Global Services Ltd." />

       {/* Core Values */}
      <section className="pb-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="mb-10 text-center text-[50px] font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                value: "Reliability",
                description: "Consistent, dependable service you can count on",
                icon: Shield,
              },
              {
                value: "Innovation",
                description: "Continuous improvement and technology adoption",
                icon: Target,
              },
              {
                value: "Excellence",
                description: "Highest standards in every aspect of our service",
                icon: Award,
              },
              {
                value: "Partnership",
                description: "Building long-term relationships with clients",
                icon: Users,
              },
            ].map((value, index) => (
              <div
                key={index}
                className="text-center bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-sky-200"
              >
                <div className="w-16 h-16 bg-sky-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-sky-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {value.value}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
