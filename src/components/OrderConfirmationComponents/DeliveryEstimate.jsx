import { getDeliveryWindow } from "./orderUtils";

export default function DeliveryEstimate({ placedOn }) {
  const steps = [
    {
      label: "Confirmed",
      note: placedOn.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      done: true,
    },
    { label: "Preparing", note: "Next step" },
    { label: "On its way", note: "Tracking to follow" },
  ];

  return (
    <section className="flex flex-col gap-4 rounded-2xl bg-[#EFF6FF] p-6 leading-normal">
      <p className="text-sm font-medium text-[#2563EB]">Estimated delivery</p>
      <p className="text-[22px] font-semibold text-gray-900 md:text-[28px]">
        {getDeliveryWindow(placedOn)}
      </p>
      <p className="text-[13px] text-gray-500">
        Illustrative delivery estimate. A shipping update follows when your
        order leaves us.
      </p>
      <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
        {steps.map((step) => (
          <li key={step.label} className="flex flex-col gap-1">
            <p
              className={`text-[13px] font-semibold ${
                step.done ? "text-[#2563EB]" : "text-gray-500"
              }`}
            >
              {step.done ? "●" : "○"} {step.label}
            </p>
            <p className="text-xs text-gray-500">{step.note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
