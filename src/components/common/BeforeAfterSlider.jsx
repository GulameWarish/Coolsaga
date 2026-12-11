import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before Cleaning',
  afterLabel = 'After Cleaning',
  aspectClass = 'h-72 sm:h-96',
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden select-none border border-slate-200 shadow-lg bg-slate-900`}>
      {/* After Image (Base) */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-slate-900/80 text-white text-xs font-semibold backdrop-blur-xs pointer-events-none">
        {beforeLabel}
      </span>
      <span className="absolute top-3 right-3 z-10 px-3 py-1 rounded-full bg-[#087EB8]/90 text-white text-xs font-semibold backdrop-blur-xs pointer-events-none">
        {afterLabel}
      </span>

      {/* Divider Line & Handle */}
      <div
        className="absolute top-0 bottom-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)] pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#123B73] shadow-xl border-2 border-[#28A9D6] flex items-center justify-center">
          <MoveHorizontal className="w-5 h-5" />
        </div>
      </div>

      {/* Range Input Overlay */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Drag to compare before and after"
        className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}
