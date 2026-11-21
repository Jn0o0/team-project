import React from 'react'
import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import lap from "../assets/images/lap.svg"
import airpod from "../assets/images/airpod.svg"
import { ArrowRight } from 'lucide-react';
import rigth from "../assets/images/rigth.svg"
import protect from "../assets/images/protect.svg"
import search from "../assets/images/search.svg"
import headphone from "../assets/images/headphones.svg"


export default function AboutUs() {
  return (
    <div>
        <div className='flex max-lg:flex-col gap-12 h-119 max-lg:h-222 bg-[#111827] max-lg:px-8 px-30 py-16'>
            <div className='w-138 max-lg:w-auto '>
                <p className='text-[#38BDF8] font-semibold text-[11px] '>HELLO, WE’RE VOLTRA</p>
                <h1 className='text-6xl font-bold text-white my-6'>Better tech <br /> A better everyday</h1>
                <p className='text-white text-lg mb-6'>We believe the right technology should open possibilities not add complexity so We’re here to help you find yours</p>
                <Button to_page="/shop" arrow className="w-60">Explore our collection</Button>
            </div>
            <div className='flex justify-around bg-[#1B2B4B] w-150 max-lg:w-auto max-lg:gap-3 rounded-3xl p-6'>
                <div className='w-81 max-lg:w-96.5 '>
                    <img src={lap} alt="laptop" />
                </div>
                <div className='w-54 max-lg:w-64.5'>
                    <img src={airpod} alt="airpod" />
                </div>
            </div>
        </div>
        <div className='flex flex-col h-154.25 max-lg:h-220 py-20 px-30 max-sm:h-302 max-sm:py-10 max-lg:px-8 gap-8 '>
            <div className='flex max-lg:flex-col gap-16 '>
                <div className='w-112 max-lg:w-auto max-sm:w-auto '>
                    <p className='font-semibold text-[11px] text-[#2563EB] mb-4'>OUR STORY</p>
                    <h1 className='text-[#111827] font-semibold text-5xl'>Less searching More discovering</h1>
                </div>
                <div className='w-172 max-lg:w-auto max-sm:w-auto'>
                    <div className='font-semibold text-[22px]'>Technology moves fast. Choosing it should feel easy</div>
                    <div className='my-5 text-[#6B7280]'>Voltra began with a simple idea: bring thoughtfully selected electronics and clear, honest information together in one place, From your first laptop to the headphones you reach for every day, we focus on products that earn their place in your life</div>
                    <div className='text-[#6B7280]'>Our approach is personal, We care about the details, explain the differences and stay here when you need a hand, Because a great purchase is about more than the device — it’s about feeling confident in your choice</div>
                </div>
            </div>
            <div className='flex max-sm:flex-col gap-6 max-lg:gap-5'>
                <div className='w-147 max-sm:w-auto h-52 max-sm:h-68 max-lg:h-70 max-lg:w-85 max-lg:w-96.5 bg-[#EFF6FF] rounded-[20px] p-8'>
                    <p className='text-[11px] font-semibold text-[#2563EB]'>01 / OUR MISSION</p>
                    <h1 className='my-5 text-[26px] font-semibold'>Make good technology accessible</h1>
                    <p className='text-[#6B7280] '>Help people choose authentic, quality electronics through transparent prices, useful guidance and dependable support</p>
                </div>
                <div className='w-147 max-sm:w-auto max-sm:h-63 h-52 max-lg:h-70 max-lg:w-85 bg-[#EFF6FF] rounded-[20px] p-8'>
                    <p className='text-[11px] font-semibold text-[#2563EB]'>02 / OUR VISION</p>
                    <h1 className='my-5 text-[26px] font-semibold'>A more connected everyday</h1>
                    <p className='text-[#6B7280] '>A world where technology feels intuitive, empowers creativity and makes room for what matters most</p>
                </div>
            </div>
        </div>
        <div className='h-111.5 max-sm:h-267 max-lg:h-165.5 max-lg:px-8 bg-[#F5F7FA] py-16 px-30'>
            <div className='text-[40px] font-semibold'>What matters to us</div>
            <div className='my-8 text-[#6B7280]'>Four principles behind every product and every interaction</div>
            <div className='grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-6'>
                <div className='bg-white w-70.5 max-sm:w-auto h-46 rounded-2xl p-6'>
                    <img src={protect} alt="protect" className='w-6 h-6' />
                    <h3 className='my-5 font-semibold text-[20px] text-[#111827]'>Authenticity always</h3>
                    <p className='text-[#6B7280] text-[14px]'>Genuine products, Clear sourcing, No compromises</p>
                </div>
                <div className='bg-white w-70.5 h-46 max-sm:w-auto rounded-2xl p-6'>
                    <img src={rigth} alt="rigth" className='w-6 h-6' />
                    <h3 className='my-5 font-semibold text-[20px] text-[#111827]'>Quality with purpose</h3>
                    <p className='text-[#6B7280] text-[14px]'>Devices selected for the value they bring to your day</p>
                </div>
                <div className='bg-white w-70.5 h-46 max-sm:w-auto rounded-2xl p-6'>
                    <img src={search} alt="search" className='w-6 h-6' />
                    <h3 className='my-5 font-semibold text-[20px] text-[#111827]'>Clarity over complexity</h3>
                    <p className='text-[#6B7280] text-[14px]'>Useful information, fair prices and no hidden surprises</p>
                </div>
                <div className='bg-white w-70.5 h-46 max-sm:w-auto rounded-2xl p-6'>
                    <img src={headphone} alt="headphone" className='w-6 h-6' />
                    <h3 className='my-5 font-semibold text-[20px] text-[#111827]'>People before products</h3>
                    <p className='text-[#6B7280] text-[14px]'>Helpful humans, from your first question to aftercare</p>
                </div>
            </div>
        </div>
        <div className='flex flex-col max-sm:h-143 h-108 px-30 max-lg:px-8 py-16 gap-6'>
            <h1 className='font-semibold text-[#111827] text-[40px]'>Confidence comes included</h1>
            <div className='flex gap-5'>
                <img src={rigth} alt="rigth" className='w-6 h-6' />
                <div>
                    <p className='font-semibold text-[20px]'>Authentic electronics</p>
                    <p className='text-[#6B7280]'>Know exactly what you’re buying, with genuine products and clear product information</p>
                </div>
            </div>
            <div className='flex gap-5'>
                <img src={rigth} alt="rigth" className='w-6 h-6' />
                <div>
                    <p className='font-semibold text-[20px]'>Competitive prices</p>
                    <p className='text-[#6B7280]'>Thoughtful value, transparent discounts and straightforward order totals</p>
                </div>
            </div>
            <div className='flex gap-5'>
                <img src={rigth} alt="rigth" className='w-6 h-6' />
                <div>
                    <p className='font-semibold text-[20px]'>Support that stays with you</p>
                    <p className='text-[#6B7280]'>Questions before or after an order? We’re here to make the next step simple</p>
                </div>
            </div>
        </div>
        <div className='h-80.75 max-sm:h-97.5 max-sm:py-10 max-lg:px-8 bg-[#111827] px-30 py-16 '>
            <h1 className='text-white font-semibold text-[44px] mb-6'>Your next chapter starts here</h1>
            <div className="flex flex-col gap-6">
                <Button to_page="/shop" arrow className="w-55">Shop Voltra</Button>
                <Button to_page="/contact" variant="light" className="w-55">Talk to our team</Button></div>
        </div>
    </div>
  )
}