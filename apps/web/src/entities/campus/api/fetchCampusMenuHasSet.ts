import type { FetchCampusMenuHasSetResponse } from '@/entities/campus/api/api.model';
import type { CampusSetMenu } from '@/entities/campus/api/api.type';

import { type CampusFoodCourt, ENDPOINT, Http } from '@/shared/api';
import type { BaseResponse } from '@/shared/api';
import { menuKeys } from '@/shared/lib';

export const fetchCampusMenuHasSet = async (
  type: CampusFoodCourt,
  baseFoodId: number,
): Promise<FetchCampusMenuHasSetResponse> => {
  const response = await Http.get<BaseResponse<CampusSetMenu[]>>({
    request: ENDPOINT.MENU.HAS_SET(type, baseFoodId),
    next: { tags: [menuKeys.campus.tag(type)], revalidate: 60 * 60 * 24 * 7 },
  });

  return response.result;
};
