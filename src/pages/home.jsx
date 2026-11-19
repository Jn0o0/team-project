import React from 'react'
import Hero from '../components/Hero'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import CategoriesSection from '../components/CategoriesSection'
import ProductSection from '../components/ProductSection'
import PromoBanner from '../components/PromoBanner'
import AboutSection from '../components/AboutSection'


export default function home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <main>
        <Hero />
        <HeroSection/>
        <CategoriesSection/>
        <ProductSection title="The favorites, For a reason" subtitle="Best sellers, chosen for your everyday."  apiUrl ="https://dummyjson.com/products/category/smartphones" bg="bg-white"/>
        <ProductSection title="Fresh finds, New possibilities" subtitle="Explore the latest additions to the Voltra collection"  apiUrl ="   https://dummyjson.com/products/category/laptops" bg="bg-[#F5F7FA]"/>
        <PromoBanner/>
        <AboutSection/>
      </main>
    </div>
  )
}
