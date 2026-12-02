import { useState } from 'react';
export default function ProductGallery({ images = [], alt }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex aspect-568/484 items-center justify-center rounded-3xl bg-[#F5F7FA] p-6 sm:p-8">
        <img src={images[active] || images[0]} alt={alt} className="h-full w-full object-contain mix-blend-multiply"/>
      </div>
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              aria-label={`Show view ${i + 1}`}
              aria-pressed={i === active}
              className={`flex h-25 w-26 items-center justify-center rounded-[10px] border p-3 ${
                i === active
                  ? 'border-[#2563EB] bg-[#EFF6FF]'
                  : 'border-[#F5F7FA] bg-[#F5F7FA] hover:border-[#2563EB]'
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-contain mix-blend-multiply"/>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}