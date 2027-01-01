import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const VARIANT_STYLES = {
  primary:
    'bg-keva-mint text-white hover:bg-keva-mint-hover shadow-lg shadow-keva-mint/25 focus-visible:ring-keva-mint',
  secondary:
    'bg-keva-blue text-white hover:bg-sky-600 shadow-lg shadow-keva-blue/25 focus-visible:ring-keva-blue',
  'outline-light':
    'border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:border-white/50 focus-visible:ring-white',
  'outline-dark':
    'border border-keva-deep/20 bg-white text-keva-deep hover:border-keva-mint hover:text-keva-mint focus-visible:ring-keva-mint',
  white:
    'bg-white text-keva-deep hover:bg-keva-surface shadow-md focus-visible:ring-white',
};

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-sm sm:text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  showArrow = false,
  className = '',
  href,
  target,
  rel,
  type = 'button',
  onClick,
  ariaLabel,
}) {
  const prefersReduced = useReducedMotion();

  const classes = [
    'group inline-flex items-center justify-center gap-2 rounded-full font-heading font-semibold',
    'transition-[background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    VARIANT_STYLES[variant] || VARIANT_STYLES.primary,
    SIZE_STYLES[size] || SIZE_STYLES.md,
    className,
  ].join(' ');

  const motionProps = prefersReduced
    ? {}
    : {
        whileHover: { scale: 1.03 },
        whileTap: { scale: 0.97 },
        transition: { type: 'spring', stiffness: 420, damping: 28 },
      };

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
