import { ChevronRight, Star } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import CampusMenuImage from '@/widgets/campus/CampusMenuImage';
import CampusMenuSet from '@/widgets/campus/CampusMenuSet';
import MenuFavButton from '@/widgets/campus/MenuFavButton';
import ReviewPreviewCarousel from '@/widgets/review/ReviewPreviewCarousel';

import { fetchCampusMenuDetail } from '@/features/campus/api/fetchCampusMenuDetail';
import { fetchMenuFavoriteStatus } from '@/features/campus/api/fetchMenuFavoriteStatus';
import { fetchReviewCount } from '@/features/review/api/fetchReviewCount';
import { getReviewsAction } from '@/features/review/api/getReviewsAction';
import { parseReviewReferrer } from '@/features/review/model/reviewFunnel';

import { FOOD_COURT, FOOD_COURT_NAME, getFoodCourtById } from '@/shared/api';
import { CAMPUS_RESTAURANT } from '@/shared/constants/campus/restaurant';
import { AuthService } from '@/shared/lib/auth';
import { AsyncBoundary, SectionErrorFallback } from '@/shared/ui';

import RecordRecentMenu from './RecordRecentMenu';
import * as styles from './ReviewPage.css';
import {
  CampusMenuSetSkeleton,
  ReviewCountSectionSkeleton,
  ReviewPreviewCarouselSkeleton,
} from './ReviewPageSkeleton';
import ReviewWriteButton from './ReviewWriteButton';

export interface ReviewPageProps {
  params: Promise<{ foodCourtId: string; foodId: string }>;
  searchParams: Promise<{ referrer?: string }>;
}

export default async function ReviewPage({
  params,
  searchParams,
}: ReviewPageProps) {
  const [{ foodCourtId, foodId: foodIdParam }, { referrer }, isAuthenticated] =
    await Promise.all([params, searchParams, AuthService.isAuthenticated()]);

  const foodCourt = getFoodCourtById(foodCourtId);
  if (!foodCourt) {
    notFound();
  }

  const foodId = Number(foodIdParam);
  if (isNaN(foodId) || !Number.isInteger(foodId) || foodId <= 0) {
    notFound();
  }

  const [menuDetail, isFaved] = await Promise.all([
    fetchCampusMenuDetail(foodCourt, foodId),
    isAuthenticated
      ? fetchMenuFavoriteStatus(foodCourt, foodId)
      : Promise.resolve(false),
  ]);

  const reviewListHref = `/review/${foodCourtId}/${foodId}/detail`;

  return (
    <div className={styles.container}>
      <MenuFavButton
        type={foodCourt}
        foodId={foodId}
        initialIsFaved={isFaved}
        isAuthenticated={isAuthenticated}
      />
      <RecordRecentMenu
        foodCourt={foodCourt}
        foodId={foodId}
        name={menuDetail.name}
        subRestaurant={menuDetail.subRestaurant}
      />
      <div className={styles.column}>
        <CampusMenuImage
          foodCourt={foodCourt}
          menuId={foodId}
          className={styles.heroImage}
          sizes='100vw'
        />

        <div className={styles.info}>
          <div className={styles.row}>
            <h1 className={styles.menuName}>{menuDetail.name}</h1>
            {menuDetail.averageRating != null && (
              <div className={styles.stars}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className={
                      index < Math.round(menuDetail.averageRating!)
                        ? styles.starFilled
                        : styles.starEmpty
                    }
                  />
                ))}
              </div>
            )}
          </div>
          <div className={styles.row}>
            <div className={styles.breadcrumb}>
              <span>{FOOD_COURT_NAME[foodCourt]}</span>
              <ChevronRight size={14} />
              <span>{CAMPUS_RESTAURANT[menuDetail.subRestaurant]}</span>
            </div>
            {menuDetail.averageRating != null && (
              <span className={styles.ratingText}>
                {menuDetail.averageRating.toFixed(1)}점
              </span>
            )}
          </div>
          <p className={styles.price}>{menuDetail.price.toLocaleString()}원</p>
        </div>

        <div className={styles.divider} />

        <AsyncBoundary
          pendingFallback={<ReviewCountSectionSkeleton />}
          rejectedFallback={SectionErrorFallback}
        >
          <ReviewCountSection
            type={foodCourt}
            foodId={foodId}
            reviewListHref={reviewListHref}
            averageRating={menuDetail.averageRating}
          />
        </AsyncBoundary>

        <AsyncBoundary
          pendingFallback={<ReviewPreviewCarouselSkeleton />}
          rejectedFallback={SectionErrorFallback}
        >
          <ReviewPreviewSection
            type={foodCourt}
            foodId={foodId}
            menuName={menuDetail.name}
            href={reviewListHref}
          />
        </AsyncBoundary>
      </div>

      <Suspense fallback={<CampusMenuSetSkeleton />}>
        {foodCourt === FOOD_COURT.KYONGSUL && (
          <CampusMenuSet type={foodCourt} baseFoodId={foodId} />
        )}
      </Suspense>

      <ReviewWriteButton
        foodCourtId={foodCourtId}
        foodId={foodId}
        isAuthenticated={isAuthenticated}
        referrer={parseReviewReferrer(referrer)}
      />
    </div>
  );
}

async function ReviewCountSection({
  type,
  foodId,
  reviewListHref,
  averageRating,
}: {
  type: Parameters<typeof fetchReviewCount>[0];
  foodId: number;
  reviewListHref: string;
  averageRating: number | null | undefined;
}) {
  const reviewCount = await fetchReviewCount(type, foodId);

  return (
    <Link href={reviewListHref} className={styles.countLink}>
      <div className={styles.countGroup}>
        <Star size={24} className={styles.countStar} />
        {averageRating != null && (
          <span className={styles.averageRating}>
            {averageRating.toFixed(1)}
          </span>
        )}
        <span className={styles.countText}>
          후기 <b className={styles.countNumber}>{reviewCount}</b>
        </span>
      </div>
      <ChevronRight size={22} className={styles.chevron} />
    </Link>
  );
}

async function ReviewPreviewSection({
  type,
  foodId,
  menuName,
  href,
}: {
  type: Parameters<typeof getReviewsAction>[0];
  foodId: number;
  menuName: string;
  href: string;
}) {
  const initialReviews = await getReviewsAction(type, foodId, 0);

  if (initialReviews.content.length === 0) return null;

  return (
    <ReviewPreviewCarousel
      reviews={initialReviews.content.slice(0, 5)}
      menuName={menuName}
      href={href}
    />
  );
}
