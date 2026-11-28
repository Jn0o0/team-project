import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react';

const contactInfo = [
  {
    Icon: Mail,
    title: 'Email us',
    value: 'hello@voltra.example',
    note: 'For products, orders and general questions',
  },
  {
    Icon: Phone,
    title: 'Call us',
    value: '+1 (415) 555-0199',
    note: 'Mon–Fri, 9am–6pm Pacific',
  },
  {
    Icon: MapPin,
    title: 'Find us',
    value: 'San Francisco, California',
    note: 'Online-first. Here for you, wherever you are.',
  },
];

export default function ContactInfo() {
  return (
    <>
    <div className='flex flex-col gap-8 rounded-3xl bg-[#111827] p-8'>
        <h2 className='text-[28px] font-semibold leading-normal text-white'>A little help goes a long <br/>way</h2>
        <p className='text-[16px] text-[#CBD5E1] leading-normal'>Tell us what’s on your mind. We’ll help you find the right next step.</p>
        {contactInfo.map(({Icon,title,value,note})=>(
            <div key={title} className='flex flex-col gap-2'>
                <Icon className='h-6 w-6 text-[#38BDF8]' strokeWidth={1.7} />
                <p className='text-[12px] leading-normal font-medium text-[#CBD5E1]'>{title}</p>
                <p className='font-semibold text-white text-[16px] leading-normal wrap-break-word'>{value}</p>
                <p className='text-[12px] text-[#CBD5E1] leading-normal'>{note}</p>
            </div>
        ))}
        <div className='flex flex-col gap-2'>
            <p className='text-[11px] font-semibold uppercase text-[#38BDF8] tracking-wider'>Stay connected</p>
            <div className='flex flex-wrap gap-4 text-[13px] font-medium text-white'>
                <span>Instagram ↗</span>
                <span>LinkedIn ↗</span>
                <span>X ↗</span>
            </div>
        </div>
        <p className="text-[11px] text-[#CBD5E1]">Illustrative contact details for this design.</p>
    </div>
    </>
  )
}
