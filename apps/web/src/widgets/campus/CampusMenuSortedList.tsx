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

import type { FoodCourt } from '@/shared/api';
import { FOOD_COURT_ID } from '@/shared/api';
import { useScrollRestoration } from '@/shared/lib';

import CampusMenuImage from './CampusMenuImage';
import { CAMPUS_SORT_LABEL } from './CampusSortSheet';

interface CampusMenuSortedListProps {
  menus: CampusMenuWithCategory[];
  foodCourt: FoodCourt;
}

export default function CampusMenuSortedList({
  menus,
  foodCourt,
}: CampusMenuSortedListProps) {
  const rawPathname = usePathname();
  // sort 시트가 열리면 URL이 /campus/sort로 바뀌어 pathname이 변경된다.
  // 마운트 시점의 pathname을 고정해 scroll key가 흔들리지 않도록 한다.
  const pathname = useRef(rawPathname).current;
  const searchParams = useSearchParams();
  const sort = searchParams.get('sort') as CampusMenuSort | null;

  const sorted = sort ? sortCampusMenus(menus, sort) : menus;
  const foodCourtId = FOOD_COURT_ID[foodCourt];
  const sortHref = `/campus/sort?from=${encodeURIComponent(pathname)}${sort ? `&sort=${sort}` : ''}`;
  const { saveScroll, clearScroll } = useScrollRestoration(pathname);

  return (
    <>
      <div className='md:px-gutter flex items-center justify-between px-4'>
        <p className='text-body-sm text-grey-500'>
          총 <span className='font-semibold text-grey-900'>{menus.length}개</span>
        </p>
        <Link
          href={sortHref}
          onClick={clearScroll}
          className='flex items-center gap-1 py-1 text-body-sm font-medium text-grey-700'
        >
          {sort ? CAMPUS_SORT_LABEL[sort] : '정렬'}
          <ChevronDown size={14} className='text-grey-500' />
        </Link>
      </div>

      <div className='flex flex-col md:grid md:grid-cols-2 md:gap-4'>
        {sorted.map(menu => (
          <Link
            key={menu.id}
            href={`/review/${foodCourtId}/${menu.id}`}
            onClick={saveScroll}
            className='md:px-gutter flex gap-3 border-t border-grey-100 px-4 py-3.5'
          >
            <CampusMenuImage
              foodCourt={foodCourt}
              menuId={menu.id}
              // eslint-disable-next-line tailwindcss/no-arbitrary-value
              className='size-[116px] rounded-lg'
              sizes='116px'
            />
            <div className='flex flex-col gap-1.5 px-1'>
              <div className='flex flex-col gap-1'>
                <span className='text-base font-medium text-grey-900'>
                  {menu.name}
                </span>
                <span className='text-lg font-semibold text-grey-900'>
                  {menu.price.toLocaleString()}원
                </span>
              </div>
              <div className='flex items-center gap-2.5'>
                {menu.averageRating != null && (
                  <div className='flex items-center gap-0.5'>
                    <Star
                      size={20}
                      className='fill-primary-500 text-primary-500'
                    />
                    <span className='text-sm font-semibold text-grey-600'>
                      {menu.averageRating.toFixed(1)}
                    </span>
                  </div>
                )}
                {(menu.reviewCount ?? 0) > 0 ? (
                  <span className='text-sm text-grey-600'>
                    후기{' '}
                    <b className='font-semibold'>{menu.reviewCount}</b>
                  </span>
                ) : (
                  <span className='text-sm text-grey-600'>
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
