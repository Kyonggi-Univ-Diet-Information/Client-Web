import { ChipNavigation, Section } from '@kiryong/design-system';

import CampusMainTabs from '@/widgets/campus/CampusMainTabs';
import CampusMenuByRestaurant from '@/widgets/campus/CampusMenuByRestaurant';

import { getFoodCourtById } from '@/shared/api';
import {
  CAMPUS_RESTAURANT,
  RESTAURANT_ID_BY_NAME,
  getRestaurantsByFoodCourt,
} from '@/shared/constants';
import { AsyncBoundary, SectionErrorFallback } from '@/shared/ui';

import CampusMenuSkeleton from '../CampusMenuSkeleton';

export interface CampusRestaurantPageProps {
  params: Promise<{
    foodCourtId: string;
    restaurantId: string;
    categoryKey?: string;
  }>;
}

export default async function CampusRestaurantPage({
  params,
}: CampusRestaurantPageProps) {
  const { foodCourtId, restaurantId, categoryKey } = await params;

  const foodCourt = getFoodCourtById(foodCourtId);
  if (!foodCourt) {
    throw new Error('Invalid food court id');
  }

  const restaurantsInFoodCourt = getRestaurantsByFoodCourt(foodCourt);
  const restaurantNames = CAMPUS_RESTAURANT;

  const restaurantTabs = restaurantsInFoodCourt.map(restaurant => ({
    key: RESTAURANT_ID_BY_NAME[restaurant],
    label: restaurantNames[restaurant],
    href: `/campus/${foodCourtId}/${RESTAURANT_ID_BY_NAME[restaurant]}`,
  }));

  return (
    <>
      <Section.Header>
        <CampusMainTabs currentTabKey={foodCourtId} />
      </Section.Header>
      {restaurantTabs.length > 0 && (
        <ChipNavigation
          tabs={restaurantTabs}
          currentTabKey={restaurantId}
          variant='point'
          size='md'
        />
      )}
      <AsyncBoundary
        pendingFallback={<CampusMenuSkeleton />}
        rejectedFallback={SectionErrorFallback}
      >
        <CampusMenuByRestaurant
          foodCourtId={foodCourtId}
          restaurantId={restaurantId}
          categoryKey={categoryKey}
        />
      </AsyncBoundary>
    </>
  );
}
