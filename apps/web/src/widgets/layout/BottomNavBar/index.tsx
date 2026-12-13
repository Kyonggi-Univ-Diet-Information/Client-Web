'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { FOOD_COURT_ID } from '@/shared/api';
import {
  FOOD_COURT_RESTAURANTS,
  RESTAURANT_ID_BY_NAME,
} from '@/shared/constants';
import { cn } from '@/shared/lib';

import * as styles from './index.css';
import Home from '../../../../public/icons/icon-home.svg';
import Restaurant2 from '../../../../public/icons/icon-restaurant2.svg';
import Review from '../../../../public/icons/icon-review.svg';
import User from '../../../../public/icons/icon-user.svg';

const defaultCampusHref = `/campus/${FOOD_COURT_ID.KYONGSUL}/${RESTAURANT_ID_BY_NAME[FOOD_COURT_RESTAURANTS.KYONGSUL[0]]}`;

export const NAV_ITEMS = [
  { href: '/', label: '홈', icon: <Home className={styles.navIcon} /> },
  {
    href: defaultCampusHref,
    label: '교내식당',
    icon: <Restaurant2 className={styles.navIcon} />,
  },
  {
    href: '/review',
    label: '리뷰',
    icon: <Review className={styles.navIcon} />,
  },
  { href: '/user', label: '마이', icon: <User className={styles.navIcon} /> },
];

export function isNavItemActive(pathname: string, href: string) {
  return href === '/'
    ? pathname === '/'
    : pathname.startsWith(`/${href.split('/')[1]}`);
}

export default function BottomNavBar() {
  const pathname = usePathname();

  const isHidden =
    pathname.startsWith('/search') ||
    pathname.startsWith('/auth') ||
    (pathname.split('/').length > 2 && !pathname.startsWith('/campus'));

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
