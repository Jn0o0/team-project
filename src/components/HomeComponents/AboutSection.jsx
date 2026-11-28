import React from 'react'
import Button from '../Button'

export default function AboutSection() {
  return (
    <>
    <section className='bg-[#111827]'>
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-6 px-4 py-12 sm:px-8 lg:px-[120px] lg:py-16">
            <h2 className="text-4xl font-semibold leading-[1.12] text-white lg:text-[44px]">Great technology<br />No guesswork</h2>
            <p className="max-w-[720px] text-base text-[#CBD5E1]">We make choosing your next device feel simple, Discover honest information, authentic products and support that stays with you.</p>
            <Button to_page="/about" variant="light" arrow className="w-[180px]">Meet Voltra</Button>
        </div>
    </section>
    </>
  )
}
