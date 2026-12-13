import { cache } from 'react';

import type { FetchCampusMenuByRestaurantResponse } from '@/entities/campus/api/api.model';

import { ENDPOINT, FOOD_COURT, Http } from '@/shared/api';
import type { SubRestaurant } from '@/shared/constants';
import { menuKeys } from '@/shared/lib';

export const fetchCampusMenuByRestaurant = cache(
  async (
    restaurantId: SubRestaurant,
  ): Promise<FetchCampusMenuByRestaurantResponse> => {
    const data = await Http.get<FetchCampusMenuByRestaurantResponse>({
      request: ENDPOINT.MENU.MENU_BY_RESTAURANT('KYONGSUL', restaurantId),
      next: {
        tags: [menuKeys.campus.tag(FOOD_COURT.KYONGSUL)],
        revalidate: 60 * 60 * 24 * 7,
      },
    });

    const sorted = data.sort((a, b) => a.name.localeCompare(b.name));

    return sorted;
  },
);
