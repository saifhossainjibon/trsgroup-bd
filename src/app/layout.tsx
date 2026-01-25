// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import Footer from "./components/footer";
// import Header from "./components/header";
// import Head from 'next/head';

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "TRS GROUP | Empowering Your Business",
//   description: "TRS Group — A trusted name in logistics and trade services. We value honesty, reliability, and speed with security. Serving local and international partners with dedication and integrity for over a decade.",
  
//   openGraph: {
//     type: "website",
//     url: "https://www.trsgroup-bd.com/",
//     title: "TRS GROUP | Empowering Your Business",
//     description: "TRS Group — A trusted name in logistics and trade services. We value honesty, reliability, and speed with security. Serving local and international partners with dedication and integrity for over a decade.",
//     images: "/Assets/trs group.png",
//   },
  
//   twitter: {
//     card: "summary_large_image",
//     site: "https://www.trsgroup-bd.com/",
//     title: "TRS GROUP | Empowering Your Business",
//     description: "TRS Group — A trusted name in logistics and trade services. We value honesty, reliability, and speed with security. Serving local and international partners with dedication and integrity for over a decade.",
//     images: "/Assets/trs group.png",
//   },
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//             <Head>
//         <title>TRS GROUP | Empowering Your Business</title>
//         <meta name="description" content="Your business description here" />
        
//         {/* Open Graph / Facebook */}
//         <meta property="og:type" content="website" />
//         <meta property="og:url" content="https://www.trsgroup-bd.com/" />
//         <meta property="og:title" content="TRS GROUP | Empowering Your Business" />
//         <meta property="og:description" content="TRS Group — A trusted name in logistics and trade services. We value honesty, reliability, and speed with security. Serving local and international partners with dedication and integrity for over a decade." />
//         <meta property="og:image" content="/Assets/trs group.png" />

//         {/* Twitter */}
//         <meta property="twitter:card" content="/Assets/trs group.png" />
//         <meta property="twitter:url" content="https://www.trsgroup-bd.com/"  />
//         <meta property="twitter:title" content="TRS GROUP | Empowering Your Business" />
//         <meta property="twitter:description" content="TRS Group — A trusted name in logistics and trade services. We value honesty, reliability, and speed with security. Serving local and international partners with dedication and integrity for over a decade." />
//         <meta property="twitter:image" content="/Assets/trs group.png" />
//       </Head>
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//       >
//         <Header />
//         {children}
//         <Footer />
//       </body>
//     </html>
//   );
// }


import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/footer";
import Header from "./components/header";
import { AuthProvider } from '../contexts/AuthContext';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TRS GROUP | Empowering Your Business",
  description: "TRS Group — A trusted name in logistics and trade services. We value honesty, reliability, and speed with security. Serving local and international partners with dedication and integrity for over a decade.",
  
  openGraph: {
    type: "website",
    url: "https://www.trsgroup-bd.com/",
    title: "TRS GROUP | Empowering Your Business",
    description: "TRS Group — A trusted name in logistics and trade services. We value honesty, reliability, and speed with security. Serving local and international partners with dedication and integrity for over a decade.",
    images: [
      {
        url: "/Assets/trs group.png",
        width: 1200,
        height: 630,
        alt: "TRS GROUP - Empowering Your Business",
      },
    ],
  },
  
  twitter: {
    card: "summary_large_image",
    site: "https://www.trsgroup-bd.com/",
    title: "TRS GROUP | Empowering Your Business",
    description: "TRS Group — A trusted name in logistics and trade services. We value honesty, reliability, and speed with security. Serving local and international partners with dedication and integrity for over a decade.",
    images: "/Assets/trs group.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
        <Header />
        {children}
        <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}