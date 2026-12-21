import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  wrapperClassName?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  wrapperClassName = 'inline-block',
  type = 'button',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || disabled || window.innerWidth < 1024) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setPosition({
      x: (event.clientX - centerX) * 0.16,
      y: (event.clientY - centerY) * 0.22,
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variantClasses =
    variant === 'primary'
      ? 'bg-white text-[#080808] hover:bg-[#E4E4E7] border border-white'
      : variant === 'secondary'
        ? 'bg-transparent text-white border border-[#3A3A3A] hover:border-white hover:bg-white/[0.04]'
        : 'bg-transparent text-[#A1A1AA] hover:text-white border border-transparent';

  const baseClasses = `group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-[0.02em] transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses} ${className}`;

  return (
    <motion.div
      ref={ref}
      className={wrapperClassName}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.4 }}
    >
      {href ? (
        <a href={href} onClick={onClick} aria-label={ariaLabel} className={baseClasses}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={baseClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
