import type { FetchTopMenuResponse } from '@/entities/campus/api/api.model';
import type { CampusTopMenu } from '@/entities/campus/api/api.type';

import { ENDPOINT, Http } from '@/shared/api';
import type { BaseResponse } from '@/shared/api';
import { menuKeys } from '@/shared/lib';

export type TopMenuPeriod = 'daily' | 'weekly' | 'monthly';

export const fetchTopMenu = async (
  period: TopMenuPeriod = 'weekly',
): Promise<FetchTopMenuResponse> => {
  const data = await Http.get<BaseResponse<CampusTopMenu[]>>({
    request: ENDPOINT.MENU.TOP_MENU,
    params: { period },
    next: { tags: [menuKeys.top.tag(period)], revalidate: 60 },
  });

  return data.result;
};
