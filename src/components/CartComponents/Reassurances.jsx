import { Headphones, ShieldCheck, Truck } from "lucide-react";

const reassurances = [
  { icon: ShieldCheck, label: "Authentic products" },
  { icon: Truck, label: "Free shipping over $100" },
  { icon: Headphones, label: "Friendly expert support" },
];

export default function Reassurances() {
  return (
    <ul className="mt-8 grid gap-4 rounded-2xl bg-[#EFF6FF] p-6 md:grid-cols-3 md:gap-6">
      {reassurances.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className="flex items-center gap-3 text-[13px] font-medium leading-normal text-gray-900"
        >
          <Icon size={24} strokeWidth={1.5} className="shrink-0 text-[#2563EB]" />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
