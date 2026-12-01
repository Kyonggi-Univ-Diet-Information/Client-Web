
import { ENDPOINT, type FoodCourt } from '@/shared/api';
import { Http } from '@/shared/api/api-handlers';
import { reviewKeys } from '@/shared/lib/queryKey';


export const fetchReviewImageCount = async (
  type: FoodCourt,
  foodId: number,
): Promise<number> => {
  const data = await Http.getDirect<number>({
    request: ENDPOINT.REVIEW_R.IMAGE_COUNT(type, foodId),
    cache: 'force-cache',
    next: {
      tags: [reviewKeys.imageCount.tag(type, foodId)],
      revalidate: 60 * 5,
    },
  });

  return data;
};
