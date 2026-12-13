import { ChipNavigation } from '@kiryong/design-system';

import { fetchCampusMenuByCategory } from '@/features/campus/api/fetchCampusMenuByCategory';

import type { CampusMenuWithCategory } from '@/entities/campus/api/api.type';

import { getFoodCourtById } from '@/shared/api';
import { CATEGORY_TO_TEXT } from '@/shared/constants/campus/menu';
import {
  CAMPUS_RESTAURANT_ID,
  hasSubRestaurants,
} from '@/shared/constants/campus/restaurant';

import { categoryNavigation } from './CampusMenuFilter.css';
import CampusMenuSortedList from './CampusMenuSortedList';

interface CampusMenuByRestaurantProps {
  foodCourtId: string;
  restaurantId: string;
  categoryKey?: string;
}

export default async function CampusMenuByRestaurant({
  foodCourtId,
  restaurantId,
  categoryKey,
}: CampusMenuByRestaurantProps) {
  const foodCourt = getFoodCourtById(foodCourtId);
  if (!foodCourt) {
    return null;
  }

  const currentRestaurant = hasSubRestaurants(foodCourt)
    ? CAMPUS_RESTAURANT_ID[restaurantId]
    : undefined;

  const { categories, menusByCategory } = await fetchCampusMenuByCategory(
    foodCourt,
    currentRestaurant,
  );

  const categoryTexts = CATEGORY_TO_TEXT;

  let displayMenus: CampusMenuWithCategory[] = [];

  if (categoryKey && menusByCategory[categoryKey]) {
    displayMenus = menusByCategory[categoryKey];
  } else {
    displayMenus = Object.values(menusByCategory).flat();
  }

  const categoryTabs = [
    {
      key: 'all',
      label: '전체',
      href: `/campus/${foodCourtId}/${restaurantId}`,
    },
    ...categories.map(key => ({
      key,
      label: categoryTexts[key] || key,
      href: `/campus/${foodCourtId}/${restaurantId}/${key}`,
    })),
  ];

  return (
    <>
      <ChipNavigation
        tabs={categoryTabs}
        currentTabKey={categoryKey ?? 'all'}
        variant='black'
        size='small'
        className={categoryNavigation}
      />

      <CampusMenuSortedList menus={displayMenus} foodCourt={foodCourt} />
    </>
  );
}
