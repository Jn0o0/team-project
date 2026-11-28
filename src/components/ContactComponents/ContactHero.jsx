import React from 'react'

export default function ContactHero() {
  return (
    <>
    <section className='bg-[#F5F7FA]'>
        <div className='mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[120px] flex flex-col gap-5 py-12 lg:py-14'>
            <p className='text-[11px] font-semibold uppercase tracking-wide text-[#2563EB]'>
                Let’s talk tech
            </p>
            <h2 className='text-5xl font-bold leading-[1.15] text-[#111827] lg:text-[56px]'>Good questions <br/> Real people</h2>
            <p className='text-[#6B7280] text-[16px]'>From choosing a device to tracking an order, we’re here to help.</p>
        </div>
    </section>
    </>
  )
}
