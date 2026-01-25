"use client";
import React from "react";
import {
  Users,
  Target,
  Award,
  Heart,
  // Mail,
  // Phone,
  Sparkles,
  Globe,
  TrendingUp,
  Star,
  // Quote,
  ArrowRight,
  Building,
  Shield,
  Lightbulb,
  Handshake,
  Rocket,
  CheckCircle,
  Package,
  Leaf,
} from "lucide-react";
import Image from "next/image";
import Client from "../components/client";
import { WorldMap } from "../components/ui/world-map";
import Testimonials from "../components/important";

const AboutUs: React.FC = () => {
  const leaders = [
    {
      id: 1,
      name: "Badal Chandra Dey",
      companies: [
        { CName: "PROMICO LOGISTIC BANGLADESH LTD.", position: "Chairman" },
        { CName: "Badal Enterprise", position: "Proprietor" },
      ],
      phoneNumber: "+8801711-772287",
      email: "badal@trsgroup-bd.com",
      image: "/founders/TRS GROUP 2.jpg",
    },
    {
      id: 2,
      name: "Muhammad Rafiqul Islam",
      companies: [
        {
          CName: "PROMICO LOGISTIC BANGLADESH LTD.",
          position: "Managing Director",
        },
        { CName: "TRS Global Services Ltd.", position: "Managing Director" },
        { CName: "TRS SYNDICATE", position: "Proprietor" },
        { CName: "R.R. FASHIONS", position: "Proprietor" },
        { CName: "Al-Fouad Transport Agency", position: "Proprietor" },
      ],
      phoneNumber: "+8801711-778444",
      email: "rafiqul@trsgroup-bd.com",
      image: "/founders/TRS GROUP 5.jpg",
    },
    {
      id: 3,
      name: "Jahidul Islam",
      companies: [
        {
          CName: "PROMICO LOGISTIC BANGLADESH LTD.",
          position: "Deputy Managing Director",
        },
        { CName: "TRS Global Services Ltd.", position: "Chairman" },
      ],
      phoneNumber: "+8801711-778333",
      email: "jahid@trsgroup-bd.com",
      image: "/founders/TRS GROUP.jpg",
    },
    {
      id: 4,
      name: "Md. Eusuf Ali",
      companies: [
        { CName: "PROMICO LOGISTIC BANGLADESH LTD.", position: "Director" },
        {
          CName: "TRS Global Services Ltd.",
          position: "Deputy Managing Director",
        },
      ],
      phoneNumber: "+8801711-778555",
      email: "eusuf@trsgroup-bd.com",
      image: "/founders/TRS GROUP 1.jpg",
    },
    {
      id: 5,
      name: "Siam Rahman Sudip",
      companies: [{ CName: "TRS Global Services Ltd.", position: "Director" }],
      position: "Director",
      image: "/founders/TRS GROUP 4.jpg",
      phoneNumber: "+8801711-778666",
      email: "sudip@trsgroup-bd.com",
    },
    {
      id: 6,
      name: "Bristi Day",
      position: "Director",
      companies: [
        { CName: "PROMICO LOGISTIC BANGLADESH LTD.", position: "Director" },
      ],
      image: "/founders/TRS GROUP 3.jpg",
      phoneNumber: "+8801711-772286",
      email: "bristi@trsgroup-bd.com",
    },
    {
      id: 7,
      name: "Maysha Rahman Sraya",
      position: "Director",
      companies: [
        { CName: "PROMICO LOGISTIC BANGLADESH LTD.", position: "Director" },
      ],
      image: "/founders/maysha rahman sraya.png",
      phoneNumber: "+8801873-936717",
      email: "maysha@trsgroup-bd.com",
    },
  ];
  const teamMembers = [
    {
      name: "Md. Kamrul Islam",
      position: "General Manager",
    },
    {
      name: "Md. Tareq Hossain",
      position: "Assistant General Manager",
    },
    {
      name: "Narayon Kumur Sojol",
      position: "Accounts Manager",
    },
    {
      name: "Md. Sarwar Hossain",
      position: "Manager",
    },
    {
      name: "Md. Elius Hossain Liton",
      position: "Custom Manager",
    },
    {
      name: "Md. Razu Ahmed",
      position: "Custom Manager",
    },
  ];

  const milestones = [
    {
      year: "2008",
      title: "TRS Group Founded",
      description: "Started with vision to revolutionize logistics",
      icon: <Rocket className="w-6 h-6" />,
    },
    {
      year: "2012",
      title: "International Expansion",
      description: "Expanded services to 10+ countries",
      icon: <Globe className="w-6 h-6" />,
    },
    {
      year: "2015",
      title: "Group Restructuring",
      description: "Formed multiple specialized companies",
      icon: <Building className="w-6 h-6" />,
    },
    {
      year: "2020",
      title: "Digital Transformation",
      description: "Implemented advanced tech solutions",
      icon: <Lightbulb className="w-6 h-6" />,
    },
    {
      year: "2024",
      title: "Global Recognition",
      description: "Awarded for excellence in logistics",
      icon: <Award className="w-6 h-6" />,
    },
  ];

  return (
    <div className="bg-blue-50 -mt-6">
      {/* Hero Section */}
      <section className="relative flex items-end overflow-hidden ">
        <div className="absolute inset-0 bg-[url('/Assets/trs-group-about-us.png')] bg-cover bg-center bg-no-repeat"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-20">
          <div className="mt-12 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-white font-medium">Home / About Us</span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-2">
            About Us
          </h1>
          <p className="text-md md:text-lg text-white max-w-3xl leading-relaxed mb-6">
            Redefining Global Business Solutions Through Innovation & Excellence
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl">
            {[
              { number: "195+", label: "Countries Covered" },
              { number: "700+", label: "Satisfied Clients" },
              { number: "20+", label: "Company Employees" },
              { number: "15", label: "Years of Experiences" },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center transform transition-all duration-300 hover:scale-105"
              >
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-blue-200 text-sm font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Story Section */}
      <section className="py-20 bg-blue-50 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-white  border border-gray-200/60 rounded-3xl p-10 shadow-2xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              The Story of TRS GROUP
            </h2>
          </div>

          <div className="space-y-16">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Our Humble Beginnings
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  The inception of{" "}
                  <span className="font-bold text-blue-600">TRS GROUP</span>{" "}
                  stems from the importance of transporting paper documents.
                  Despite the advancement of communication technologies, the
                  significance of paper documents remains substantial, and it is
                  unlikely to diminish in the near future.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Recognizing this importance, we began our business operations
                  by partnering with world-leading courier service providers
                  such as{" "}
                  <span className="font-bold">
                    FedEx, DHL, TNT, UPS, ARAMEX, OCS,
                  </span>{" "}
                  and <span className="font-bold">DPEX</span> — directly from
                  Bangladesh and through associates in{" "}
                  <span className="font-bold">
                    China, Canada, Germany, Dubai, Singapore,
                  </span>{" "}
                  and <span className="font-bold">Hong Kong</span>.
                </p>
              </div>
              <div className="lg:w-1/2">
                <Image
                  src="/Assets/about3.jpeg"
                  alt="About Us Image"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-xl w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
              <div className="lg:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Building Our Expertise
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  With extensive experience and expertise in utilizing these
                  major courier services, we have gained deep insight into their
                  strengths and weaknesses in both service quality and pricing
                  for outbound shipments — covering documents and parcels
                  worldwide.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Over time, we have established our own infrastructure and
                  developed a dedicated service network capable of fully meeting
                  our customer&apos;s demands. Our team comprises well-trained
                  and experienced professionals in their respective fields.
                </p>
              </div>
              <div className="lg:w-1/2">
                <Image
                  src="/Assets/about2.jpg"
                  alt="About Us Image"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-xl w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  Our Commitment to Excellence
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  <span className="font-bold text-blue-600">TRS GROUP</span> is
                  highly committed to delivering the best value for time. In
                  today&apos;s competitive world, it is not enough to simply
                  communicate — it is crucial to communicate within the right
                  time frame.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Understanding the value of time and following our motto{" "}
                  <span className="font-bold">
                    &quot;Better Service for Best Value&quot;
                  </span>
                  , we are ready around the clock to respond to any call from
                  our valued clients.
                </p>
              </div>
              <div className="lg:w-1/2">
                <Image
                  src="/Assets/about1.jpg"
                  alt="About Us Image"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-xl w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="pt-10 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight mb-2">
              Our Accomplishment Timeline
            </h2>
          </div>

          <div className="relative">
            {/* Vertical Line (Center for Desktop, Left for Mobile) */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600/50 to-blue-800/50"></div>

            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center mb-2 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`w-full md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-8 md:pl-0" : "md:pl-8 md:pr-0"
                  } mt-6 md:mt-0`}
                >
                  <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                        {milestone.icon}
                      </div>
                      <div className="text-xl sm:text-2xl font-bold text-blue-600">
                        {milestone.year}
                      </div>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 sm:w-6 sm:h-6 bg-white border-4 border-blue-600 rounded-full shadow-lg"></div>

                {/* Empty Space for Alignment on Desktop */}
                <div className="hidden md:block w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="py-20  to-purple-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tightmb-6">
              Our Mission, Vision & Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transforming business landscapes through innovative logistics
              solutions and strategic partnerships that drive sustainable
              growth.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="group relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-blue-800"></div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  To revolutionize global logistics with cutting-edge technology
                  and unparalleled service excellence, empowering businesses to
                  thrive in international markets.
                </p>
              </div>
            </div>

            <div className="group relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-blue-800"></div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Vision
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  To become the most trusted and innovative logistics partner in
                  Asia, setting new standards for reliability and customer
                  satisfaction.
                </p>
              </div>
            </div>

            <div className="group relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-blue-800"></div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Values
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Integrity, Innovation, Excellence, and Customer-centricity
                  drive every decision we make, ensuring lasting partnerships
                  and mutual success.
                </p>
              </div>
            </div>
          </div>

          {/* Core Values Grid */}
          <div className="mt-16">
            <h3 className="text-2xl lg:text-3xl xl:text-4xl text-center font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight mb-12">
              Our Core Values in Action
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Shield className="w-8 h-8" />,
                  title: "Integrity",
                  description:
                    "We conduct business with honesty and transparency in all our dealings.",
                },
                {
                  icon: <Lightbulb className="w-8 h-8" />,
                  title: "Innovation",
                  description:
                    "We continuously seek creative solutions to complex logistics challenges.",
                },
                {
                  icon: <Star className="w-8 h-8" />,
                  title: "Excellence",
                  description:
                    "We strive for the highest standards in everything we do.",
                },
                {
                  icon: <Handshake className="w-8 h-8" />,
                  title: "Partnership",
                  description:
                    "We build lasting relationships based on trust and mutual success.",
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    {value.title}
                  </h4>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Leadership Team Section */}
{/* Founders Section */}
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="text-center mb-16">
    <h2 className="text-center text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
      Meet The Founders
    </h2>
  </div>

  <div className="grid md:grid-cols-2 gap-8">
    {leaders.map((leader) => (
      <div 
        key={leader.id} 
        className="group relative bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-300 hover:border-sky-200 hover:-translate-y-2 overflow-hidden"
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
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {leader.name}
            </h3>
            <div className="font-semibold text-blue-800 mb-3 text-lg ">
              {leader.companies.map((company, index) => (
                <div key={index}>
                  {company.position}, {company.CName}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="">
            <p className="font-semibold text-gray-800">
              Phone:{" "}
              <a
                href={`tel:${leader.phoneNumber}`}
                className="text-blue-600 hover:underline"
              >
                {leader.phoneNumber}
              </a>
              <br />
              Email:{" "}
              <a
                href={`mailto:${leader.email}`}
                className="text-blue-600 hover:underline"
              >
                {leader.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
      {/* Team Members Section */}
      <section className="py-20 bg-blue-50 to-purple-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white shadow-xl border border-blue-300 mb-8">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-gray-700">
                OUR TEAM
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight mb-6">
              Our Team Members
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Passionate professionals dedicated to delivering exceptional
              results across all our specialized companies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => {
              return (
                <div
                  key={index}
                  className="group bg-white rounded-2xl p-6 shadow-md border border-gray-100 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden group-hover:scale-110 transition-transform duration-300">
                        <Image
                          src="/Assets/user.png"
                          alt={member.name}
                          fill
                          className="w-full h-full object-contain rounded-lg"
                        />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        {member.name}
                      </h3>
                      <p className={`font-semibold text-blue-600 mb-1`}>
                        {member.position}
                      </p>
                      <p className="text-gray-500 text-sm">TRS GROUP</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-blue-50">
        <Testimonials accentColor="blue" />
      </section>

      {/* Global Presence Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-blue-300 mb-8 shadow-xl">
              <Globe className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-gray-700">
                GLOBAL REACH
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight mb-6">
              Our Global Presence
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              With a network spanning 195+ countries, we&apos;re truly global in
              reach and local in expertise.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
            <div className="relative h-30 md:h-96 lg:96 mb-8">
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

            <div className="relative grid md:grid-cols-4 gap-6 z-10">
              {[
                { region: "Asia", offices: "12", countries: "45+" },
                { region: "Europe", offices: "8", countries: "35+" },
                { region: "North America", offices: "6", countries: "3" },
                { region: "Middle East", offices: "5", countries: "15+" },
              ].map((region, index) => (
                <div
                  key={index}
                  className="text-center p-4 rounded-xl shadow-xl bg-blue-50 border border-blue-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {region.region}
                  </h3>
                  <p className="text-3xl font-bold text-blue-600 mb-1">
                    {region.offices}
                  </p>
                  <p className="text-sm text-gray-600">Offices</p>
                  <p className="text-lg font-semibold text-gray-700 mt-2">
                    {region.countries} Countries
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards and Recognition Section */}
      <section className="pb-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-blue-300 shadow-xl mb-8">
              <Award className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-gray-700">
                ACHIEVEMENTS
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight mb-2">
              Awards & Recognition
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our commitment to excellence has been recognized by industry
              leaders and organizations worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Best Logistics Provider",
                organization: "Global Business Awards",
                year: "2023",
                icon: <Award className="w-8 h-8" />,
              },
              {
                title: "Excellence in Customer Service",
                organization: "International Logistics Forum",
                year: "2022",
                icon: <Star className="w-8 h-8" />,
              },
              {
                title: "Innovation in Supply Chain",
                organization: "Asian Business Council",
                year: "2021",
                icon: <Lightbulb className="w-8 h-8" />,
              },
              {
                title: "Fastest Growing Company",
                organization: "Bangladesh Business Awards",
                year: "2020",
                icon: <TrendingUp className="w-8 h-8" />,
              },
            ].map((award, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-4">
                  {award.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {award.title}
                </h3>
                <p className="text-sm text-gray-600 mb-1">
                  {award.organization}
                </p>
                <p className="text-sm font-semibold text-blue-600">
                  {award.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="max-w-7xl mx-auto rounded-2xl py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
            Ready to Experience the TRS Group Difference?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join our growing list of satisfied clients who have transformed
            their business with our innovative logistics solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2">
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
      {/* Sustainability Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-xl border border-blue-100 mb-6">
              <Leaf className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-gray-700">
                SUSTAINABILITY
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight mb-6">
              Commitment to Sustainability
            </h2>
            <p className="text-xl text-gray-900 max-w-2xl mx-auto">
              Building a greener future through responsible business practices
              and environmental stewardship
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="p-8 hover:shadow-xl transition-all duration-300 border border-blue-600/30 shadow-2xl bg-white  rounded-2xl">
              <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mb-6">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Green Logistics
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Implementing eco-friendly transportation solutions, optimizing
                delivery routes to reduce carbon emissions, and investing in
                electric vehicle fleets for urban deliveries.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>30% reduction in CO2 emissions since 2020</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Transition to renewable energy sources</span>
                </li>
              </ul>
            </div>

            <div className="p-8 hover:shadow-xl transition-all duration-300  border border-blue-600/30 shadow-2xl bg-white  rounded-2xl">
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6">
                <Package className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Sustainable Packaging
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Partnering with suppliers who use recycled and biodegradable
                materials, minimizing packaging waste, and promoting reusable
                packaging solutions among our clients.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>100% recyclable packaging materials</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span>Zero single-use plastic initiative</span>
                </li>
              </ul>
            </div>

            <div className="p-8 hover:shadow-xl transition-all duration-300  border border-blue-600/30 shadow-2xl bg-white rounded-2xl">
              <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Social Responsibility
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Supporting local communities through employment opportunities,
                educational programs, and charitable initiatives that create
                lasting positive impact.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span>Fair labor practices across supply chain</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <span>Community development programs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Client />

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) translateX(0);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }
        @keyframes gradient-text {
          0%,
          100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-gradient-text {
          animation: gradient-text 3s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default AboutUs;
