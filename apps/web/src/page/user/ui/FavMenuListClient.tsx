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

import * as styles from './FavMenuListClient.css';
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

  return (
    <Link
      href={`/review/${FOOD_COURT_ID[item.restaurantType]}/${item.foodId}`}
      className={styles.card}
    >
      <div className={styles.cardRow}>
        <CampusMenuImage
          foodCourt={item.restaurantType}
          menuId={item.foodId}
          className={styles.image}
          sizes='116px'
        />
        <div className={styles.info}>
          <div className={styles.nameRow}>
            <span className={styles.name}>{item.name}</span>
            <button
              type='button'
              onClick={e => {
                e.preventDefault();
                handleToggle();
              }}
              className={styles.favButton}
              aria-label='찜 취소'
            >
              <div className={styles.favIcon}>
                <HeartFilledIcon width={20} height={20} />
              </div>
            </button>
          </div>
          <div className={styles.details}>
            <div className={styles.location}>
              <span className={styles.locationText}>
                {FOOD_COURT_NAME[item.restaurantType]}
              </span>
              {item.subRestaurant && (
                <>
                  <ChevronRight size={14} className={styles.chevron} />
                  <span className={styles.locationText}>
                    {CAMPUS_RESTAURANT[item.subRestaurant]}
                  </span>
                </>
              )}
            </div>
            <span className={styles.price}>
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
  const [selectedFilter, setSelectedFilter] = useState<CampusFoodCourt | 'ALL'>(
    'ALL',
  );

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
    <div className={styles.column}>
      <div className={styles.chips}>
        {FILTER_CHIPS.map(chip => (
          <button
            key={chip.value}
            type='button'
            onClick={() => setSelectedFilter(chip.value)}
            className={
              styles.chip[selectedFilter === chip.value ? 'active' : 'inactive']
            }
          >
            {chip.label}
          </button>
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <div className={styles.empty}>찜한 메뉴가 없어요!</div>
      ) : (
        <div className={styles.column}>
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
