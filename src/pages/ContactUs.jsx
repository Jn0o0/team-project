import React from 'react'
import ContactHero from '../components/ContactComponents/ContactHero'
import ContactInfo from '../components/ContactComponents/ContactInfo'
import ContactForm from '../components/ContactComponents/ContactForm'
import QAsection from '../components/ContactComponents/QAsection'
export default function ContactUs() {
  return (
    <>
    <ContactHero/>
    <section className='mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[120px] grid items-start gap-10 py-12 lg:grid-cols-[448px_minmax(0,1fr)] lg:gap-16 lg:py-16'>
      <ContactInfo/>
      <ContactForm/>
    </section>
    <QAsection/>
    </>
  )
}
