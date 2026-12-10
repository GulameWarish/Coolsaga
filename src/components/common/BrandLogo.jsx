import { Link } from 'react-router-dom';
import { COMPANY } from '../../config/company';

export default function BrandLogo({ className = '', imgClassName = 'h-12 w-auto', to = '/' }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087EB8] rounded-md ${className}`}
      aria-label={`${COMPANY.name} - ${COMPANY.tagline}`}
    >
      <img
        src={COMPANY.logo}
        alt={`${COMPANY.name} — ${COMPANY.tagline}`}
        width={238}
        height={145}
        className={`object-contain ${imgClassName}`}
      />
    </Link>
  );
}
