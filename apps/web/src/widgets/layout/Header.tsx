'use client';

import { ChevronLeftIcon, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React, { useState } from 'react';

import { cn } from '@/shared/lib';
import { useAppBarStore } from '@/shared/lib/appBarStore';

import * as styles from './Header.css';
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
    <button onClick={isDepth ? onBack : onHome} className={styles.mobileHeader}>
      {isDepth ? (
        <ChevronLeftIcon />
      ) : (
        <span className={styles.logo}>기밥</span>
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
      className={cn(styles.header, pathname === '/' && styles.headerHome)}
    >
      <div className={styles.inner}>
        <MobileHeader
          isDepth={isDepthPage}
          onBack={() => router.back()}
          onHome={() => router.push('/')}
        />
        {isDepthPage && appBarTitle && (
          <span className={styles.appBarTitle}>{appBarTitle}</span>
        )}
        <DesktopNav pathname={pathname} />
        <div className={styles.actions}>
          {!isDepthPage && (
            <button
              type='button'
              onClick={() => setIsSearchOpen(true)}
              className={styles.searchButton}
            >
              <Search size={20} className={styles.searchIcon} />
            </button>
          )}

          {/* <ExternalLink
            href={INQUIRY_URL}
            className={styles.searchButton}
          >
            <MessageSquareWarning
              size={20}
              className={styles.searchIcon}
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
    <div className={styles.desktopNav}>
      <Link href='/' className={styles.logo}>
        기밥
      </Link>
      <nav className={styles.navList}>
        {NAV_ITEMS.map(item => (
          <Link
            key={item.href}
            href={item.href}
            prefetch
            className={
              styles.navLink[
                isNavItemActive(pathname, item.href) ? 'active' : 'inactive'
              ]
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
