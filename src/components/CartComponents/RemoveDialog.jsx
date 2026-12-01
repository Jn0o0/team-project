import { useEffect } from "react";

export default function RemoveDialog({ onKeep, onConfirm }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onKeep();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onKeep]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 px-4"
      onClick={onKeep}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="remove-dialog-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[520px] rounded-[20px] border border-gray-200 bg-white p-8"
      >
        <h2
          id="remove-dialog-title"
          className="text-2xl font-semibold leading-normal text-gray-900"
        >
          Remove this item?
        </h2>
        <p className="mt-6 text-sm leading-normal text-gray-500">
          You can always find it again in our collection.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            autoFocus
            onClick={onKeep}
            className="flex h-12 flex-1 cursor-pointer items-center justify-center rounded-[10px] bg-[#EFF6FF] px-3 text-sm font-semibold text-[#2563EB] transition-colors hover:bg-blue-100"
          >
            Keep item
          </button>
          <button
            onClick={onConfirm}
            className="flex h-12 flex-1 cursor-pointer items-center justify-center rounded-[10px] bg-[#2563EB] px-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Remove item
          </button>
        </div>
      </div>
    </div>
  );
}
