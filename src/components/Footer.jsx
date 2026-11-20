import React from 'react'
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div>
      <div className='bg-[#111827] h-64.5 px-30 py-12 max-sm:h-123 max-sm:p-6 max-lg:p-12'>
        <div className='flex gap-12 max-sm:flex-col max-sm:gap-6'>
        <div className='text-white text-3xl font-bold font-[inter]'>
            <Link to="/">voltra</Link>
            <div className='text-[#CBD5E1] text-sm font-normal mt-3 w-105 max-lg:w-62 '>Better technology</div>
            <div className='text-[#CBD5E1] text-sm font-normal'>A better everyday</div>
        </div>
        <div className='flex flex-col gap-3 text-[#CBD5E1] text-xs w-55'>
            <div className='font-semibold text-sm text-white w-31.5'>Explore</div>
            <Link to="/shop">Shop all</Link>
            <Link to="/about">About us</Link>
            <Link to="/contact">Contact us</Link>
        </div>
        <div className='flex flex-col gap-3 text-[#CBD5E1] text-xs'>
            <div className='font-semibold text-sm text-white w-31'>Support</div>
            <Link to="/contact">Shipping & returns</Link>
            <Link to="/contact">Warranty</Link>
            <Link to="/contact">Help & FAQ</Link>
        </div>
        </div>
        <div className='flex mt-10 text-xs text-[#CBD5E1] justify-between max-sm:mt-8 max-sm:flex-col'>
            <div>© 2026 Voltra All rights reserved</div>
            <div>Privacy policy  ·  Terms  </div>
        </div>
      </div>
    </div>
  )
}