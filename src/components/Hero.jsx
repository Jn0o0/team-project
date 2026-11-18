import Button from './Button.jsx';
import hero_ph from '../assets/images/herohome.svg'

export default function HeroSection() {
  return (
    <section className="bg-[#111827]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-12 sm:px-8 lg:grid-cols-2 lg:px-[120px] lg:py-16">
        <div className="flex flex-col items-start gap-6">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#38BDF8]">The Voltra Edit / Tech for what’s next</p>
          <h1 className="text-5xl font-bold leading-[1.12] text-white lg:text-[64px]">
            Upgrade Your Tech<br />Elevate Your Life
          </h1>
          <p className="max-w-[560px] text-lg text-[#CBD5E1]">
            Discover exceptional electronics, thoughtfully chosen for the way you work, create and live.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button to_page="/shop" arrow className="w-[180px]">Shop now</Button>
          </div>
          <p className="text-xs text-[#CBD5E1]">Genuine products, Clear prices, Expert support.</p>
        </div>
        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-[24px] bg-[#1B2B4B]">
          <img src={hero_ph} alt="iPhone and MacBook Pro" className="h-full w-full object-contain" />
        </div>
      </div>
    </section>
  );
}