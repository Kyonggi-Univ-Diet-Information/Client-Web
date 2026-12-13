import { cache } from 'react';

import type {
  CategoryMenuResponse,
  CampusMenuSort,
  CampusMenuWithCategory,
} from '@/entities/campus/api/api.type';

import type { CampusFoodCourt, BaseResponse } from '@/shared/api';
import { ENDPOINT, Http } from '@/shared/api';
import { hasSubRestaurants } from '@/shared/constants';
import type { SubRestaurant } from '@/shared/constants';
import { menuKeys } from '@/shared/lib';

type CategorizedMenuData = {
  categories: string[];
  menusByCategory: Record<string, CampusMenuWithCategory[]>;
};

export const fetchCampusMenuByCategory = cache(
  async (
    foodCourt: CampusFoodCourt,
    restaurant?: SubRestaurant,
    sort?: CampusMenuSort,
  ): Promise<CategorizedMenuData> => {
    const response = await Http.getDirect<BaseResponse<CategoryMenuResponse>>({
      request: ENDPOINT.MENU.MENU_BY_CATEGORY(foodCourt),
      params: sort ? { sort } : undefined,
      next: {
        tags: [menuKeys.campus.tag(foodCourt)],
        revalidate: 60 * 60 * 24 * 7,
      },
    });

    const data = response.result;

    if (hasSubRestaurants(foodCourt) && restaurant) {
      const restaurantData = data[restaurant as keyof typeof data];
      if (!restaurantData || typeof restaurantData !== 'object') {
        return { categories: [], menusByCategory: {} };
      }

      const categories = Object.keys(restaurantData);
      const menusByCategory = restaurantData as Record<
        string,
        CampusMenuWithCategory[]
      >;

      return {
        categories,
        menusByCategory,
      };
    }

    const categories = Object.keys(data);
    const menusByCategory = data as Record<string, CampusMenuWithCategory[]>;

    return {
      categories,
      menusByCategory,
    };
  },
);
