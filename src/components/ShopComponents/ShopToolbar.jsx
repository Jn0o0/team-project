import { Search } from "lucide-react";
import { sortOptions } from "../../utils/shopHelpers";

export default function ShopToolbar({
  productCount,
  sort,
  setSort,
  search,
  setSearch,
}) {
  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">{productCount} products</p>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="h-12 rounded-lg border border-gray-200 bg-white px-4 text-sm text-slate-900 outline-none"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              Sort: {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 flex h-12 items-center gap-3 rounded-lg bg-slate-50 px-4">
        <Search size={18} className="shrink-0 text-gray-500" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products or brands"
          className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
        />
      </div>
    </>
  );
}
