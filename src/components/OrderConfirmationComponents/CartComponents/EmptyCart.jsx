import { ShoppingCart } from "lucide-react";
import Button from "../Button";

export default function EmptyCart() {
  return (
    <main className="min-h-[560px] bg-white pb-20">
      <div className="mx-auto max-w-7xl px-6 pt-12 lg:pt-16">
        <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl">
          Your shopping cart
        </h1>

        <div className="mt-8 rounded-3xl border border-gray-200 bg-white p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F7FA] text-[#2563EB]">
            <ShoppingCart size={24} strokeWidth={1.75} />
          </div>
          <h2 className="mt-6 text-2xl font-semibold leading-normal text-gray-900">
            Your cart is waiting.
          </h2>
          <p className="mt-6 text-sm leading-normal text-gray-500">
            Find something you'll love and make your next upgrade a good one.
          </p>
          <Button to_page="/shop" className="mt-6 w-full">
            Explore products
          </Button>
        </div>
      </div>
    </main>
  );
}
