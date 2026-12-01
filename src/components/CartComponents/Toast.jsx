import { Check, X } from "lucide-react";

export default function Toast({ message, tone, onDismiss }) {
  const border = tone === "success" ? "border-green-200" : "border-blue-200";
  const icon = tone === "success" ? "text-green-700" : "text-blue-600";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-[70] flex w-[420px] max-w-[calc(100vw-3rem)] items-center gap-3 rounded-xl border bg-white p-5 shadow-[0_8px_12px_rgba(18,26,41,0.1)] ${border}`}
    >
      <Check size={24} strokeWidth={1.75} className={`shrink-0 ${icon}`} />
      <p className="min-w-0 flex-1 text-sm font-medium leading-normal text-gray-900">
        {message}
      </p>
      <button
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="shrink-0 cursor-pointer text-gray-500 transition hover:text-gray-900"
      >
        <X size={24} strokeWidth={1.75} />
      </button>
    </div>
  );
}
