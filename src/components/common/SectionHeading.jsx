export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center mx-auto';
  return (
    <div className={`max-w-3xl ${alignClass} mb-10 md:mb-14`}>
      {eyebrow && (
        <span
          className={`inline-block text-xs font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full mb-3 ${
            light
              ? 'bg-white/15 text-white'
              : 'bg-[#0F4C81]/10 text-[#0F4C81]'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight ${
          light ? 'text-white' : 'text-[#111827]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base sm:text-lg leading-relaxed ${
            light ? 'text-slate-300' : 'text-[#4B5563]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
