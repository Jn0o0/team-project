import React from 'react'
import Hero from '../components/HomeComponents/Hero'
import HeroSection from '../components/HomeComponents/HeroSection'
import CategoriesSection from '../components/HomeComponents/CategoriesSection'
import ProductSection from '../components/HomeComponents/ProductSection'
import PromoBanner from '../components/HomeComponents/PromoBanner'
import AboutSection from '../components/HomeComponents/AboutSection'


export default function home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <main>
        <Hero />
        <HeroSection/>
        <CategoriesSection/>
        <ProductSection title="The favorites, For a reason" subtitle="Best sellers, chosen for your everyday."  apiUrl ="https://dummyjson.com/products/category/smartphones" bg="bg-white"/>
        <ProductSection title="Fresh finds, New possibilities" subtitle="Explore the latest additions to the Voltra collection"  apiUrl ="https://dummyjson.com/products/category/laptops" bg="bg-[#F5F7FA]"/>
        <PromoBanner/>
        <AboutSection/>
      </main>
    </div>
  )
}
