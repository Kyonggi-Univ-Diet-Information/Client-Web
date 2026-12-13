import type { FetchDormMenuResponse } from '@/entities/dorm/api/api.model';
import type {
  DormDay,
  DormTime,
  DormTimeMenu,
} from '@/entities/dorm/api/api.type';

import { ENDPOINT, Http } from '@/shared/api';
import { menuKeys } from '@/shared/lib';

interface FetchDormMenuApiResponse {
  result: {
    [key in DormDay]: {
      [key in DormTime]: DormTimeMenu;
    };
  };
}

export const fetchDormMenu = async (): Promise<FetchDormMenuResponse> => {
  const data = await Http.getDirect<FetchDormMenuApiResponse>({
    request: ENDPOINT.DORM.DORM_MENU,
    next: { tags: [menuKeys.dorm.tag()] },
  });
  return data.result;
};
