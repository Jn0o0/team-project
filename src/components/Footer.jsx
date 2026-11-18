import React from 'react'
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div>
      <div className='bg-[#111827] h-64.5 w-auto px-30 py-12'>
        <div className='flex gap-12'>
        <div className='text-white text-3xl font-bold font-[inter]'>
            <Link to="/">voltra</Link>
            <div className='text-[#CBD5E1] text-sm font-normal mt-3 w-105 '>Better technology.</div>
            <div className='text-[#CBD5E1] text-sm font-normal w-105'>A better everyday.</div>
        </div>
        <div className='flex flex-col gap-3 text-[#CBD5E1] text-xs w-55'>
            <div className='font-semibold text-sm text-white'>Explore</div>
            <Link to="/shop">Shop all</Link>
            <Link to="/about us">About us</Link>
            <Link to="/contact us">Contact us</Link>
        </div>
        <div className='flex flex-col gap-3 text-[#CBD5E1] text-xs'>
            <div className='font-semibold text-sm text-white'>Support</div>
            <Link to="/contact us">Shipping & returns</Link>
            <Link to="/contact us">Warranty</Link>
            <Link to="/contact us">Help & FAQ</Link>
        </div>
        </div>
        <div className='flex mt-10 text-xs text-[#CBD5E1] justify-between'>
            <div>© 2026 Voltra. All rights reserved.</div>
            <div>Privacy policy  ·  Terms  ·  USD $</div>
        </div>
      </div>
    </div>
  )
}