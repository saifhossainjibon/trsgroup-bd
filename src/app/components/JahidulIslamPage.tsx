import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import Link from "next/link";

export default function JahidulIslamPage() {
  return (
    <section className="">
      <div className="flex flex-col lg:flex-row w-full mx-auto">
        <div className="w-full">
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
              <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 xl:w-72 xl:h-72 mb-4">
                <Image
                  src="/founders/TRS GROUP.jpg"
                  alt="Jahidul Islam"
                  fill
                  className="object-contain"
                />

                {/* Experience Badge */}
                <div className="text-center absolute -bottom-6 -right-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs md:text-sm font-bold px-3 py-2 rounded-sm shadow-lg transform">
                  7+ Years <br /> Of Experience
                </div>
              </div>

              {/* Contact Info - Mobile */}
              <div className="flex flex-col gap-3 w-full max-w-xs lg:hidden">
                <a
                  href="tel:+8801711778333"
                  className="flex items-center justify-center gap-2 text-sm text-gray-800 font-semibold transition bg-white/95 hover:bg-white p-3 rounded-xl w-full shadow-md"
                >
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span>+8801711-778333</span>
                </a>

                <a
                  href="mailto:jahid@trsgroup-bd.com"
                  className="flex items-center justify-center gap-2 text-sm text-gray-800 font-semibold bg-white/95 hover:bg-white p-3 rounded-xl w-full shadow-md"
                >
                  <Mail className="w-4 h-4 text-blue-600" />
                  <span className="truncate">jahid@trsgroup-bd.com</span>
                </a>
              </div>
            </div>

            {/* Content Section */}
            <div className="relative w-full lg:w-3/5 xl:w-2/3 p-4 md:p-6 lg:p-8 flex flex-col justify-center z-10">
              <Link href="/about-us">
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-white hover:text-blue-200 transition mb-4 md:mb-6 text-center lg:text-left">
                  Jahidul Islam
                </h3>
              </Link>

              <div className="flex flex-col gap-3 md:gap-4 w-full">
                {/* Company 1 */}
                <div
                  className="flex items-center gap-4
                  bg-white/20 border border-white/30 backdrop-blur-sm
                  px-4 py-3 rounded-xl text-white shadow-lg transition-all hover:bg-white/25"
                >
                  <span className="font-bold text-white text-sm md:text-base">
                    Chairman
                  </span>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center">
                      <div className="flex items-center justify-center">
                        <div className="relative w-12 h-12 md:w-16 md:h-16 lg:w-150 lg:h-30">
                          <Image
                            src="/Assets/company-pad/trsglobal.svg"
                            alt="TRS Global Services Ltd."
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Company 2 */}
                <div
                  className="flex items-center gap-4
                  bg-white/20 border border-white/30 backdrop-blur-sm
                  px-4 py-3 rounded-xl text-white shadow-lg transition-all hover:bg-white/25"
                >
                  <span className="font-bold text-white text-sm md:text-base">
                    Deputy Managing Director
                  </span>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center">
                      <div className="flex items-center justify-center">
                        <div className="relative w-12 h-12 md:w-16 md:h-16 lg:w-150 lg:h-30">
                          <Image
                            src="/Assets/company-pad/promico.svg"
                            alt="PROMICO LOGISTIC BANGLADESH LTD."
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Info - Desktop */}
              <div className="hidden lg:flex justify-center lg:justify-start gap-4 md:gap-6 mt-6 md:mt-8">
                <a
                  href="tel:+8801711778333"
                  className="flex items-center gap-2 text-sm md:text-base text-gray-800 font-semibold transition bg-white/95 hover:bg-white px-4 py-3 rounded-xl shadow-md"
                >
                  <Phone className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                  <span>+8801711-778333</span>
                </a>

                <a
                  href="mailto:jahid@trsgroup-bd.com"
                  className="flex items-center gap-2 text-sm md:text-base text-gray-800 font-semibold bg-white/95 hover:bg-white px-4 py-3 rounded-xl shadow-md"
                >
                  <Mail className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                  <span className="">jahid@trsgroup-bd.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}