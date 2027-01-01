import kevaLogoDark from '../../assets/keva-logo-dark.png';
import kevaLogoLight from '../../assets/keva-logo-light.png';

export default function KevaLogo({ variant = 'light', className = '' }) {
  const src = variant === 'light' ? kevaLogoLight : kevaLogoDark;

  return (
    <img
      src={src}
      alt="KEVA Dental Care"
      width={336}
      height={113}
      className={`h-9 w-auto select-none object-contain sm:h-10 ${className}`}
    />
  );
}
