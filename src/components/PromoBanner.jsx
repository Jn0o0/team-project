import React from 'react'
import airpods_ph from '../assets/images/AirPods.svg'
import Button from './Button.jsx';

export default function PromoBanner() {
  return (
    <>
    <section className='mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-[120px] lg:py-16'>
        <div className='flex flex-col items-start gap-6 rounded-3xl bg-[#EFF6FF] p-6 sm:p-10 md:flex-row md:items-center md:justify-between'>
            <div className="flex max-w-[625px] flex-col items-start gap-5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#2563EB]">Turn up the everyday</p>
                <h2 className="text-4xl font-bold leading-[1.12] lg:text-[44px]">Less noise<br />More possibility</h2>
                <p className="text-base text-[#6B7280]">Find your focus with immersive audio and considered design</p>
                <Button to_page="/shop" arrow className="w-[200px]">Explore audio</Button>
            </div>
            <img src={airpods_ph} alt="AirPods Max headphones" className="w-full max-w-[471px] object-contain" />
        </div>
    </section>
    </>
  )
}
