import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// import Scrollnext from "./Scrollnext";

const brands = [
  { id: 1, icon: "/Assets/client logo/1.png" },
  { id: 2, icon: "/Assets/client logo/2.png" },
  { id: 3, icon: "/Assets/client logo/3.png" },
  { id: 4, icon: "/Assets/client logo/4.png" },
  { id: 5, icon: "/Assets/client logo/5.png" },
  { id: 6, icon: "/Assets/client logo/6.png" },
  { id: 7, icon: "/Assets/client logo/7.png" },
  { id: 8, icon: "/Assets/client logo/8.png" },
  { id: 9, icon: "/Assets/client logo/9.png" },
  { id: 10, icon: "/Assets/client logo/10.png" },
  { id: 11, icon: "/Assets/client logo/11.png" },
  { id: 12, icon: "/Assets/client logo/12.png" },
  { id: 13, icon: "/Assets/client logo/13.png" },
  { id: 14, icon: "/Assets/client logo/14.png" },
  { id: 15, icon: "/Assets/client logo/15.png" },
  { id: 16, icon: "/Assets/client logo/16.png" },
  { id: 17, icon: "/Assets/client logo/17.png" },
  { id: 18, icon: "/Assets/client logo/18.png" },
  { id: 19, icon: "/Assets/client logo/19.png" },
  { id: 20, icon: "/Assets/client logo/20.png" },
  { id: 21, icon: "/Assets/client logo/21.png" },
  { id: 22, icon: "/Assets/client logo/22.png" },
  { id: 23, icon: "/Assets/client logo/23.png" },
  { id: 24, icon: "/Assets/client logo/24.png" },
  { id: 25, icon: "/Assets/client logo/25.png" },
  { id: 26, icon: "/Assets/client logo/26.png" },
  { id: 27, icon: "/Assets/client logo/27.png" },
  { id: 28, icon: "/Assets/client logo/28.png" },
  { id: 29, icon: "/Assets/client logo/29.png" },
  { id: 30, icon: "/Assets/client logo/30.png" },
];


export default function ClientSection() {
  return (
    <section className=" py-20">
      <div className="flex flex-col lg:flex-row w-full container mx-auto">
        <div className="w-full  relative">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="mb-2 text-2xl lg:text-6xl xl:text-6xl font-bold  font-serif tracking-wide text-white leading-tight">
              Clients Who Trust Us
            </h2>
          </div>
          <div className="grid grid-cols-3 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 gap-6 ">
            {brands.map((brand) => (
              <div
                key={brand.id}
                className="flex items-center justify-center p-2 sm:p-3 bg-white rounded-lg shadow-md border border-gray-100 hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <div className="relative w-16 h-8 xs:w-18 xs:h-9 sm:w-20 sm:h-10 md:w-24 md:h-12 lg:w-40 lg:h-14">
                  <Image
                    src={brand.icon}
                    alt={`Client logo ${brand.id}`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 480px) 64px, (max-width: 640px) 72px, (max-width: 768px) 80px, 96px, 112px"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* <Scrollnext /> */}
    </section>
  );
}
