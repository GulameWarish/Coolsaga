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
          className={`inline-block text-xs font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-full mb-3 ${
            light
              ? 'bg-white/15 text-[#DDF4FC]'
              : 'bg-[#DDF4FC] text-[#123B73]'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight ${
          light ? 'text-white' : 'text-[#152C48]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base sm:text-lg leading-relaxed ${
            light ? 'text-slate-200' : 'text-[#64748B]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
