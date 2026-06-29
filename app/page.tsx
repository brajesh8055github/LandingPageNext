// import Image from "next/image";
"use client"
import './globals.css'
import GetStarted from './components/GetStarted'
import Footer from './components/Footer'
import WhyChooseUs from './components/WhyChooseUs'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Ready from './components/Ready'
import HowWorks from './components/HowWorks'
import WhyUs from './components/WhyUs'
import WhatMakes from './components/WhatMakes'








export default function Home() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <WhyChooseUs/>
      <WhyUs/>
      <WhatMakes/>
      <HowWorks/>
      <Ready/>
      <GetStarted/>
      <Footer/>
    </div>
  );
}
