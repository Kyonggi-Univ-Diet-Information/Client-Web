'use client';

import { ChevronDown, Star } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useRef } from 'react';

import type {
  CampusMenuSort,
  CampusMenuWithCategory,
} from '@/entities/campus/api/api.type';
import { sortCampusMenus } from '@/entities/campus/model/campus';
import CampusMenuImage from '@/entities/campus/ui/CampusMenuImage';

import type { FoodCourt } from '@/shared/api';
import { FOOD_COURT_ID } from '@/shared/api';
import { useScrollRestoration } from '@/shared/lib';
import { menuGrid } from '@/shared/styles';

import * as cardStyles from '../CampusMenuCard/index.css';
import * as headerStyles from '../CampusMenuListHeader/index.css';
import { CAMPUS_SORT_LABEL } from '../CampusSortSheet';

interface CampusMenuSortedListProps {
  menus: CampusMenuWithCategory[];
  foodCourt: FoodCourt;
}

export default function CampusMenuSortedList({
  menus,
  foodCourt,
}: CampusMenuSortedListProps) {
  const rawPathname = usePathname();
  const pathname = useRef(rawPathname).current;
  const searchParams = useSearchParams();
  const sort = searchParams.get('sort') as CampusMenuSort | null;

  const sorted = sort ? sortCampusMenus(menus, sort) : menus;
  const foodCourtId = FOOD_COURT_ID[foodCourt];
  const sortHref = `/campus/sort?from=${encodeURIComponent(pathname)}${sort ? `&sort=${sort}` : ''}`;
  const { saveScroll, clearScroll } = useScrollRestoration(pathname);

  return (
    <>
      <div className={headerStyles.header}>
        <p className={headerStyles.total}>
          총 <span className={headerStyles.totalCount}>{menus.length}개</span>
        </p>
        <Link
          href={sortHref}
          onClick={clearScroll}
          className={headerStyles.sortLink}
        >
          {sort ? CAMPUS_SORT_LABEL[sort] : '정렬'}
          <ChevronDown size={14} className={headerStyles.sortIcon} />
        </Link>
      </div>

      <div className={menuGrid}>
        {sorted.map(menu => (
          <Link
            key={menu.id}
            href={`/review/${foodCourtId}/${menu.id}`}
            onClick={saveScroll}
            className={cardStyles.card}
          >
            <CampusMenuImage
              foodCourt={foodCourt}
              menuId={menu.id}
              className={cardStyles.image}
              sizes='116px'
            />
            <div className={cardStyles.info}>
              <div className={cardStyles.titleGroup}>
                <span className={cardStyles.name}>{menu.name}</span>
                <span className={cardStyles.price}>
                  {menu.price.toLocaleString()}원
                </span>
              </div>
              <div className={cardStyles.meta}>
                {menu.averageRating != null && (
                  <div className={cardStyles.rating}>
                    <Star size={20} className={cardStyles.star} />
                    <span className={cardStyles.ratingText}>
                      {menu.averageRating.toFixed(1)}
                    </span>
                  </div>
                )}
                {(menu.reviewCount ?? 0) > 0 ? (
                  <span className={cardStyles.reviewText}>
                    후기{' '}
                    <b className={cardStyles.reviewCount}>{menu.reviewCount}</b>
                  </span>
                ) : (
                  <span className={cardStyles.reviewText}>
                    아직 후기가 없어요
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
