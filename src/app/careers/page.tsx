"use client";
import React, { useState } from "react";
import {
  MapPin,
  Award,
  TrendingUp,
  Clock,
  DollarSign,
  Users,
  Briefcase,
  ArrowRight,
  Sparkles,
  Heart,
  Search,
  Globe,
  Target,
  Zap,
  Shield,
  CheckCircle2,
  MessageCircle,
  // Calendar,
  FileText,
  UserCheck,
  Trophy,
  // Lightbulb,
  Rocket,
  Coffee,
  Home,
  GraduationCap,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
const Careers: React.FC = () => {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const jobOpenings = [
    {
      id: 1,
      title: "Senior Logistics Manager",
      department: "Operations",
      location: "Dhaka, Bangladesh",
      type: "Full-time",
      salary: "৳80,000 - ৳120,000",
      experience: "5+ years",
      description:
        "Lead logistics operations and manage supply chain processes for our international courier services. Responsible for optimizing delivery routes and ensuring customer satisfaction.",
      requirements: [
        "Bachelor's degree in Supply Chain Management or related field",
        "5+ years of experience in logistics management",
        "Strong analytical and problem-solving skills",
        "Excellent communication and leadership abilities",
        "Knowledge of international shipping regulations",
      ],
      urgency: "High",
      company: "TRS Global Service Ltd",
    },
    {
      id: 2,
      title: "Customs Clearance Specialist",
      department: "C&F Services",
      location: "Chittagong, Bangladesh",
      type: "Full-time",
      salary: "৳50,000 - ৳70,000",
      experience: "3+ years",
      description:
        "Handle customs clearance procedures and ensure compliance with import/export regulations. Work closely with government agencies and clients to facilitate smooth cargo movement.",
      requirements: [
        "Bachelor's degree in Business or related field",
        "3+ years of experience in customs clearance",
        "Knowledge of customs regulations and procedures",
        "Strong attention to detail",
        "Proficiency in English and Bengali",
      ],
      urgency: "Medium",
      company: "TRS Syndicate",
    },
    {
      id: 3,
      title: "Business Development Executive",
      department: "Sales & Marketing",
      location: "Dhaka, Bangladesh",
      type: "Full-time",
      salary: "৳40,000 - ৳60,000",
      experience: "2+ years",
      description:
        "Identify new business opportunities and develop relationships with potential clients. Promote our comprehensive logistics and business solutions to expand market presence.",
      requirements: [
        "Bachelor's degree in Business Administration or Marketing",
        "2+ years of experience in business development",
        "Excellent communication and negotiation skills",
        "Strong networking abilities",
        "Goal-oriented and results-driven mindset",
      ],
      urgency: "High",
      company: "TRS Group",
    },
    {
      id: 4,
      title: "IT Systems Administrator",
      department: "Information Technology",
      location: "Dhaka, Bangladesh",
      type: "Full-time",
      salary: "৳60,000 - ৳90,000",
      experience: "4+ years",
      description:
        "Manage and maintain IT infrastructure, ensure system security, and provide technical support across all company operations. Implement new technologies to improve efficiency.",
      requirements: [
        "Bachelor's degree in Computer Science or IT",
        "4+ years of experience in system administration",
        "Knowledge of network security and database management",
        "Experience with cloud platforms and virtualization",
        "Strong troubleshooting and problem-solving skills",
      ],
      urgency: "Medium",
      company: "TRS Group",
    },
    {
      id: 5,
      title: "Fashion Designer",
      department: "Fashion",
      location: "Dhaka, Bangladesh",
      type: "Full-time",
      salary: "৳35,000 - ৳55,000",
      experience: "2+ years",
      description:
        "Create innovative fashion designs for our textile business. Work on product development from concept to production, ensuring quality and market appeal.",
      requirements: [
        "Bachelor's degree in Fashion Design or related field",
        "2+ years of experience in fashion design",
        "Proficiency in design software (Adobe Creative Suite)",
        "Strong creative and artistic abilities",
        "Knowledge of textile materials and production processes",
      ],
      urgency: "Low",
      company: "R.R Fashion",
    },
    {
      id: 6,
      title: "Freight Forwarding Coordinator",
      department: "Operations",
      location: "Chittagong, Bangladesh",
      type: "Full-time",
      salary: "৳45,000 - ৳65,000",
      experience: "3+ years",
      description:
        "Coordinate freight forwarding operations, manage shipment documentation, and liaise with shipping lines, airlines, and clients to ensure timely cargo delivery.",
      requirements: [
        "Bachelor's degree in Business or Logistics",
        "3+ years of experience in freight forwarding",
        "Knowledge of international shipping procedures",
        "Strong organizational and communication skills",
        "Proficiency in freight management software",
      ],
      urgency: "High",
      company: "Promico Logistic",
    },
  ];

  const departments = [
    "All",
    "Operations",
    "Sales & Marketing",
    "Information Technology",
    "C&F Services",
    "Fashion",
  ];

  const coreValues = [
    {
      icon: Target,
      title: "Mission-Driven",
      description:
        "We're united by our mission to revolutionize logistics and business solutions across Bangladesh and beyond.",
    },
    {
      icon: Zap,
      title: "Innovation First",
      description:
        "We embrace cutting-edge technology and creative thinking to stay ahead in the rapidly evolving logistics industry.",
    },
    {
      icon: Shield,
      title: "Integrity & Trust",
      description:
        "We build lasting relationships with clients and team members through transparency, honesty, and reliability.",
    },
    {
      icon: Users,
      title: "Collaborative Spirit",
      description:
        "We believe in the power of teamwork and create an environment where every voice is heard and valued.",
    },
  ];

  // const testimonials = [
  //   {
  //     name: "Habib Islam",
  //     role: "Senior Operations Manager",
  //     company: "TRS Global Service",
  //     image: "/api/placeholder/80/80",
  //     quote:
  //       "Joining TRS Group was the best career decision I've made. The opportunities for growth and the supportive team culture have allowed me to develop both professionally and personally.",
  //   },
  //   {
  //     name: "Nusrat Jahan",
  //     role: "Customs Specialist",
  //     company: "TRS Syndicate",
  //     image: "/api/placeholder/80/80",
  //     quote:
  //       "The comprehensive training programs and mentorship I received here have been invaluable. TRS truly invests in its people's success.",
  //   },
  //   {
  //     name: "Kamal Hossain",
  //     role: "IT Solutions Architect",
  //     company: "TRS Group",
  //     image: "/api/placeholder/80/80",
  //     quote:
  //       "Working at TRS means being at the forefront of digital transformation in logistics. I get to work on challenging projects that make a real impact.",
  //   },
  // ];

  const hiringProcess = [
    {
      icon: FileText,
      step: "01",
      title: "Application Review",
      description:
        "Submit your application and our HR team will carefully review your qualifications and experience.",
      duration: "1-3 days",
    },
    {
      icon: MessageCircle,
      step: "02",
      title: "Initial Screening",
      description:
        "Selected candidates will have a brief phone or video call with our recruitment team to discuss the role.",
      duration: "30 minutes",
    },
    {
      icon: Users,
      step: "03",
      title: "Technical Interview",
      description:
        "Meet with the hiring manager and team members to discuss your skills, experience, and fit for the role.",
      duration: "1-2 hours",
    },
    {
      icon: UserCheck,
      step: "04",
      title: "Final Round",
      description:
        "Final interview with senior leadership to discuss career goals, company culture, and expectations.",
      duration: "1 hour",
    },
    {
      icon: CheckCircle2,
      step: "05",
      title: "Offer & Onboarding",
      description:
        "Receive your offer letter and begin our comprehensive onboarding program to set you up for success.",
      duration: "1-2 weeks",
    },
  ];

  const perksAndBenefits = [
    {
      icon: Award,
      title: "Competitive Compensation",
      description:
        "Industry-leading salary packages with annual performance bonuses and incentives.",
    },
    {
      icon: TrendingUp,
      title: "Career Development",
      description:
        "Clear promotion pathways, leadership training programs, and continuous learning opportunities.",
    },
    {
      icon: Globe,
      title: "International Exposure",
      description:
        "Work with global clients and partners, with opportunities for international travel and collaboration.",
    },
    {
      icon: Heart,
      title: "Health & Wellness",
      description:
        "Comprehensive health insurance for you and your family, plus wellness programs and gym memberships.",
    },
    {
      icon: GraduationCap,
      title: "Learning & Growth",
      description:
        "Access to professional certifications, workshops, conferences, and educational resources.",
    },
    {
      icon: Coffee,
      title: "Work-Life Balance",
      description:
        "Flexible working arrangements, generous vacation time, and employee assistance programs.",
    },
    {
      icon: Trophy,
      title: "Recognition Programs",
      description:
        "Regular recognition of outstanding performance through awards, bonuses, and public appreciation.",
    },
    {
      icon: Home,
      title: "Modern Workspace",
      description:
        "State-of-the-art offices with collaborative spaces, latest technology, and comfortable amenities.",
    },
  ];

  const faqs = [
    {
      question: "What is the typical hiring timeline?",
      answer:
        "Our hiring process typically takes 2-4 weeks from application to offer, depending on the role and candidate availability. We strive to keep you informed at every stage.",
    },
    {
      question: "Do you offer remote work options?",
      answer:
        "We offer flexible work arrangements for eligible roles, including hybrid models. Specific arrangements depend on the position and team requirements.",
    },
    {
      question: "What professional development opportunities are available?",
      answer:
        "We provide access to training programs, professional certifications, industry conferences, mentorship programs, and tuition reimbursement for relevant courses.",
    },
    {
      question: "How does TRS Group support diversity and inclusion?",
      answer:
        "We're committed to building a diverse and inclusive workplace. We have equal opportunity employment policies, diversity training programs, and employee resource groups.",
    },
    {
      question: "What is the probation period?",
      answer:
        "Most positions have a 3-6 month probation period, during which you'll receive regular feedback and support to ensure a successful transition into your role.",
    },
    {
      question: "Are there opportunities for internal mobility?",
      answer:
        "Yes! We encourage internal growth and regularly post open positions internally first. Many of our senior leaders started in different roles within the company.",
    },
  ];

  const filteredJobs = jobOpenings.filter((job) => {
    const matchesDepartment =
      selectedDepartment === "All" || job.department === selectedDepartment;
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDepartment && matchesSearch;
  });

  return (
    <div className="bg-blue-50 min-h-screen -mt-6">
      {/* Hero Section */}
      <section className="p-8 relative flex items-end  overflow-hidden ">
        <div className="absolute inset-0 bg-[url('/Assets/trs-group-careers.png')] bg-cover bg-[position:65%_70%] bg-no-repeat"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-6xl  p-6">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-4xl bg-white/10 backdrop-blur-md border border-white/20 mb-8">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-white font-medium underline">
              Home / Careers
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-8">
            Careers
          </h1>
          <p className="text-lg  text-white max-w-3xl mx-auto leading-relaxed mb-8">
            Build your future with TRS Group and be part of a dynamic team
            that&apos;s shaping the future of logistics and business solutions.
          </p>
          <div className="flex gap-4 bg-white/10 backdrop-blur-md p-1 rounded-4xl max-w-max border border-white/20 hover:scale-105 transition-all duration-300">
            <a
              href="#openings"
              className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-white font-semibold rounded-4xl hover:scale-105 transition-all duration-300 active:scale-95"
            >
              <span>View Open Position</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="pt-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-6xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Building Together
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our expanding family of talented professionals shaping the
              future of logistics and business solutions
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2">
            {[
              { number: "150+", label: "Team Members", icon: Users },
              { number: "6", label: "Business Units", icon: Briefcase },
              { number: "4+", label: "Countries", icon: Globe },
              { number: "15", label: "Open Positions", icon: Rocket },
            ].map((stat, index) => (
              <div
                key={index}
                className="shadow-xl group p-8 rounded-2xl bg-white border border-blue-300 hover:border-blue-600 transition-all hover:shadow-2xl text-center"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:scale-110 transition-all">
                  <stat.icon className="w-8 h-8 text-blue-600 group-hover:text-white" />
                </div>
                <div className="text-center text-3xl md:text-4xl lg:text-4xl font-bold text-gray-900 mb-3">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium text-md md:text-lg lg:text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="pt-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our company
              culture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white shadow-xl border border-blue-300 hover:border-blue-600 transition-all hover:shadow-xl"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:scale-110 transition-all">
                  <value.icon className="w-8 h-8 text-blue-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks & Benefits Section */}
      <section className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Exceptional Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We invest in our team&apos;s growth, well-being, and success with
              comprehensive benefits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {perksAndBenefits.map((benefit, index) => (
              <div
                key={index}
                // className="p-6 bg-white rounded-xl border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all"
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Employee Testimonials */}
      {/* <section className=" bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              What Our Team Says
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from team members about their experience at TRS Group
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="shadow-xl p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white text-xl font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-blue-600 font-medium">
                      TRS GROUP
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed italic">
                  &quot;{testimonial.quote}&quot;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Hiring Process */}
      <section className="pt-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Our Hiring Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A transparent and efficient process designed to find the perfect
              match
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-300 hidden lg:block"></div>

            <div className="space-y-12">
              {hiringProcess.map((step, index) => (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row gap-8 items-center ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1 lg:text-right lg:pr-12 ">
                    <div className="shadow-xl inline-block p-6 rounded-2xl bg-white border border-blue-300 hover:border-blue-300 hover:shadow-2xl transition-all">
                      <div className="flex items-center gap-4 mb-4 lg:justify-end">
                        <step.icon className="w-8 h-8 text-blue-600" />
                        <span className="text-4xl font-bold text-blue-300">
                          {step.step}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-3">
                        {step.description}
                      </p>
                      <div className="inline-flex items-center gap-2 text-blue-600 font-medium">
                        <Clock className="w-4 h-4" />
                        <span>{step.duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 hidden lg:block">
                    <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                  </div>

                  <div className="flex-1 lg:pl-12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings Section */}
      <section id="openings" className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Apply For Job
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore exciting opportunities across our business divisions
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-12 p-6 bg-white shadow-xl rounded-2xl border border-gray-200">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search jobs by title or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`px-5 py-3 rounded-xl font-medium transition-all ${
                    selectedDepartment === dept
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-white text-gray-700 border border-gray-300 hover:border-blue-500"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Jobs Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="group shadow-xl relative bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-blue-600 transition-all hover:shadow-xl"
              >
                {/* <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-semibold">
                  {job.type}
                </div> */}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="text-sm">{job.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <DollarSign className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="text-sm">{job.salary}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="text-sm">{job.experience}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Briefcase className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="text-sm">{job.department}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    Key Requirements:
                  </h4>
                  <div className="space-y-2">
                    {job.requirements.slice(0, 3).map((req, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 text-sm text-gray-600"
                      >
                        <ChevronRight className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLScNrynviVvLDIwvuppL1TlhY22nvG9UnKrUAPNFgsv_mwFSGA/viewform?usp=header"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all transform hover:scale-105"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-6">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                No positions found
              </h3>
              <p className="text-gray-600">
                Try adjusting your filters or check back soon for new openings
              </p>
            </div>
          )}
        </div>
      </section>
      {/* CTA Section */}
      <section className=" mb-18 rounded-2xl shadow-2xl max-w-7xl mx-auto py-14 bg-gradient-to-br from-blue-600 via-blue-800 to-blue-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-white font-medium">Future Opportunities</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white font-serif tracking-wide leading-tight mb-4">
            Don&apos;t See the Perfect Role?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
            We&apos;re always looking for talented individuals. Send us your
            resume and we&apos;ll keep you in mind for future opportunities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-amber-400 text-black font-semibold hover:scale-105 transition-all duration-300 transform cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
      {/* FAQ Section */}

      <section className="pb-20 bg-blue-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="shadow-xl inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-500/20 mb-6">
              <MessageCircle className="w-4 h-4 text-blue-900" />
              <span className="text-sm font-medium text-blue-900">
                Got Questions?
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Find answers to common questions about working at TRS Group
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="group rounded-2xl bg-white shadow-xl hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <h3 className="text-lg font-bold text-slate-900 pr-8">
                    {faq.question}
                  </h3>
                  <ChevronRight
                    className={`w-5 h-5 text-sky-600 transition-transform duration-300 ${
                      openIndex === index ? "rotate-90" : ""
                    }`}
                  />
                </button>

                <div
                  className={`transition-all duration-500 ease-in-out ${
                    openIndex === index
                      ? "max-h-40 opacity-100 p-6 pt-0"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-slate-700 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
// text-5xl md:text-6xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 to-sky-600 bg-clip-text text-transparent font-serif tracking-wide leading-tight mb-4
export default Careers;
