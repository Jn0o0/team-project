import Button from "../Button";

export default function OrderNotFound() {
  return (
    <main className="min-h-[560px] bg-white pb-20">
      <div className="mx-auto max-w-[1000px] px-6 pt-16 text-center">
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-tight text-gray-900 md:text-5xl">
          We couldn't find that order.
        </h1>
        <p className="mt-5 text-base leading-normal text-gray-500">
          It may have been placed on another device, or your order history
          was cleared.
        </p>
        <Button to_page="/shop" className="mt-8">
          Continue shopping
        </Button>
      </div>
    </main>
  );
}
