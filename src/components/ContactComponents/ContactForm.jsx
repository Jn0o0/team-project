import { useState } from 'react';
import { CheckCircle2 ,ArrowRight} from 'lucide-react';

export default function ContactForm() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [status, setStatus] = useState('');
    const handleChange = (e)=>{
        const {name,value} = e.target;
        setForm({
            ...form,
            [name]:value,
        })
    }
    const handleSubmit = (e)=>{
        e.preventDefault();
        setStatus('success');
        setForm({
            name: '',
            email: '',
            subject: '',
            message: '',
        })
    }
  return (
    <>
    <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
        <h2 className='text-[28px] leading-normal font-semibold text-[#111827]'>How can we help?</h2>
        <p className='mt-3 text-[14px] text-[#6B7280] leading-normal'>We usually reply within 1–2 business days.</p>
        <div className='flex flex-col gap-2'>
            <label className='text-[14px] leading-normal font-medium text-[#111827]'>Full name *</label>
            <input type='text' name='name' value={form.name} onChange={handleChange} placeholder="Enter your full name" required className='h-[50px] w-full rounded-[10px] border border-[#E5E7EB] bg-white p-[14px] text-[14px] leading-normal outline-none focus:border-[#2563EB]'/>
        </div>
        <div className='flex flex-col gap-2'>
            <label className='text-[14px] leading-normal font-medium text-[#111827]'>Email address *</label>
            <input type='email' name='email' value={form.email} onChange={handleChange} placeholder="Enter your email" required className='h-[50px] w-full rounded-[10px] border border-[#E5E7EB] bg-white p-[14px] text-[14px] leading-normal outline-none focus:border-[#2563EB]'/>
        </div>
        <div className='flex flex-col gap-2'>
            <label className='text-[14px] leading-normal font-medium text-[#111827]'>Subject *</label>
            <input type='text' name='subject' value={form.subject} onChange={handleChange} placeholder="Enter subject" required className='h-[50px] w-full rounded-[10px] border border-[#E5E7EB] bg-white p-[14px] text-[14px] leading-normal outline-none focus:border-[#2563EB]'/>
        </div>
        <div className='flex flex-col gap-2'>
            <label className='text-[14px] leading-normal font-medium text-[#111827]'>Message *</label>
            <textarea name='message' value={form.message} onChange={handleChange} placeholder="Tell us a little more about how we can help…" required className="min-h-[148px] w-full resize-y rounded-[10px] border border-[#E5E7EB] bg-white p-4 text-[14px] leading-normal outline-none focus:border-[#2563EB]"/>
        </div>
        <p className="text-[12px] font-normal leading-[150%] text-[#6B7280]">* Required fields. Please don’t include payment information.</p>
        {status==='success' &&(
            <p className='flex items-start gap-2 rounded-lg bg-green-50 p-3 text-[13px] text-green-800'>
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                Form submitted successfully 
            </p>
        )}
        <button type="submit" className="flex h-12 min-h-12 w-full items-center justify-center gap-[10px] rounded-[10px] bg-[#2563EB] p-3 text-sm font-semibold leading-[145%] text-white transition-colors hover:bg-blue-700 sm:w-[220px]">Send message<ArrowRight className="h-4 w-4" /></button>
        <p className='text-[12px] font-normal leading-[150%] text-[#6B7280]'>By sending this form, you agree to our privacy policy.</p>

    </form>
    </>
  )
}
