import { Check } from "lucide-react";

export default function SuccessHeader({ firstName, email, orderId }) {
  return (
    <section className="flex flex-col items-center gap-5 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#DCFCE7] text-green-700">
        <Check size={24} strokeWidth={1.75} />
      </div>
      <h1 className="text-[32px] font-bold leading-[1.15] tracking-tight text-gray-900 md:text-5xl">
        You’re all set, {firstName}.
      </h1>
      <p className="text-base leading-normal text-gray-500">
        Your next upgrade is on its way.
        {email && <> We’ve sent your confirmation to {email}.</>}
      </p>
      <p className="text-[13px] font-semibold uppercase leading-normal text-[#2563EB]">
        Order #{orderId}
      </p>
    </section>
  );
}
