'use client';

import { snackbar } from '@kiryong/design-system';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState, useTransition } from 'react';

import CampusMenuImage from '@/widgets/campus/CampusMenuImage';

import { toggleMenuFavorite } from '@/features/campus/api/toggleMenuFavorite';
import type { FavMenuFood } from '@/features/user/api/fetchUserFavMenu';

import {
  FOOD_COURT,
  FOOD_COURT_ID,
  FOOD_COURT_NAME,
  type CampusFoodCourt,
  type FoodCourt,
} from '@/shared/api';
import { CAMPUS_RESTAURANT } from '@/shared/constants/campus/restaurant';
import { cn } from '@/shared/lib';

import HeartFilledIcon from '../../../../public/icons/icon-heart-filled.svg';

const FILTER_CHIPS: { label: string; value: CampusFoodCourt | 'ALL' }[] = [
  { label: '전체', value: 'ALL' },
  { label: FOOD_COURT_NAME[FOOD_COURT.KYONGSUL], value: FOOD_COURT.KYONGSUL },
  { label: FOOD_COURT_NAME[FOOD_COURT.E_SQUARE], value: FOOD_COURT.E_SQUARE },
  { label: FOOD_COURT_NAME[FOOD_COURT.SALLY_BOX], value: FOOD_COURT.SALLY_BOX },
];

function FavMenuCardItem({
  item,
  onUnfav,
}: {
  item: FavMenuFood;
  onUnfav: (type: FoodCourt, foodId: number) => void;
}) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    if (isPending) return;
    startTransition(async () => {
      onUnfav(item.restaurantType, item.foodId);
      const result = await toggleMenuFavorite(item.restaurantType, item.foodId);
      if (!result.success) {
        snackbar.error(
          '찜 취소에 실패했어요! 계속 문제가 발생할 경우 관리자에게 문의해 주세요!',
        );
      }
    });
  };

  const cardClass = 'flex flex-col border-b border-[#efefef] py-3 pl-4 pr-3';

  return (
    <Link href={`/review/${FOOD_COURT_ID[item.restaurantType]}/${item.foodId}`} className={cardClass}>
      <div className='flex items-center gap-4'>
        {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
        <CampusMenuImage foodCourt={item.restaurantType} menuId={item.foodId} className='size-[116px] shrink-0 rounded-lg' sizes='116px' />
        {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
        <div className='flex h-[122px] flex-1 flex-col'>
          {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
          <div className='mb-[-2px] flex items-center gap-1'>
            <span className='text-grey-900 flex-1 truncate text-base'>
              {item.name}
            </span>
            <button
              type='button'
              onClick={e => { e.preventDefault(); handleToggle(); }}
              className='shrink-0 p-1 transition-transform active:scale-90'
              aria-label='찜 취소'
            >
              <div className='size-5'>
                <HeartFilledIcon width={20} height={20} />
              </div>
            </button>
          </div>
          <div className='flex flex-col gap-0.5'>
            <div className='flex items-center gap-0.5'>
              {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
              <span className='text-grey-500 text-[13px] leading-[21px]'>
                {FOOD_COURT_NAME[item.restaurantType]}
              </span>
              {item.subRestaurant && (
                <>
                  <ChevronRight size={14} className='text-grey-400' />
                  {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
                  <span className='text-grey-500 text-[13px] leading-[21px]'>
                    {CAMPUS_RESTAURANT[item.subRestaurant]}
                  </span>
                </>
              )}
            </div>
            <span className='text-grey-900 text-base font-semibold'>
              {item.price.toLocaleString()}원
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

interface FavMenuListClientProps {
  initialItems: FavMenuFood[];
}

export default function FavMenuListClient({
  initialItems,
}: FavMenuListClientProps) {
  const [items, setItems] = useState(initialItems);
  const [selectedFilter, setSelectedFilter] = useState<
    CampusFoodCourt | 'ALL'
  >('ALL');

  const filteredItems =
    selectedFilter === 'ALL'
      ? items
      : items.filter(item => item.restaurantType === selectedFilter);

  const handleUnfav = (type: FoodCourt, foodId: number) => {
    setItems(prev =>
      prev.filter(
        item => !(item.restaurantType === type && item.foodId === foodId),
      ),
    );
  };

  return (
    <div className='flex flex-col'>
      <div className='scrollbar-hide flex gap-1.5 overflow-x-auto px-4 py-3'>
        {FILTER_CHIPS.map(chip => (
          <button
            key={chip.value}
            type='button'
            onClick={() => setSelectedFilter(chip.value)}
            className={cn(
              'shrink-0 rounded-full px-4 py-2 text-sm font-medium leading-5 transition-all',
              selectedFilter === chip.value
                // eslint-disable-next-line tailwindcss/no-arbitrary-value
                ? 'bg-primary-500 text-white drop-shadow-[0px_4px_7px_rgba(245,88,0,0.2)]'
                : 'bg-grey-100 text-grey-700',
            )}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <div className='mt-20 text-center text-grey-500'>
          찜한 메뉴가 없어요!
        </div>
      ) : (
        <div className='flex flex-col'>
          {filteredItems.map(item => (
            <FavMenuCardItem
              key={`${item.restaurantType}-${item.foodId}`}
              item={item}
              onUnfav={handleUnfav}
            />
          ))}
        </div>
      )}
    </div>
  );
}
