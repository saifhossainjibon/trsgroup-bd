import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Phone, Mail } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";

// Company logo mapping
const companyLogos: { [key: string]: string } = {
  "PROMICO LOGISTIC BANGLADESH LTD.": "/Assets/company-pad/promico.svg",
  "Badal Enterprise": "/Assets/company-pad/badalenterprise.svg",
  "TRS Global Services Ltd.": "/Assets/company-pad/trsglobal.svg",
  "TRS SYNDICATE": "/Assets/company-pad/trssyndicate.svg",
  "R.R. FASHIONS": "/Assets/company-pad/rrfashions.svg",
  "Al-Fouad Transport Agency": "/Assets/company-pad/alfouad.svg",
};

const teamMembers = [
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
    experience: "42+ Years",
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
    experience: "25+ Years",
  },
  {
    id: 3,
    name: "Jahidul Islam",
    companies: [
      { CName: "TRS Global Services Ltd.", position: "Chairman" },
      {
        CName: "PROMICO LOGISTIC BANGLADESH LTD.",
        position: "Deputy Managing Director",
      },
    ],
    phoneNumber: "+8801711-778333",
    email: "jahid@trsgroup-bd.com",
    image: "/founders/TRS GROUP.jpg",
    experience: "7+ Years",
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
    experience: "7+ Years",
  },
  {
    id: 5,
    name: "Siam Rahman Sudip",
    companies: [{ CName: "TRS Global Services Ltd.", position: "Director" }],
    position: "Director",
    image: "/founders/TRS GROUP 4.jpg",
    phoneNumber: "+8801711-778666",
    email: "sudip@trsgroup-bd.com",
    experience: "7+ Years",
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
    experience: "7+ Years",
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
    experience: "7+ Years",
  },
];

export default function ClientSection() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="py-8 md:py-12 lg:py-20">
      <div className="flex flex-col lg:flex-row w-full  mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full mb-6 lg:mb-0 lg:pr-4">
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 1,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 1,
                spaceBetween: 30,
              },
            }}
            autoplay={{ delay: 2800, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            loop={true}
            className="team-carousel-swiper h-auto rounded-2xl overflow-visible"
          >
            {teamMembers.map((member) => (
              <SwiperSlide key={member.id}>
                <div
                  className="flex flex-col lg:flex-row group relative w-full shadow-xl overflow-hidden 
                  bg-cover bg-center bg-no-repeat
                  transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
                  style={{
                    backgroundImage: "url('/Assets/card-background.svg')",
                  }}
                >
                  <div className="relative w-full lg:w-2/5 xl:w-1/3 flex flex-col items-center justify-center p-4 lg:p-6 z-10">
                    {/* Founder Image Container */}
                    <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 xl:w-72 xl:h-72 mb-4 ">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-contain "
                      />

                      {/* 24 Years Experience Badge */}
                      <div className=" text-center absolute -bottom-6 -right-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs md:text-sm font-bold px-3 py-2 rounded-sm shadow-lg transform ">
                        {member.experience} <br /> Of Experience
                      </div>
                    </div>

                    {/* Contact Info - Mobile */}
                    <div className="flex flex-col gap-3 w-full max-w-xs lg:hidden">
                      <a
                        href={`tel:${member.phoneNumber.replace(/\s/g, "")}`}
                        className="flex items-center justify-center gap-2 text-sm text-gray-800 font-semibold transition bg-white/95 hover:bg-white p-3 rounded-xl w-full shadow-md"
                      >
                        <Phone className="w-4 h-4 text-blue-600" />
                        <span>{member.phoneNumber}</span>
                      </a>

                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center justify-center gap-2 text-sm text-gray-800 font-semibold bg-white/95 hover:bg-white p-3 rounded-xl w-full shadow-md"
                      >
                        <Mail className="w-4 h-4 text-blue-600" />
                        <span className="truncate">{member.email}</span>
                      </a>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="relative w-full lg:w-3/5 xl:w-2/3 p-4 md:p-6 lg:p-8 flex flex-col justify-center z-10">
                    {/* <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-white hover:text-blue-200 transition mb-4 md:mb-6 text-center lg:text-left">
                      Our Director Introduction
                    </h3> */}
                    <Link href="/about-us">
                      <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-white hover:text-blue-200 transition mb-4 md:mb-6 text-center lg:text-left">
                        {member.name}
                      </h3>
                    </Link>

                    <div className="flex flex-col gap-3 md:gap-4 w-full">
                      {member.companies.map((company, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-4
                          bg-white/20 border border-white/30 backdrop-blur-sm
                          px-4 py-3 rounded-xl text-white shadow-lg transition-all hover:bg-white/25"
                        >
                          <span className="font-bold text-white text-sm md:text-base">
                            {company.position}
                          </span>

                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center">
                              <div className="flex items-center justify-center">
                                <div className="relative w-12 h-12 md:w-16 md:h-16 lg:w-150 lg:h-30">
                                  <Image
                                    src={companyLogos[company.CName]}
                                    alt={company.CName}
                                    fill
                                    className="object-contain"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Contact Info - Desktop */}
                    <div className="hidden lg:flex justify-center lg:justify-start gap-4 md:gap-6 mt-6 md:mt-8">
                      <a
                        href={`tel:${member.phoneNumber.replace(/\s/g, "")}`}
                        className="flex items-center gap-2 text-sm md:text-base text-gray-800 font-semibold transition bg-white/95 hover:bg-white px-4 py-3 rounded-xl shadow-md"
                      >
                        <Phone className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                        <span>{member.phoneNumber}</span>
                      </a>

                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-2 text-sm md:text-base text-gray-800 font-semibold bg-white/95 hover:bg-white px-4 py-3 rounded-xl shadow-md"
                      >
                        <Mail className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                        <span className="">{member.email}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
