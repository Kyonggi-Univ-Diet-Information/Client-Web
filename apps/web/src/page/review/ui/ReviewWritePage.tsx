import { notFound } from 'next/navigation';

import CampusMenuImage from '@/widgets/campus/CampusMenuImage';
import ReviewWriteForm from '@/widgets/review/ReviewWriteForm';
import ReviewWriteHeader from '@/widgets/review/ReviewWriteHeader';

import { fetchCampusMenuDetail } from '@/features/campus/api/fetchCampusMenuDetail';

import { getFoodCourtById } from '@/shared/api';

export interface ReviewWritePageProps {
  params: Promise<{ foodCourtId: string; foodId: string }>;
  searchParams: Promise<{ referrer?: string }>;
}

export default async function ReviewWritePage({
  params,
}: ReviewWritePageProps) {
  const { foodCourtId, foodId: foodIdParam } = await params;

  const foodCourt = getFoodCourtById(foodCourtId);
  const foodId = Number(foodIdParam);
  if (!foodCourt || !Number.isInteger(foodId) || foodId <= 0) {
    notFound();
  }

  const menuDetail = await fetchCampusMenuDetail(foodCourt, foodId);

  return (
    <div className='mx-auto flex h-dvh w-full max-w-md flex-col overflow-hidden bg-white'>
      <ReviewWriteHeader />
      <ReviewWriteForm
        foodCourt={foodCourt}
        foodId={foodId}
        menuName={menuDetail.name}
        price={menuDetail.price}
        menuImage={
          <CampusMenuImage
            foodCourt={foodCourt}
            menuId={foodId}
            // eslint-disable-next-line tailwindcss/no-arbitrary-value
            className='h-[94px] w-[90px] shrink-0 rounded-none'
            sizes='90px'
          />
        }
      />
    </div>
  );
}
