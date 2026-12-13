import { ChipNavigation, Section } from '@kiryong/design-system';

import CampusMainTabs from '@/widgets/campus/CampusMainTabs';
import CampusMenuByFoodCourt from '@/widgets/campus/CampusMenuByFoodCourt';
import CampusMenuByRestaurant from '@/widgets/campus/CampusMenuByRestaurant';

import { getFoodCourtById } from '@/shared/api';
import {
  CAMPUS_RESTAURANT,
  getRestaurantsByFoodCourt,
  hasSubRestaurants,
  RESTAURANT_ID_BY_NAME,
} from '@/shared/constants';
import { AsyncBoundary, SectionErrorFallback } from '@/shared/ui';

import CampusMenuSkeleton from '../CampusMenuSkeleton';

export interface CampusFoodCourtPageProps {
  params: Promise<{
    foodCourtId: string;
    categoryKey?: string;
  }>;
}

export default async function CampusFoodCourtPage({
  params,
}: CampusFoodCourtPageProps) {
  const { foodCourtId, categoryKey } = await params;

  const foodCourt = getFoodCourtById(foodCourtId);
  if (!foodCourt) {
    throw new Error('Invalid food court id');
  }

  if (hasSubRestaurants(foodCourt)) {
    const restaurants = getRestaurantsByFoodCourt(foodCourt);
    const firstRestaurant = restaurants[0];
    const firstRestaurantId = RESTAURANT_ID_BY_NAME[firstRestaurant];
    const restaurantNames = CAMPUS_RESTAURANT;

    const restaurantTabs = restaurants.map(restaurant => ({
      key: RESTAURANT_ID_BY_NAME[restaurant],
      label: restaurantNames[restaurant],
      href: `/campus/${foodCourtId}/${RESTAURANT_ID_BY_NAME[restaurant]}`,
    }));

    return (
      <>
        <Section.Header>
          <CampusMainTabs currentTabKey={foodCourtId} />
        </Section.Header>
        <ChipNavigation
          tabs={restaurantTabs}
          currentTabKey={firstRestaurantId}
          variant='point'
          size='md'
        />
        <AsyncBoundary
          pendingFallback={<CampusMenuSkeleton />}
          rejectedFallback={SectionErrorFallback}
        >
          <CampusMenuByRestaurant
            foodCourtId={foodCourtId}
            restaurantId={firstRestaurantId}
          />
        </AsyncBoundary>
      </>
    );
  }

  return (
    <>
      <Section.Header>
        <CampusMainTabs currentTabKey={foodCourtId} />
      </Section.Header>
      <AsyncBoundary
        pendingFallback={<CampusMenuSkeleton />}
        rejectedFallback={SectionErrorFallback}
      >
        <CampusMenuByFoodCourt
          foodCourt={foodCourt}
          categoryKey={categoryKey}
        />
      </AsyncBoundary>
    </>
  );
}
