export default function DetailBlock({ title, lines }) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-sm font-semibold leading-normal text-gray-900">
        {title}
      </h3>
      <div className="text-sm leading-normal text-gray-500">
        {lines.filter(Boolean).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}
