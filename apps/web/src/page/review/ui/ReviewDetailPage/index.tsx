import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import PhotoReviewFilterCheckbox from '@/widgets/review/PhotoReviewFilterCheckbox';
import ReviewPagedView from '@/widgets/review/ReviewPagedView';
import ReviewRating from '@/widgets/review/ReviewRating';

import type { ReviewSort } from '@/entities/review/api/api.type';
import { fetchReviewCount } from '@/entities/review/api/fetchReviewCount';
import { fetchReviewImageCount } from '@/entities/review/api/fetchReviewImageCount';
import { getReviewsAction } from '@/entities/review/api/getReviewsAction';

import { getFoodCourtById } from '@/shared/api';
import { AuthService } from '@/shared/lib';
import { AsyncBoundary, SectionErrorFallback } from '@/shared/ui';

import * as styles from './index.css';
import {
  ReviewDetailCountSectionSkeleton,
  ReviewItemListSkeleton,
  ReviewRatingSkeleton,
} from '../ReviewDetailPageSkeleton';
import ReviewWriteButton from '../ReviewWriteButton';

const SORT_LABEL: Record<ReviewSort, string> = {
  recent: '최신순',
  'rating-desc': '평점 높은순',
  'rating-asc': '평점 낮은순',
};

const DEFAULT_SORT_LABEL = '정렬';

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
    <div className={styles.container}>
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
      <div className={styles.countHeader}>
        <h1 className={styles.countTitle}>전체 리뷰 {reviewCount}</h1>
      </div>

      <div className={styles.filterRow}>
        <PhotoReviewFilterCheckbox
          checked={hasImage}
          count={imageCount}
          currentPath={currentPath}
          sort={sort}
        />
        <Link href={sortHref} className={styles.sortLink}>
          {sort ? SORT_LABEL[sort] : DEFAULT_SORT_LABEL}
          <ChevronDown size={14} className={styles.sortIcon} />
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
