// "use client";

// import { useRef } from "react";
// import { motion } from "framer-motion";
// import { useInView } from "react-intersection-observer";
// import { Star, Quote } from "lucide-react";
// import Image from "next/image";

// // Import Swiper
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import type { Swiper as SwiperType } from "swiper";

// // Import Swiper styles
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// const Testimonials = () => {
//   const [ref, inView] = useInView({
//     triggerOnce: true,
//     threshold: 0.1,
//   });
//   const swiperRef = useRef<SwiperType | null>(null);

//   const testimonials = [
//     {
//       name: "Sarah Johnson",
//       role: "Fashion Brand Owner",
//       company: "Elegant Threads",
//       image:
//         "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300",
//       quote:
//         "Techminds transformed our vision into a stunning e-commerce platform. Our sales increased by 300% within the first quarter!",
//       rating: 5,
//     },
//     {
//       name: "Marcus Chen",
//       role: "Creative Director",
//       company: "Pixel Studios",
//       image:
//         "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300",
//       quote:
//         "The attention to detail and creative approach exceeded all our expectations. Our new website perfectly captures our brand essence.",
//       rating: 5,
//     },
//     {
//       name: "Emma Rodriguez",
//       role: "Travel Agency Owner",
//       company: "Adventure Awaits",
//       image:
//         "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300",
//       quote:
//         "Working with Techminds was a game-changer. The website is beautiful, functional, and has significantly boosted our bookings.",
//       rating: 5,
//     },
//     {
//       name: "David Thompson",
//       role: "Restaurant Owner",
//       company: "Urban Bites",
//       image:
//         "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300",
//       quote:
//         "The online ordering system developed by Techminds revolutionized our business. Customer satisfaction is at an all-time high!",
//       rating: 5,
//     },
//     {
//       name: "Lisa Wang",
//       role: "CEO",
//       company: "TechInnovate",
//       image:
//         "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300",
//       quote:
//         "Professional, efficient, and incredibly talented. Techminds delivered beyond our expectations on every front.",
//       rating: 5,
//     },
//     {
//       name: "Alex Rivera",
//       role: "Marketing Director",
//       company: "Growth Hackers",
//       image:
//         "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300",
//       quote:
//         "The digital marketing strategy implemented by Techminds generated incredible ROI. Absolutely phenomenal results!",
//       rating: 5,
//     },
//   ];

//   return (
//     <section id="testimonials" className="pt-15 bg-transparent">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           ref={ref}
//           initial={{ opacity: 0, y: 30 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-4"
//         >
//           <h2 className="mb-6 text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text  font-serif  tracking-wide text-transparent leading-tight">
//             Client Testimonials
//           </h2>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//             Don&apos;t just take our word for it - hear what our clients have to say
//           </p>
//         </motion.div>

//         {/* Swiper Slider - Always show 3 cards */}
//         <div className="relative">
//           <Swiper
//             onSwiper={(swiper) => {
//               swiperRef.current = swiper;
//             }}
//             modules={[Navigation, Pagination, Autoplay]}
//             spaceBetween={30}
//             slidesPerView={1}
//             centeredSlides={false}
//             breakpoints={{
//               // Mobile: 1 card
//               0: {
//                 slidesPerView: 1,
//                 spaceBetween: 20,
//               },
//               // Tablet: 2 cards
//               768: {
//                 slidesPerView: 2,
//                 spaceBetween: 25,
//               },
//               // Desktop: 3 cards
//               1024: {
//                 slidesPerView: 3,
//                 spaceBetween: 30,
//               },
//             }}
//             navigation={{
//               nextEl: ".swiper-button-next",
//               prevEl: ".swiper-button-prev",
//             }}
//             pagination={{
//               clickable: true,
//               el: ".swiper-pagination",
//               type: "bullets",
//             }}
//             autoplay={{
//               delay: 4000,
//               disableOnInteraction: false,
//               pauseOnMouseEnter: true,
//             }}
//             loop={true}
//             speed={600}
//             className="testimonial-swiper"
//           >
//             {testimonials.map((testimonial, index) => (
//               <SwiperSlide key={testimonial.name}>
//                 <motion.div
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={inView ? { opacity: 1, y: 0 } : {}}
//                   transition={{ duration: 0.6, delay: index * 0.1 }}
//                   className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full relative group flex flex-col"
//                 >
//                   <Quote
//                     className="absolute top-6 right-6 text-blue-200 group-hover:text-blue-300 transition-colors duration-300"
//                     size={32}
//                   />

//                   {/* Rating Stars */}
//                   <div className="flex mb-4 lg:mb-6">
//                     {[...Array(testimonial.rating)].map((_, i) => (
//                       <Star
//                         key={i}
//                         size={18}
//                         className="text-yellow-400 fill-current"
//                       />
//                     ))}
//                   </div>

//                   {/* Quote */}
//                   <blockquote className="text-gray-600 mb-6 lg:mb-8 leading-relaxed text-base lg:text-lg flex-grow">
//                     &quot;{testimonial.quote}&quot;
//                   </blockquote>

