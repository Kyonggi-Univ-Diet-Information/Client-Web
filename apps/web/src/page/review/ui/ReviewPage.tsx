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
    <div className='flex flex-col pb-10'>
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
      <div className='flex flex-col'>
          <CampusMenuImage
            foodCourt={foodCourt}
            menuId={foodId}
            // eslint-disable-next-line tailwindcss/no-arbitrary-value
            className='h-[380px] w-full rounded-none'
            sizes='100vw'
          />

          <div className='md:px-gutter flex flex-col gap-2 px-4 pt-5'>
            <div className='flex items-center justify-between'>
              <h1 className='text-grey-900 text-lg font-semibold'>
                {menuDetail.name}
              </h1>
              {menuDetail.averageRating != null && (
                // eslint-disable-next-line tailwindcss/no-arbitrary-value
                <div className='flex items-center gap-[1px]'>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={18}
                      className={
                        index < Math.round(menuDetail.averageRating!)
                          ? 'fill-grey-900 text-grey-900'
                          : 'fill-grey-300 text-grey-300'
                      }
                    />
                  ))}
                </div>
              )}
            </div>
            <div className='flex items-center justify-between'>
              <div className='text-grey-600 flex items-center gap-0.5 text-sm'>
                <span>{FOOD_COURT_NAME[foodCourt]}</span>
                <ChevronRight size={14} />
                <span>{CAMPUS_RESTAURANT[menuDetail.subRestaurant]}</span>
              </div>
              {menuDetail.averageRating != null && (
                <span className='text-grey-900 text-sm font-semibold'>
                  {menuDetail.averageRating.toFixed(1)}점
                </span>
              )}
            </div>
            <p className='text-grey-900 text-2xl font-semibold'>
              {menuDetail.price.toLocaleString()}원
            </p>
          </div>

          <div className='border-grey-100 mt-5 border-t-6' />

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
    <Link
      href={reviewListHref}
      className='md:px-gutter mt-2 flex items-center justify-between px-4 py-2'
    >
      <div className='flex items-center gap-2'>
        <Star size={24} className='fill-primary-500 text-primary-500' />
        {averageRating != null && (
          <span className='text-grey-900 text-xl font-semibold'>
            {averageRating.toFixed(1)}
          </span>
        )}
        <span className='text-grey-900 text-xl'>
          후기 <b className='font-medium'>{reviewCount}</b>
        </span>
      </div>
      <ChevronRight size={22} className='text-grey-400' />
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
