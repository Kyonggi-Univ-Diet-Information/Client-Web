import { notFound } from 'next/navigation';

import CampusMenuImage from '@/widgets/campus/CampusMenuImage';
import ReviewWriteForm from '@/widgets/review/ReviewWriteForm';
import ReviewWriteHeader from '@/widgets/review/ReviewWriteHeader';

import { fetchCampusMenuDetail } from '@/features/campus/api/fetchCampusMenuDetail';

import { getFoodCourtById } from '@/shared/api';

import * as styles from './ReviewWritePage.css';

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
    <div className={styles.container}>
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
            className={styles.menuImage}
            sizes='90px'
          />
        }
      />
    </div>
  );
}
