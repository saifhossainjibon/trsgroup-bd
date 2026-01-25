"use client";

import Image from "next/image";
import { Check, Code, Heart, Truck } from "lucide-react";
export default function LogisticsSection() {
  return (
    <section className="bg-white py-16 px-6 md:px-12 lg:px-24 text-center">
      {/* Top Subtitle */}
      <h4 className="text-red-600 font-semibold italic mb-2">
        Safe Transportation & Logistics
      </h4>

      {/* Main Title */}
      <h2 className="text-3xl md:text-5xl font-bold text-[#0f172a] leading-snug mb-12">
        Fastest & Secured Logistics <br /> Solution & services
      </h2>

      {/* Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
        {/* Card 1 */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
          <div className="relative w-full h-64">
            <Image
              src="/Assets/herobanner1.png"
              alt="Cargo Transportation"
              fill
              className="object-cover"
            />
          </div>
          <div
            className="flex items-center justify-center gap-2 py-4"
            style={{
              backgroundColor: "#fff",
              borderTop: "4px solid transparent",
            }}
          >
            <div className="bg-red-600 p-3 rounded-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="white"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 12l2-2m0 0l7-7 7 7M13 5v6h6m-6 4h6m-6 4h6M5 21h14a2 2 0 002-2v-5a2 2 0 00-2-2H5a2 2 0 00-2 2v5a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="text-[#0f172a] font-semibold text-lg">
              World Wide Courier Service
            </span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
          <div className="relative w-full h-64">
            <Image
              src="Assets/herobanner2.png"
              alt="Train Transportation"
              fill
              className="object-cover"
            />
          </div>
          <div
            className="flex items-center justify-center gap-2 py-4"
            style={{
              backgroundColor: "#fff",
              borderTop: "4px solid transparent",
            }}
          >
            <div className="bg-red-600 p-3 rounded-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="white"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 18L9 21m6-3l.75 3M5.25 18h13.5a.75.75 0 00.75-.75V6.75a.75.75 0 00-.75-.75H5.25a.75.75 0 00-.75.75v10.5c0 .414.336.75.75.75zM5 6h14"
                />
              </svg>
            </div>
            <span className="text-[#0f172a] font-semibold text-lg">
              Indentor & Outsourcing
            </span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
          <div className="relative w-full h-64">
            <Image
              src="/Assets/herobanner3.png"
              alt="Air Transportation"
              fill
              className="object-cover"
            />
          </div>
          <div
            className="flex items-center justify-center gap-2 py-4"
            style={{
              backgroundColor: "#fff",
              borderTop: "4px solid transparent",
            }}
          >
            <div className="bg-red-600 p-3 rounded-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="white"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 19.5l9-15 3.75 7.5L21.75 12 12 21.75l-1.5-6-8.25 3.75z"
                />
              </svg>
            </div>
            <span className="text-[#0f172a] font-semibold text-lg">
              Export, Import & Supply
            </span>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
          <div className="relative w-full h-64">
            <Image
              src="/Assets/herobanner3.png"
              alt="Air Transportation"
              fill
              className="object-cover"
            />
          </div>
          <div
            className="flex items-center justify-center gap-2 py-4"
            style={{
              backgroundColor: "#fff",
              borderTop: "4px solid transparent",
            }}
          >
            <div className="bg-red-600 p-3 rounded-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="white"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 19.5l9-15 3.75 7.5L21.75 12 12 21.75l-1.5-6-8.25 3.75z"
                />
              </svg>
            </div>
            <span className="text-[#0f172a] font-semibold text-lg">
              Govt-authorized Customs Clearing and Forwarding Agent
            </span>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
          <div className="relative w-full h-64">
            <Image
              src="/Assets/herobanner3.png"
              alt="Air Transportation"
              fill
              className="object-cover"
            />
          </div>
          <div
            className="flex items-center justify-center gap-2 py-4"
            style={{
              backgroundColor: "#fff",
              borderTop: "4px solid transparent",
            }}
          >
            <div className="bg-red-600 p-3 rounded-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="white"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 19.5l9-15 3.75 7.5L21.75 12 12 21.75l-1.5-6-8.25 3.75z"
                />
              </svg>
            </div>
            <span className="text-[#0f172a] font-semibold text-lg">
              Freight Forward
            </span>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
          <div className="relative w-full h-64">
            <Image
              src="/Assets/herobanner3.png"
              alt="Air Transportation"
              fill
              className="object-cover"
            />
          </div>
          <div
            className="flex items-center justify-center gap-2 py-4"
            style={{
              backgroundColor: "#fff",
              borderTop: "4px solid transparent",
            }}
          >
            <div className="bg-red-600 p-3 rounded-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="white"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 19.5l9-15 3.75 7.5L21.75 12 12 21.75l-1.5-6-8.25 3.75z"
                />
              </svg>
            </div>
            <span className="text-[#0f172a] font-semibold text-lg">
              Transport & Logistics
            </span>
          </div>
        </div>
      </div>
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-lg h-64">
                    {/* <img
                    src="https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Airplane"
                    className="w-full h-full object-cover"
                  /> */}
                    <Image
                      src="https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Airplane"
                      width={800}
                      height={600}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-lg h-48">
                    {/* <img
                    src="https://images.pexels.com/photos/1172849/pexels-photo-1172849.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Truck on road"
                    className="w-full h-full object-cover"
                  /> */}
                    <Image
                      src="https://images.pexels.com/photos/1172849/pexels-photo-1172849.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Truck on road"
                      width={800}
                      height={600}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* <div className="space-y-4">
                <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-lg h-48">
                  <img
                    src="https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Container truck"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-lg h-64">
                  <img
                    src="https://images.pexels.com/photos/1118857/pexels-photo-1118857.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Truck at night"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div> */}
                <div className="space-y-4">
                  <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-lg h-48 relative">
                    <Image
                      src="https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Container truck"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-gray-100 rounded-3xl overflow-hidden shadow-lg h-64 relative">
                    <Image
                      src="https://images.pexels.com/photos/1118857/pexels-photo-1118857.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Truck at night"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute right-0 bottom-0 flex flex-col gap-2 pr-4 pb-4">
                {[...Array(3)].map((_, rowIndex) => (
                  <div key={rowIndex} className="flex gap-2">
                    {[...Array(3)].map((_, colIndex) => (
                      <div
                        key={colIndex}
                        className="w-2 h-2 rounded-full bg-gray-300"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h1
                  className="text-red-600 text-lg font-semibold mb-4 italic"
                  style={{
                    textDecoration: "underline",
                    textDecorationColor: "#dc2626",
                    textUnderlineOffset: "6px",
                  }}
                >
                  Safe Transportation & Logistics
                </h1>
                <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-6">
                  Modern transport system &<br />
                  secure packaging
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed">
                  A full administration printing background. Print shirts for
                  yourself or your online business Beautiful, customizable
                  template,
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-gray-200 rounded-2xl p-6">
                  <div className="bg-gray-900 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <Code className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Smooth Automation
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    No matter how much you know about a part icular medical
                  </p>
                </div>

                <div className="border border-gray-200 rounded-2xl p-6">
                  <div className="bg-gray-900 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <Truck className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Custom Branding Tools
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    No matter how much you know about a part icular medical
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <div className="bg-red-50 p-3 rounded-lg flex-shrink-0">
                  <Heart
                    className="w-6 h-6 text-red-600"
                    strokeWidth={2}
                    fill="currentColor"
                  />
                </div>
                <p className="text-gray-900 text-base leading-relaxed pt-2">
                  If the NDIS is available in your area and you don&apos;t get
                  any disability supports
                </p>
              </div>

              <div className="flex items-center justify-between pt-4">
                <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold text-base flex items-center gap-3 hover:bg-gray-800 transition-colors">
                  Contact Us
                  <div className="bg-white w-6 h-6 rounded flex items-center justify-center">
                    <Check className="w-4 h-4 text-gray-900" strokeWidth={3} />
                  </div>
                </button>

                <div className="flex items-center gap-3">
                  {/* <div className="flex -space-x-3">
                    <img
                      src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Client"
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Client"
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.pexels.com/photos/1520760/pexels-photo-1520760.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Client"
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Client"
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                  </div> */}
                  <div className="flex -space-x-3">
                    <Image
                      src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Client"
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                    <Image
                      src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Client"
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                    <Image
                      src="https://images.pexels.com/photos/1520760/pexels-photo-1520760.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Client"
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                    <Image
                      src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Client"
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                  </div>

                  <div className="text-gray-900 font-semibold text-sm">
                    10m+ Trusted Global clients
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
