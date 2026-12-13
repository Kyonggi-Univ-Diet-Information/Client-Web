import { ChipNavigation } from '@kiryong/design-system';

import { fetchCampusMenuByCategory } from '@/features/campus/api/fetchCampusMenuByCategory';

import type { CampusMenuWithCategory } from '@/entities/campus/api/api.type';

import {
  type FoodCourt,
  type CampusFoodCourt,
  FOOD_COURT_ID,
} from '@/shared/api';
import { CATEGORY_TO_TEXT } from '@/shared/constants/campus/menu';

import { categoryNavigation } from './CampusMenuFilter.css';
import CampusMenuSortedList from './CampusMenuSortedList';

interface CampusMenuByFoodCourtProps {
  foodCourt: CampusFoodCourt;
  categoryKey?: string;
}

export default async function CampusMenuByFoodCourt({
  foodCourt,
  categoryKey,
}: CampusMenuByFoodCourtProps) {
  const { categories, menusByCategory } = await fetchCampusMenuByCategory(
    foodCourt,
    undefined,
  );

  const categoryTexts = CATEGORY_TO_TEXT;

  let displayMenus: CampusMenuWithCategory[] = [];

  if (categoryKey && menusByCategory[categoryKey]) {
    displayMenus = menusByCategory[categoryKey];
  } else {
    displayMenus = Object.values(menusByCategory).flat();
  }

  const foodCourtId = FOOD_COURT_ID[foodCourt as keyof typeof FOOD_COURT_ID];

  const categoryTabs = [
    { key: 'all', label: '전체', href: `/campus/${foodCourtId}` },
    ...categories.map(key => ({
      key,
      label: categoryTexts[key] || key,
      href: `/campus/${foodCourtId}/${key}`,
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

      <CampusMenuSortedList
        menus={displayMenus}
        foodCourt={foodCourt as FoodCourt}
      />
    </>
  );
}