//                   {/* Client Info */}
//                   <div className="flex items-center mt-auto">
//                     <div className="relative flex-shrink-0">
//                       <Image
//                         src={testimonial.image}
//                         alt={testimonial.name}
//                         width={64}
//                         height={64}
//                         className="w-12 h-12 lg:w-16 lg:h-16 rounded-full object-cover mr-3 lg:mr-4 border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
//                       />
//                       <div className="absolute inset-0 rounded-full bg-blue-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
//                     </div>
//                     <div className="min-w-0">
//                       <div className="font-bold text-gray-900 text-sm lg:text-lg truncate">
//                         {testimonial.name}
//                       </div>
//                       <div className="text-blue-600 font-medium text-xs lg:text-sm">
//                         {testimonial.role}
//                       </div>
//                       <div className="text-gray-500 text-xs lg:text-sm truncate">
//                         {testimonial.company}
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               </SwiperSlide>
//             ))}
//           </Swiper>

//           {/* Custom Navigation + Pagination */}
//           <div className="flex justify-center items-center mt-12 space-x-4">
//             <button
//               onClick={() => swiperRef.current?.slidePrev()}
//               className="bg-white hover:bg-blue-600 hover:text-white text-gray-800 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-600"
//               aria-label="Previous testimonial"
//             >
//               <svg
//                 className="w-5 h-5 lg:w-6 lg:h-6"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M15 19l-7-7 7-7"
//                 />
//               </svg>
//             </button>

//             {/* Pagination bullets */}
//             <div className="swiper-pagination !relative !w-auto flex justify-center gap-1"></div>

//             <button
//               onClick={() => swiperRef.current?.slideNext()}
//               className="bg-white hover:bg-blue-600 hover:text-white text-gray-800 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-600"
//               aria-label="Next testimonial"
//             >
//               <svg
//                 className="w-5 h-5 lg:w-6 lg:h-6"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9 5l7 7-7 7"
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Custom Styles */}
//       <style jsx global>{`
//         .testimonial-swiper {
//           padding: 20px 0 60px 0;
//         }

//         .swiper-pagination-bullet {
//           width: 10px;
//           height: 10px;
//           background: #cbd5e0;
//           opacity: 0.7;
//           transition: all 0.3s ease;
//         }

//         .swiper-pagination-bullet-active {
//           background: #2563eb;
//           opacity: 1;
//           transform: scale(1.2);
//         }

//         .swiper-slide {
//           height: auto;
//         }

//         /* Ensure consistent card height */
//         .swiper-slide > div {
//           height: 100%;
//         }

//         @media (max-width: 768px) {
//           .testimonial-swiper {
//             padding: 10px 0 50px 0;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default Testimonials;


"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

// Import Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface TestimonialsProps {
  accentColor?: string; // This will be the color you pass, e.g., "blue"
}

const Testimonials = ({ accentColor = "blue" }: TestimonialsProps) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const swiperRef = useRef<SwiperType | null>(null);

  // Color mapping for Tailwind classes
  const colorClasses = {
    blue: {
      gradient: "from-gray-800 to-blue-600",
      text: "text-blue-600",
      border: "border-blue-600",
      bg: "bg-blue-600",
      hoverBg: "hover:bg-blue-600",
      hoverBorder: "hover:border-blue-600",
      pagination: "#2563eb",
      quote: "text-blue-200 group-hover:text-blue-300",
      overlay: "bg-blue-600",
    },
    amber: {
      gradient: "from-gray-800 to-amber-600",
      text: "text-amber-600",
      border: "border-amber-600",
      bg: "bg-amber-600",
      hoverBg: "hover:bg-amber-600",
      hoverBorder: "hover:border-amber-600",
      pagination: "#e17100",
      quote: "text-amber-200 group-hover:text-red-amber",
      overlay: "bg-amber-600",
    },
    green: {
      gradient: "from-gray-800 to-green-600",
      text: "text-green-600",
      border: "border-green-600",
      bg: "bg-green-600",
      hoverBg: "hover:bg-green-600",
      hoverBorder: "hover:border-green-600",
      pagination: "#16a34a",
      quote: "text-green-200 group-hover:text-green-300",
      overlay: "bg-green-600",
    },
    purple: {
      gradient: "from-gray-800 to-purple-600",
      text: "text-purple-600",
      border: "border-purple-600",
      bg: "bg-purple-600",
      hoverBg: "hover:bg-purple-600",
      hoverBorder: "hover:border-purple-600",
      pagination: "#9333ea",
      quote: "text-purple-200 group-hover:text-purple-300",
      overlay: "bg-purple-600",
    },
    indigo: {
      gradient: "from-gray-800 to-indigo-600",
      text: "text-indigo-600",
      border: "border-indigo-600",
      bg: "bg-indigo-600",
      hoverBg: "hover:bg-indigo-600",
      hoverBorder: "hover:border-indigo-600",
      pagination: "#4f46e5",
      quote: "text-indigo-200 group-hover:text-indigo-300",
      overlay: "bg-indigo-600",
    },
  };

  // Get the color classes based on the accentColor prop
  const colors = colorClasses[accentColor as keyof typeof colorClasses] || colorClasses.blue;

