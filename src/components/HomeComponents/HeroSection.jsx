import { Truck, ShieldCheck, Headphones } from 'lucide-react';

const benefits = [
  { Icon: Truck, title: 'Free delivery', text: 'On orders over $100' },
  { Icon: ShieldCheck, title: '100% authentic', text: 'Genuine, quality electronics' },
  { Icon: Headphones, title: 'Here to help', text: 'Real people. Expert advice.' },
];

export default function HeroSection() {
  return (
    <section className="bg-[#F5F7FA]">
      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-6 sm:px-8 md:grid-cols-3 lg:px-[120px]">
        {benefits.map(({ Icon, title, text }) => (
          <div key={title} className="flex items-start gap-3">
            <Icon className="h-6 w-6 shrink-0 text-[#2563EB]" strokeWidth={1.7} />
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs text-[#6B7280]">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
