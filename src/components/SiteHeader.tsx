'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface SiteHeaderProps {
  rightAction?: React.ReactNode;
}

const NAV_LINKS = [
  { href: '/menu', label: 'Menu' },
  { href: '/', label: 'Chat with Sofia' },
  { href: '/admin', label: 'Admin' },
] as const;

export function SiteHeader({ rightAction }: SiteHeaderProps) {
  const pathname = usePathname();

  return (
    <>
      <header className="relative flex-shrink-0 bg-[#1C1C1C] px-6 pt-5 pb-4 overflow-hidden">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4622D] font-medium mb-1.5">
            Est. 2018 &nbsp;&middot;&nbsp; Manhattan, New York
          </p>
          <Link href="/" className="inline-block">
            <span className="font-display text-[28px] font-semibold text-white tracking-wider leading-none hover:opacity-90 transition-opacity">
              Bella Cucina
            </span>
          </Link>
          <div className="flex items-center justify-center gap-3 mt-2.5 mb-3.5">
            <div className="h-px flex-1 max-w-14 bg-white/20" />
            <span className="text-[9px] tracking-[0.25em] uppercase text-white/40">
              AI Concierge
            </span>
            <div className="h-px flex-1 max-w-14 bg-white/20" />
          </div>

          <nav className="flex items-center justify-center gap-6" aria-label="Main navigation">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'text-[10px] tracking-[0.18em] uppercase transition-colors duration-150 pb-0.5 border-b',
                    isActive
                      ? 'text-[#C4622D] border-[#C4622D]'
                      : 'text-white/45 hover:text-white/80 border-transparent',
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        {rightAction && (
          <div className="absolute right-4 top-5">{rightAction}</div>
        )}
      </header>

      <div className="h-px bg-gradient-to-r from-transparent via-[#C4622D]/20 to-transparent flex-shrink-0" />
    </>
  );
}
