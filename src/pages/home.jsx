import React from 'react'
import Hero from '../components/Hero'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import Footer from '../components/Footer'


export default function home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Navbar />
      <main>
        <Hero />
        <HeroSection/>
      </main>
      <Footer />
    </div>
  )
}