const testimonials = [
  {
    name: "James Wilson",
    role: "Operations Manager",
    company: "Global Imports Ltd",
    image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300",
    quote: "TRS Group is very reliable and always delivers on time. We use their service regularly and never face any problems.",
    rating: 5,
  },
  {
    name: "Maria Garcia",
    role: "Logistics Coordinator",
    company: "International Traders Inc",
    image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300",
    quote: "Their international courier service is fast and smooth. Our documents and parcels always reach safely.",
    rating: 5,
  },
  {
    name: "Robert Smith",
    role: "Supply Chain Director",
    company: "Manufacturing Solutions Co",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300",
    quote: "The customs clearance process is handled perfectly by their team. We don't have to worry about any delay or paperwork issues.",
    rating: 5,
  },
  {
    name: "Sarah Brown",
    role: "Business Owner",
    company: "Export Partners LLC",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300",
    quote: "We have been using TRS Group for years. Their professionalism and honesty make them one of the best in the business.",
    rating: 5,
  },
  {
    name: "Michael Zhang",
    role: "Logistics Manager",
    company: "Trade Masters Inc",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300",
    quote: "Their freight forwarding service is excellent. Everything is well-organized, and they keep us updated at every step.",
    rating: 5,
  },
  {
    name: "Jennifer Taylor",
    role: "Operations Director",
    company: "Global Shipping Partners",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300",
    quote: "TRS Group always delivers exactly what they promise. Their communication and service are very impressive.",
    rating: 5,
  }
];

  return (
    <section id="testimonials" className="pt-15 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-4"
        >
                                      <div className="mx-auto w-40 h-34 p-1 bg-white rounded-xl border border-emerald-100/60 flex items-center justify-center transition-all duration-500 shadow-xl">
                            <Image
                              src="/Assets/trs-logo.png" // Add your values image
                              alt="Our Values"
                              width={240}
                              height={24}
                              className="object-contain"
                            />
                          </div>
          <h2 className={`mb-6 text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r ${colors.gradient} bg-clip-text font-serif tracking-wide text-transparent leading-tight`}>
            Client Testimonials
          </h2>
          {/* <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dont just take our word for it - hear what our clients have to say
          </p> */}
        </motion.div>

        {/* Swiper Slider - Always show 3 cards */}
        <div className="relative">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={false}
            breakpoints={{
              // Mobile: 1 card
              0: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              // Tablet: 2 cards
              768: {
                slidesPerView: 2,
                spaceBetween: 25,
              },
              // Desktop: 3 cards
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            pagination={{
              clickable: true,
              el: ".swiper-pagination",
              type: "bullets",
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            speed={600}
            className="testimonial-swiper"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={testimonial.name}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full relative group flex flex-col"
                >
                  <Quote
                    className={`absolute top-6 right-6 ${colors.quote} transition-colors duration-300`}
                    size={32}
                  />

                  {/* Rating Stars */}
                  <div className="flex mb-4 lg:mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className="text-yellow-400 fill-current"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-gray-600 mb-6 lg:mb-8 leading-relaxed text-base lg:text-lg flex-grow">
                    &quot;{testimonial.quote}&quot;
                  </blockquote>

                  {/* Client Info */}
                  {/* <div className="flex items-center mt-auto">
                    <div className="relative flex-shrink-0">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={64}
                        height={64}
                        className="w-12 h-12 lg:w-16 lg:h-16 rounded-full object-cover mr-3 lg:mr-4 border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className={`absolute inset-0 rounded-full ${colors.overlay} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-gray-900 text-sm lg:text-lg truncate">
                        {testimonial.name}
                      </div>
                      <div className={`${colors.text} font-medium text-xs lg:text-sm`}>
                        {testimonial.role}
                      </div>
                      <div className="text-gray-500 text-xs lg:text-sm truncate">
                        {testimonial.company}
                      </div>
                    </div>
                  </div> */}
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation + Pagination */}
          <div className="flex justify-center items-center mt-12 space-x-4">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className={`bg-white ${colors.hoverBg} hover:text-white text-gray-800 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 ${colors.hoverBorder}`}
              aria-label="Previous testimonial"
            >
              <svg
                className="w-5 h-5 lg:w-6 lg:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Pagination bullets */}
            <div className="swiper-pagination !relative !w-auto flex justify-center gap-1"></div>

            <button
              onClick={() => swiperRef.current?.slideNext()}
              className={`bg-white ${colors.hoverBg} hover:text-white text-gray-800 rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 ${colors.hoverBorder}`}
              aria-label="Next testimonial"
            >
              <svg
                className="w-5 h-5 lg:w-6 lg:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx global>{`
        .testimonial-swiper {
          padding: 20px 0 60px 0;
        }

        .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #cbd5e0;
          opacity: 0.7;
          transition: all 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          background: ${colors.pagination};
          opacity: 1;
          transform: scale(1.2);
        }

        .swiper-slide {
          height: auto;
        }

        /* Ensure consistent card height */
        .swiper-slide > div {
          height: 100%;
        }

        @media (max-width: 768px) {
          .testimonial-swiper {
            padding: 10px 0 50px 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;