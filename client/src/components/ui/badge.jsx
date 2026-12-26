import React from 'react';
import { cn } from '../../lib/utils';

const BADGE_VARIANTS = {
  default: 'bg-zinc-950 text-white border-transparent',
  secondary: 'bg-zinc-100 text-zinc-800 border-zinc-200/70',
  outline: 'bg-white/90 text-zinc-800 border-zinc-200 backdrop-blur-sm',
  brand: 'bg-[#1927F4]/10 text-[#1927F4] border-[#1927F4]/20',
  discount: 'bg-[#FF9100] text-white border-transparent shadow-sm',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
};

export function Badge({ className, variant = 'default', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-tight transition-colors',
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.default,
        className
      )}
      {...props}
    />
  );
}
