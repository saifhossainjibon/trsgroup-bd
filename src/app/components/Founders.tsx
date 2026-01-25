"use client";
import React from "react";
import Image from "next/image";

interface FoundersProps {
  companyName?: string;
}

const Founders: React.FC<FoundersProps> = ({ companyName = "TRS Group" }) => {
  const leadership = [
    {
      name: "Jahidul Islam",
      position: "Chairman",
      phoneNumber: "+8801711-778333",
      email: "jahid@trsgroup-bd.com",
      image: "/founders/TRS GROUP.jpg",
      message: `
        At ${companyName}, our journey has always been shaped by honesty and integrity.
        From day one, we have aimed to build a trustful and long-lasting relationship with our clients,
        partners, and our hardworking team. Every project we complete carries our dedication and fast-spirited
        attitude, which reflects our passion for delivering excellence in every step. We understand that great work
        is not only about performance but also about values.
        
        Over the years, the bond between ${companyName} and our clients has grown stronger because of our
        cooperative mindset and our promise to stand by our commitments. I truly believe that when a company
        operates with honesty and integrity, success naturally follows. Our mission is to continue
        this tradition — serving with trust, speed, and professionalism.
      `,
    },
    {
      name: "Muhammad Rafiqul Islam",
      position: "Managing Director",
      phoneNumber: "+8801711-778444",
      email: "rafiqul@trsgroup-bd.com",
      image: "/founders/TRS GROUP 5.jpg",
      message: `
        As the Managing Director of ${companyName}, I take great pride in our commitment to honesty,
        integrity, and trustful business practices. Every success we achieve
        is built upon the strong foundation of teamwork, responsibility, and dedication to work.
        Our team performs with fast spirit, always striving to exceed expectations while
        maintaining ethical standards in everything we do.
        
        The bond between our organization and our clients is what truly sets us apart.
        We have built this trust over years of cooperative work and sincere effort.
        ${companyName} will always move forward with a spirit of innovation and integrity,
        ensuring our services remain dependable and efficient for both domestic and international markets.
      `,
    },
    {
      name: "Md. Eusuf Ali",
      position: "Deputy Managing Director",
      image: "/founders/TRS GROUP 1.jpg",
      phoneNumber: "+8801711-778555",
      email: "eusuf@trsgroup-bd.com",
      message: `
        At ${companyName}, we stand proud as a symbol of honesty and integrity.
        Every member of our team works with a trustful mindset and brings a fast-spirited
        energy to every challenge. We know that success only comes through consistent work and
        a cooperative approach that respects both our clients and our partners.
        
        The deep bond within our organization reflects our unity and shared purpose.
        We have always focused on building long-term relationships through honesty and reliability.
        With a clear vision and a strong foundation, ${companyName} continues to grow — driven by passion, discipline,
        and a commitment to deliver the best.
      `,
    },
    {
      name: "Siam Rahman Sudip",
      position: "Director",
      image: "/founders/TRS GROUP 4.jpg",
      phoneNumber: "+8801711-778666",
      email: "sudip@trsgroup-bd.com",
      message: `
        ${companyName} is more than just a company — it is a family built on honesty and integrity.
        Our trustful connections with clients and partners are the result of dedicated work
        and our fast-spirited mindset that drives us every day. We believe that being cooperative
        and open in communication is the key to lasting partnerships and mutual success.
        
        Our bond with customers has always been strong, and we continue to strengthen it by
        maintaining transparency and reliability in every service we provide. With honesty guiding our path,
        ${companyName} remains committed to delivering quality, speed, and innovation in everything we do.
      `,
    },
  ];

  return (
    <div>
      <section className="bg-transparent py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">

            <h2 className="text-center text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
              Meet The Founders
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Guided by industry pioneers with decades of combined experience in
              global business transformation and innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {leadership.map((leader, index) => (
              <div
                key={index}
                className="group relative  bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-300 hover:border-sky-200  hover:-translate-y-2 overflow-hidden "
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
                    <p className="font-semibold text-blue-600 mb-3">
                      {leader.position}
                    </p>
                  </div>
                </div>

                <div className="p-8">
                  <div className="text-gray-700 text-base leading-relaxed space-y-4">
                    {leader.message.split("\n").map(
                      (paragraph, idx) =>
                        paragraph.trim() && (
                          <p key={idx} className="leading-7 text-justify">
                            {paragraph}
                          </p>
                        )
                    )}
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <p className="font-semibold text-gray-800">
                      Warm regards,
                      <br />
                      <span className="text-blue-600">{leader.name}</span>
                      <br />
                      {leader.position}, {companyName}
                      <br />
                      {leader.phoneNumber && (
                        <>
                          Phone:{" "}
                          <a
                            href={`tel:${leader.phoneNumber}`}
                            className="text-blue-600 hover:underline"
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
                            className="text-blue-600 hover:underline"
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
};

export default Founders;

// "use client";

// import React from "react";
// import { Award } from "lucide-react";
// import Image from "next/image";

// // Define the TypeScript types for clarity
// interface Leader {
//   name: string;
//   position: string;
//   image: string;
// }

// interface FoundersProps {
//   title?: string;
//   subtitle?: string;
//   sectionLabel?: string;
//   icon?: React.ReactNode;
//   data: Leader[];
// }

// const Founders: React.FC<FoundersProps> = ({
//   title = "Meet Our Leaders",
//   subtitle = "Guided by industry pioneers with decades of combined experience in global business transformation.",
//   sectionLabel = "LEADERSHIP",
//   icon = <Award className="w-5 h-5 text-blue-600" />,
//   data,
// }) => {
//   return (
//     <section className="bg-white py-16">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header Section */}
//         <div className="text-center mb-16">
//           <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-blue-50 border border-blue-100 mb-8">
//             {icon}
//             <span className="text-sm font-semibold text-gray-700">
//               {sectionLabel}
//             </span>
//           </div>

//           <h2 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6">
//             {title}
//           </h2>
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
//         </div>

//         {/* Cards Section */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {data.map((leader, index) => (
//             <div
//               key={index}
//               className="pt-3 px-3 group relative bg-white rounded-2xl shadow-lg border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
//             >
//               <div className="relative h-80 overflow-hidden">
//                 <Image
//                   src={leader.image}
//                   alt={leader.name}
//                   fill
//                   className="rounded-2xl object-cover transition-transform duration-500 group-hover:scale-110"
//                 />
//               </div>

//               <div className="py-6">
//                 <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
//                   {leader.name}
//                 </h3>
//                 <p className="font-semibold text-blue-600 mb-3 text-center">
//                   {leader.position}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Founders;
