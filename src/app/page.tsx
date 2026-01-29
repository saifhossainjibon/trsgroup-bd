"use client";
import React from "react";
import Hero from "./components/hero";
import Aboutthegroup from "./components/Aboutthegroup";
import Services from "./components/Services";
import Whytochooseus from "./components/Whytochooseus";
import GlobalOffices from "./components/Globaloffice";
import Globalnetwork from "./components/Globalnetwork";
import Important from "./components/important";
// import HeroBanner from "./components/herobanner";
// import TeamSection from "./components/Button3D";
// import BusinessCard from "./components/BusinessCard";
import HeroBanner from "./components/finalHero";
import BlogPage from "./blogs/page";
// import Scrollnext from "./components/Scrollnext";
// import Clientscrool from "./components/Clientscrool";
// import HeroBanner from "./components/herobanner";
// import Blog from "./blogs/page";

export default function Home() {
  return (
    <div className="">
      {/* <Scrollnext/> */}
      <HeroBanner/>
      {/* <HeroBanner/> */}
      {/* <TeamSection/> */}
      {/* <BusinessCard/> */}
      <Aboutthegroup />
      <Hero />
      <Globalnetwork />
      {/* <Clientscrool/> */}
      <Services />
      {/* <Companies /> */}
      
      <Whytochooseus />
      <section className="bg-blue-50">
        <Important />
      </section>
      <GlobalOffices />
      <BlogPage />
    </div>
  );
}
