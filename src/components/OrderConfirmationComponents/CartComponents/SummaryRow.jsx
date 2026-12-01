export default function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between text-sm leading-normal">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  );
}
