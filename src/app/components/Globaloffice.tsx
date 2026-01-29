import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import Image from "next/image";

const GlobalOffices: React.FC = () => {
  const offices = [
    {
      city: "DHAKA Corporate Oﬃce",
      branch: "PROMICO LOGISTIC BANGLADESH LTD., TRS GLOBAL SERVICES LTD., TRS SYNDICATE, BADAL ENTERPRISE, R.R. FASHIONS",
      address: "House-05, Road-2/A, Block-E, Sector-17, Uttara",
      postal: "Dhaka-1230, Bangladesh",
      phone: "88-02-55074545, +8801711-778333",
      email: "info@trsgroupbd.com",
      href: "",
    },
    {
      city: "DHAKA Registered Oﬃce",
      branch: "PROMICO LOGISTIC BANGLADESH LTD., TRS GLOBAL SERVICES LTD., TRS SYNDICATE, BADAL ENTERPRISE, R.R. FASHIONS",
      address: "37, Mukta Bangla Shopping Complex (4th Floor), Mirpur-1",
      postal: "Dhaka-1216, Bangladesh",
      phone: "88-02-55074545, +8801711-778444",
      email: "info@trsgroupbd.com",
      href: "https://maps.app.goo.gl/TExAnHRe8uN71XeE8",
    },
    {
      city: "CHITTAGONG Oﬃce",
      branch: "PROMICO LOGISTIC BANGLADESH LTD., TRS GLOBAL SERVICES LTD., TRS SYNDICATE, BADAL ENTERPRISE, R.R. FASHIONS",
      // address: "Ground Floor-76/77, K.M Tower, Agrabad C/A",
      address:
        " K.M Tower, 76/77 Ground Floor, Agrabad Commercial Area, Agrabad",
      postal: "CHITTAGONG-4000, Bangladesh",
      phone: "+8801908-394899, +8801716-856162, +8801711-778666",
      email: "info@trsgroupbd.com",
      href: "https://maps.app.goo.gl/GzsqWFka14HbNPga8",
    },
    {
      city: "BENAPOLE Oﬃce",
      branch: "PROMICO LOGISTIC BANGLADESH LTD., TRS GLOBAL SERVICES LTD., TRS SYNDICATE, BADAL ENTERPRISE, R.R. FASHIONS",
      address: "Benapole Bazar, Benapole, Jessore, Bangladesh",
      postal: "",
      phone: "01727-381633, +8801929-653945",
      email: "info@trsgroupbd.com",
      href: "https://maps.app.goo.gl/75w2b42avvHQeDCo7",
    },
    {
      city: "Savar Oﬃce(DEPZ)",
      branch: "PROMICO LOGISTIC BANGLADESH LTD., TRS GLOBAL SERVICES LTD., TRS SYNDICATE, BADAL ENTERPRISE, R.R. FASHIONS",
      address: "DEPZ Savar, Dhaka, Bangladesh",
      postal: "",
      phone: "+8801715-222888, +8801711-778777",
      email: "info@trsgroupbd.com",
      href: "https://maps.app.goo.gl/6dKXQpXE6FiZ7UrP8",
    },

    {
      city: "KHULNA Oﬃce(Mongla)",
      branch: "PROMICO LOGISTIC BANGLADESH LTD., TRS GLOBAL SERVICES LTD., TRS SYNDICATE, BADAL ENTERPRISE, R.R. FASHIONS",
      address: "House-40, Road-15, khalishpur, Khulna, Bangladesh",
      postal: "",
      phone: "+8801716-718016",
      email: "info@trsgroupbd.com",
      href: "https://share.google/YEc8cmLCb4yvu8lKP",
    },
  ];

  return (
    <section className="relative py-20 bg-blue-50 overflow-hidden">
      {/* World Map Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDIwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjMDAwMDAwIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz4KPHBhdGggZD0iTTAgNTBIMjAwTTUwIDBWMTBWNzBWMTBWMTAwTTEwMCAxMFY5ME0xNTAgMTBWOE0xNTAgOTJWOTBNMTUwIDEwVjkyTTE1MCAxMFY5MiIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utb3BhY2l0eT0iMC4xIi8+Cjwvc3ZnPgo=')] bg-repeat"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <div className="text-center pb-8">
          <div className="mx-auto w-40 h-34 p-1 bg-white rounded-xl border border-emerald-100/60 flex items-center justify-center transition-all duration-500 shadow-xl">
            <Image
              src="/Assets/trs-logo.png"
              alt="Our Values"
              width={240}
              height={24}
              className="object-contain"
            />
          </div>
          <h2 className="mt-6 text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text  font-serif  tracking-wide text-transparent leading-tight">
            Our Bangladesh Offices
          </h2>
        </div>

        {/* Offices Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {offices.map((office, index) => (
            <div
              key={index}
              className="shadow-lg group relative bg-white rounded-2xl border border-gray-200/80 hover:border-gray-300 transition-all duration-500 hover:shadow-2xl overflow-hidden flex flex-col h-full"
            >
              {/* Header with Gradient */}
              <div className="relative  bg-gradient-to-r  from-slate-900 via-slate-800 to-slate-900 p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    {/* <Building2 className="w-6 h-6" /> */}
                    {/* <div className="mx-auto w-30 h-24 p-1 bg-white rounded-xl border border-emerald-100/60 flex items-center justify-center transition-all duration-500 shadow-xl">
                      <Image
                        src="/Assets/trs-logo.png" 
                        alt="Our Values"
                        width={240}
                        height={24}
                        className="object-contain"
                      />
                    </div> */}
                    <h3 className="text-xl font-bold">{office.city}</h3>
                  </div>
                </div>

                {office.branch && (
                  <div className="inline-flex items-center px-3 py-1 bg-white/20 backdrop-blur-sm rounded-sm border border-white/30">
                    <span className="text-sm font-semibold">
                      {office.branch}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Address */}
                <div className="">
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700 font-medium mb-1">
                        {office.address}
                      </p>
                      <p className="text-gray-500 text-sm">{office.postal}</p>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-3 mt-auto">
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-600">{office.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-gray-600 truncate">
                      {office.email}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                {/* <button className="w-full mt-6 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium text-sm transition-all duration-300 hover:scale-105 group/btn flex items-center justify-center gap-2">
                  <span>Get Directions</span>
                  <MapPin className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
                </button> */}
                <a href={office.href} target="_blank" rel="noopener noreferrer">
                  <button className="w-full mt-6 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium text-sm transition-all duration-300 hover:scale-105 group/btn flex items-center justify-center gap-2">
                    <span>Get Directions</span>
                    <MapPin className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
                  </button>
                </a>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-blue-200 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        {/* <div className="text-center mt-16">
          <div className="inline-flex flex-col items-center gap-6 bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Need Local Support?
              </h3>
              <p className="text-gray-600">
                Our global team is ready to assist you in your timezone and
                language.
              </p>
            </div>
            <button className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-700 to-blue-900 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              Contact Nearest Office
            </button>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default GlobalOffices;
