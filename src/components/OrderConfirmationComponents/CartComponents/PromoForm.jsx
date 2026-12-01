export default function PromoForm({ promo, message, onChange, onSubmit }) {
  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-3 sm:flex-row sm:items-start"
    >
      <label className="flex flex-1 flex-col gap-2 text-sm font-medium leading-normal text-gray-900">
        Have a promo code?
        <input
          type="text"
          value={promo}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter code"
          className="w-full rounded-[10px] border border-gray-200 bg-white p-3.5 text-sm font-normal text-gray-900 outline-none transition placeholder:text-gray-500 focus:border-blue-600"
        />
        {message && (
          <span role="status" className="text-xs font-normal text-gray-500">
            {message}
          </span>
        )}
      </label>
      <button
        type="submit"
        className="h-12 w-full cursor-pointer rounded-[10px] bg-[#EFF6FF] px-5 text-sm font-semibold text-[#2563EB] transition-colors hover:bg-blue-100 sm:w-[120px] sm:shrink-0"
      >
        Apply
      </button>
    </form>
  );
}
