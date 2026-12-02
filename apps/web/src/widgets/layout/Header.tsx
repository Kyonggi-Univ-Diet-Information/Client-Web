'use client';

import { ChevronLeftIcon, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { useState } from 'react';

import { cn } from '@/shared/lib';
import { useAppBarStore } from '@/shared/lib/appBarStore';

import HeaderSearchOverlay from './HeaderSearchOverlay';
import { isNavItemActive, NAV_ITEMS } from './navItems';

function MobileHeader({
  isDepth,
  onBack,
  onHome,
}: {
  isDepth: boolean;
  onBack: () => void;
  onHome: () => void;
}) {
  return (
    <button
      onClick={isDepth ? onBack : onHome}
      className='flex cursor-pointer items-baseline gap-2 focus:outline-none lg:hidden'
    >
      {isDepth ? (
        <ChevronLeftIcon />
      ) : (
        <span className='font-gyeonggiTitleBold text-xl font-bold'>기밥</span>
      )}
    </button>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const isDepthPage =
    pathname.startsWith('/search') ||
    (pathname.split('/').length > 2 && !pathname.startsWith('/campus'));

  const appBarTitle = useAppBarStore(s => s.title);

  return (
    <header
      className={cn(
        'fixed top-0 z-50 w-full bg-white pt-(--safe-area-top)',
        pathname === '/' && 'bg-grey-100/70 backdrop-blur-md',
      )}
    >
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='md:px-gutter relative flex h-16 w-full items-center justify-between px-4 lg:mx-auto lg:max-w-[1180px]'>
        <MobileHeader
          isDepth={isDepthPage}
          onBack={() => router.back()}
          onHome={() => router.push('/')}
        />
        {isDepthPage && appBarTitle && (
          // eslint-disable-next-line tailwindcss/no-arbitrary-value
          <span className='text-grey-900 pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-lg font-semibold leading-[26px] tracking-[-0.36px] lg:hidden'>
            {appBarTitle}
          </span>
        )}
        <DesktopNav pathname={pathname} />
        <div className='flex items-center gap-4'>
          {!isDepthPage && (
            <button
              type='button'
              onClick={() => setIsSearchOpen(true)}
              className='cursor-pointer transition-transform hover:scale-110'
            >
              <Search size={20} className='text-grey-700' />
            </button>
          )}

          {/* <ExternalLink
            href={INQUIRY_URL}
            className='cursor-pointer transition-transform hover:scale-110'
          >
            <MessageSquareWarning
              size={20}
              className='text-grey-700'
            />
          </ExternalLink>
          <AuthButton /> */}
        </div>
      </div>
      {isSearchOpen && (
        <HeaderSearchOverlay onClose={() => setIsSearchOpen(false)} />
      )}
    </header>
  );
}

function DesktopNav({ pathname }: { pathname: string }) {
  return (
    <div className='hidden items-center gap-10 lg:flex'>
      <Link href='/' className='font-gyeonggiTitleBold text-xl font-bold'>
        기밥
      </Link>
      <nav className='flex items-center gap-6'>
        {NAV_ITEMS.map(item => (
          <Link
            key={item.href}
            href={item.href}
            prefetch
            className={cn(
              'text-body font-semibold transition-colors hover:text-grey-900',
              isNavItemActive(pathname, item.href)
                ? 'text-grey-900'
                : 'text-grey-400',
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
