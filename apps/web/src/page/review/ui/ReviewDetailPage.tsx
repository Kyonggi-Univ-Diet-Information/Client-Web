import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import PhotoReviewFilterCheckbox from '@/widgets/review/PhotoReviewFilterCheckbox';
import ReviewPagedView from '@/widgets/review/ReviewPagedView';
import ReviewRating from '@/widgets/review/ReviewRating';

import { fetchReviewCount } from '@/features/review/api/fetchReviewCount';
import { fetchReviewImageCount } from '@/features/review/api/fetchReviewImageCount';
import { getReviewsAction } from '@/features/review/api/getReviewsAction';

import type { ReviewSort } from '@/entities/review/api/api.type';

import { getFoodCourtById } from '@/shared/api';
import { AuthService } from '@/shared/lib/auth';
import { AsyncBoundary, SectionErrorFallback } from '@/shared/ui';

import {
  ReviewDetailCountSectionSkeleton,
  ReviewItemListSkeleton,
  ReviewRatingSkeleton,
} from './ReviewDetailPageSkeleton';
import ReviewWriteButton from './ReviewWriteButton';

const SORT_LABEL: Record<ReviewSort, string> = {
  recent: '최신순',
  'rating-desc': '평점 높은순',
  'rating-asc': '평점 낮은순',
};

export interface ReviewDetailPageProps {
  params: Promise<{ foodCourtId: string; foodId: string }>;
  searchParams: Promise<{ sort?: ReviewSort; hasImage?: string }>;
}

export default async function ReviewDetailPage({
  params,
  searchParams,
}: ReviewDetailPageProps) {
  const [
    { foodCourtId, foodId: foodIdParam },
    { sort, hasImage: hasImageParam },
    isAuthenticated,
  ] = await Promise.all([params, searchParams, AuthService.isAuthenticated()]);

  const hasImage = hasImageParam === 'true';

  const foodCourt = getFoodCourtById(foodCourtId);
  if (!foodCourt) {
    notFound();
  }

  const foodId = Number(foodIdParam);
  if (isNaN(foodId) || !Number.isInteger(foodId) || foodId <= 0) {
    notFound();
  }

  const currentPath = `/review/${foodCourtId}/${foodId}/detail`;

  return (
    <div className='flex flex-col pb-28'>
      <AsyncBoundary
        pendingFallback={<ReviewRatingSkeleton />}
        rejectedFallback={SectionErrorFallback}
      >
        <ReviewRating type={foodCourt} foodId={foodId} />
      </AsyncBoundary>

      <AsyncBoundary
        pendingFallback={<ReviewDetailCountSectionSkeleton />}
        rejectedFallback={SectionErrorFallback}
      >
        <ReviewCountSection
          type={foodCourt}
          foodId={foodId}
          currentPath={currentPath}
          sort={sort}
          hasImage={hasImage}
        />
      </AsyncBoundary>

      <AsyncBoundary
        pendingFallback={<ReviewItemListSkeleton />}
        rejectedFallback={SectionErrorFallback}
      >
        <ReviewPagedSection
          type={foodCourt}
          foodId={foodId}
          sort={sort}
          hasImage={hasImage}
        />
      </AsyncBoundary>

      <ReviewWriteButton
        foodCourtId={foodCourtId}
        foodId={foodId}
        isAuthenticated={isAuthenticated}
        referrer='menu_detail_review_list'
      />
    </div>
  );
}

async function ReviewCountSection({
  type,
  foodId,
  currentPath,
  sort,
  hasImage,
}: {
  type: Parameters<typeof fetchReviewCount>[0];
  foodId: number;
  currentPath: string;
  sort: ReviewSort | undefined;
  hasImage: boolean;
}) {
  const [reviewCount, imageCount] = await Promise.all([
    fetchReviewCount(type, foodId),
    fetchReviewImageCount(type, foodId),
  ]);
  const fromPath = hasImage ? `${currentPath}?hasImage=true` : currentPath;
  const sortHref = `/review/sort?from=${encodeURIComponent(fromPath)}${sort ? `&sort=${sort}` : ''}`;

  return (
    <>
      <div className='md:px-gutter border-t-6 border-grey-100 px-4 py-4'>
        <h1 className='text-lg font-semibold text-grey-900'>
          전체 리뷰 {reviewCount}
        </h1>
      </div>

      <div className='md:px-gutter flex items-center justify-between px-4 py-2'>
        <PhotoReviewFilterCheckbox
          checked={hasImage}
          count={imageCount}
          currentPath={currentPath}
          sort={sort}
        />
        <Link
          href={sortHref}
          className='flex items-center gap-1 py-1 text-body-sm font-medium text-grey-500'
        >
          {SORT_LABEL[sort ?? 'recent']}
          <ChevronDown size={14} className='text-grey-500' />
        </Link>
      </div>
    </>
  );
}

async function ReviewPagedSection({
  type,
  foodId,
  sort,
  hasImage,
}: {
  type: Parameters<typeof getReviewsAction>[0];
  foodId: number;
  sort: ReviewSort | undefined;
  hasImage: boolean;
}) {
  const initialReviews = await getReviewsAction(
    type,
    foodId,
    0,
    sort,
    hasImage || undefined,
  );

  return (
    <ReviewPagedView
      type={type}
      foodId={foodId}
      initialData={initialReviews}
      sort={sort}
      hasImage={hasImage || undefined}
    />
  );
}
