import React from 'react'
import { Link } from 'react-router-dom';
import smart_ph from '../../assets/images/Smartphonesimage.png'
import laptop_ph from '../../assets/images/Laptopsimage.png'
import tablet_ph from '../../assets/images/Tabletsimage.svg'
import headphone_ph from '../../assets/images/Headphonesimage.svg'
import smartwatch_ph from '../../assets/images/Smartwatchesimage.svg'
import accessories_ph from '../../assets/images/Accessoriesimage.svg'

export default function CategoriesSection() {
  return (
    <>
    <section className='mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-[120px] lg:py-16'>
      <h2 className='text-3xl font-semibold leading-[1.12] lg:text-4xl text-[#111827]'>Find your next upgrade</h2>
      <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
        <Link to='/shop?category=Smartphones' className='flex flex-col items-center gap-3 rounded-2xl bg-[#F5F7FA] p-4 transition-shadow hover:shadow-md'>
          <img src={smart_ph} alt='Iphone' className='h-[88px] w-full max-w-[148px] object-contain'/>
          <span className="text-[13px] font-semibold text-[#111827]">Smartphones</span>
        </Link>
        <Link to='/shop?category=Laptops' className='flex flex-col items-center gap-3 rounded-2xl bg-[#F5F7FA] p-4 transition-shadow hover:shadow-md'>
          <img src={laptop_ph} alt='Laptop' className='h-[88px] w-full max-w-[148px] object-contain'/>
          <span className="text-[13px] font-semibold text-[#111827]">Laptops</span>
        </Link>
        <Link to='/shop?category=Tablets' className='flex flex-col items-center gap-3 rounded-2xl bg-[#F5F7FA] p-4 transition-shadow hover:shadow-md'>
          <img src={tablet_ph} alt='Tablet' className='h-[88px] w-full max-w-[148px] object-contain'/>
          <span className="text-[13px] font-semibold text-[#111827]">Tablets</span>
        </Link>
        <Link to='/shop?category=Headphones' className='flex flex-col items-center gap-3 rounded-2xl bg-[#F5F7FA] p-4 transition-shadow hover:shadow-md'>
          <img src={headphone_ph} alt='Headphone' className='h-[88px] w-full max-w-[148px] object-contain'/>
          <span className="text-[13px] font-semibold text-[#111827]">Headphones</span>
        </Link>
        <Link to='/shop?category=Smartwatches' className='flex flex-col items-center gap-3 rounded-2xl bg-[#F5F7FA] p-4 transition-shadow hover:shadow-md'>
          <img src={smartwatch_ph} alt='Smartwatche' className='h-[88px] w-full max-w-[148px] object-contain'/>
          <span className="text-[13px] font-semibold text-[#111827]">Smartwatches</span>
        </Link>
        <Link to='/shop?category=Accessories' className='flex flex-col items-center gap-3 rounded-2xl bg-[#F5F7FA] p-4 transition-shadow hover:shadow-md'>
          <img src={accessories_ph} alt='Accessorie' className='h-[88px] w-full max-w-[148px] object-contain'/>
          <span className="text-[13px] font-semibold text-[#111827]">Accessories</span>
        </Link>
      </div>
    </section>
    </>
  )
}
