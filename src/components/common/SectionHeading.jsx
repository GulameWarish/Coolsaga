export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}) {
  const alignClass = align === 'left' ? 'text-left' : 'text-center mx-auto';
  return (
    <div className={`max-w-3xl ${alignClass} mb-10 md:mb-12`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] mb-2 ${
            light ? 'text-white/90' : 'text-[#087EB8]'
          }`}
        >
          <span className={`w-4 h-0.5 ${light ? 'bg-white' : 'bg-[#087EB8]'}`} />
          <span>{eyebrow}</span>
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight ${
          light ? 'text-white' : 'text-[#0F2942]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base sm:text-lg leading-relaxed ${
            light ? 'text-slate-200' : 'text-[#475569]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
