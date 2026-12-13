import { ChevronRight, Star } from 'lucide-react';
import Link from 'next/link';

import type { CampusMenu } from '@/entities/campus/api/api.type';
import CampusMenuImage from '@/entities/campus/ui/CampusMenuImage';
import { fetchReviewCount } from '@/entities/review/api/fetchReviewCount';

import { type FoodCourt, FOOD_COURT_ID } from '@/shared/api';

import * as styles from './index.css';

interface CampusMenuCardProps extends CampusMenu {
  foodCourt: FoodCourt;
  location?: string[];
  reviewCount?: number | null;
}

export default async function CampusMenuCard({
  id,
  name,
  price,
  averageRating,
  foodCourt,
  location,
  reviewCount: givenReviewCount,
}: CampusMenuCardProps) {
  const reviewCount =
    givenReviewCount ?? (await fetchReviewCount(foodCourt, id));
  const foodCourtId = FOOD_COURT_ID[foodCourt];

  return (
    <Link href={`/review/${foodCourtId}/${id}`} className={styles.card}>
      <CampusMenuImage
        foodCourt={foodCourt}
        menuId={id}
        className={styles.image}
        sizes='116px'
      />
      <div className={styles.info}>
        <div className={styles.titleGroup}>
          <div className={styles.column}>
            <span className={styles.name}>{name}</span>
            {location && (
              <span className={styles.location}>
                {location.map((label, index) => (
                  <span key={label} className={styles.locationItem}>
                    {index > 0 && <ChevronRight size={12} />}
                    {label}
                  </span>
                ))}
              </span>
            )}
          </div>
          <span className={styles.price}>{price.toLocaleString()}원</span>
        </div>
        <div className={styles.meta}>
          {averageRating && (
            <div className={styles.rating}>
              <Star size={20} className={styles.star} />
              <span className={styles.ratingText}>
                {averageRating.toFixed(1)}
              </span>
            </div>
          )}
          {reviewCount > 0 ? (
            <span className={styles.reviewText}>
              후기 <b className={styles.reviewCount}>{reviewCount}</b>
            </span>
          ) : (
            <span className={styles.reviewText}>아직 후기가 없어요</span>
          )}
        </div>
      </div>
    </Link>
  );
}
