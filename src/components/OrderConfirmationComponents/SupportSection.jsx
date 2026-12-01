import Button from "../Button";

export default function SupportSection() {
  return (
    <>
      <Button to_page="/shop" arrow className="w-full">
        Continue shopping
      </Button>

      <section className="flex flex-col items-center gap-3">
        <p className="text-sm font-medium leading-normal text-gray-900">
          Questions about your order?
        </p>
        <Button to_page="/contact" variant="light" className="w-full md:w-[200px]">
          Contact support
        </Button>
      </section>
    </>
  );
}
