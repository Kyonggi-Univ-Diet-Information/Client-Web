'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/shared/lib';

import * as styles from './BottomNavBar.css';
import { isNavItemActive, NAV_ITEMS } from './navItems';

export default function BottomNavBar() {
  const pathname = usePathname();

  const isHidden =
    pathname.startsWith('/search') ||
    pathname.startsWith('/auth') ||
    (pathname.split('/').length > 2 && !pathname.startsWith('/campus'));

  // 구버전 iOS 앱은 네이티브 SafeAreaView가 하단 inset을 일부 상쇄해서(paddingBottom -24) 최소 24px을 직접 확보해요
  return (
    <div className={cn(styles.nav, isHidden && styles.hidden)}>
      {NAV_ITEMS.map(item => {
        const isActive = isNavItemActive(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch
            className={styles.item}
          >
            <div className={styles.tone[isActive ? 'active' : 'inactive']}>
              {item.icon}
            </div>
            <span
              className={cn(
                styles.label,
                styles.tone[isActive ? 'active' : 'inactive'],
              )}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
