export default function ProductSpecs({ product }) {
  const rows = [
    ['Brand', product.brand || 'Generic'],
    ['Category', product.category],
    ['SKU', product.sku || 'N/A'],
    ['Availability', product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'],
    ['Warranty', product.warranty || 'N/A'],
    ['Returns', product.returns || 'N/A'],
  ];
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <h2 className="text-[28px] font-semibold leading-normal">Made for your everyday.</h2>
        <p className="text-base text-[#6B7280]">{product.description}</p>
      </div>
      <dl className="flex flex-col gap-4 rounded-2xl bg-[#F5F7FA] p-6">
        <h2 className="text-xl font-semibold">Product specifications</h2>
        {rows.map(([key, value]) => (
          <div key={key} className="flex justify-between gap-3 text-[13px]">
            <dt className="text-[#6B7280]">{key}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}