export function BrandMark({ variant = 'dark', className = 'h-8 w-8' }) {
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#000000';
  const fillBg = variant === 'light' ? '#000000' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="3.5"
        fill={fillBg}
        stroke={strokeColor}
        strokeWidth="1.75"
      />
      {/* Architectural isometric plane representing precision design & light */}
      <path d="M10 25V11H19.5C22.5376 11 25 13.0147 25 15.5C25 17.9853 22.5376 20 19.5 20H10" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="square" />
      <path d="M18.5 20L25 25" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="square" />
      <rect x="24" y="8" width="4" height="4" fill="#66FCF1" />
    </svg>
  );
}
