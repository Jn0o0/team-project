import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

const QAs = [
  {
    question: 'Are all products authentic?',
    answer: 'We aim to provide authentic products with clear product information.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Delivery time depends on your location and the selected product.',
  },
  {
    question: 'Which payment methods can I use?',
    answer: 'Available payment methods will be displayed during checkout.',
  },
  {
    question: 'How do returns and refunds work?',
    answer: 'Please contact our support team for assistance with returns and refunds.',
  },
  {
    question: 'What about warranty and support?',
    answer: 'Warranty details depend on the product. Contact us if you need help.',
  },
];

export default function QAsection() {
  const [open, setOpen] = useState();
  return (
    <>
    <section className='bg-[#F5F7FA]'>
      <div className='mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[120px] flex flex-col gap-6 py-14 lg:py-16'>
        <h2 className='text-4xl font-semibold leading-[1.15] text-[#111827] lg:text-[40px]'>
          A few things you might be wondering
        </h2>
        <p className='leading-[150%] text-[16px] text-[#6B7280]'>
          The essentials, without the small print.
        </p>
        {QAs.map((QA,index)=>(
          <div key={QA.question} className='rounded-xl border border-[#E5E7EB] bg-white p-5'>
            <button type='button' 
            onClick={()=>{setOpen(open === index ? -1 : index)}} 
            aria-expanded={open===index} 
            className="flex w-full items-center justify-between gap-4 text-left text-[16px] leading-[145%] font-semibold text-[#111827]">
              {QA.question}
              {open===index ?
               (
                <Minus className="h-6 w-6 shrink-0" strokeWidth={1.7} />
               )
               :
               (
                <Plus className="h-6 w-6 shrink-0" strokeWidth={1.7} />
               )}
            </button>
            {open===index &&(
              <p className="mt-4 text-[14px] leading-[145%] text-[#6B7280]">
                {QA.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
    </>
  )
}
