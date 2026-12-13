'use client';

import { Avatar, AvatarFallback } from '@kiryong/design-system';
import { Star } from 'lucide-react';
import Image from 'next/image';

import type { Review } from '@/entities/review/api/api.type';

import { type FoodCourt } from '@/shared/api';
import { formatShortDate, parseReviewDate } from '@/shared/lib/date';
import type { GA4ReviewLocation } from '@/shared/types/ga4';

import ReviewActionMenu from './ReviewActionMenu';
import ReviewFavButton from './ReviewFavButton';
import * as styles from './ReviewItem.css';
import ReviewKeywordChips from './ReviewKeywordChips';

interface ReviewItemProps extends Review {
  type: FoodCourt;
  foodId: number;
  isLiked: boolean;
  likedCount: number;
  isAuthenticated: boolean;
  isMyReview: boolean;
  // BEST 리뷰 선정 기준이 서버에 없어서 값이 올 때만 배지를 보여줘요
  isBest?: boolean;
  location?: GA4ReviewLocation;
}

export default function ReviewItem({
  type,
  foodId,
  rating,
  content,
  memberName,
  createdAt,
  id,
  isLiked,
  likedCount,
  isAuthenticated,
  myReview,
  images,
  saltLevel,
  spicyLevel,
  portionLevel,
  valueLevel,
  isBest = false,
  location,
}: ReviewItemProps) {
  const maskedMemberName = memberName
    ? memberName.length > 1
      ? memberName.charAt(0) + '**'
      : '기**'
    : '기**';

  const formattedDate = formatShortDate(parseReviewDate(createdAt));

  return (
    <div id={`review-${id}`} className={styles.item}>
      <div className={styles.row}>
        <div className={styles.profile}>
          <Avatar className={styles.avatar}>
            <AvatarFallback className={styles.avatarFallback}>
              <Image
                src='/images/avatar-default.png'
                alt=''
                width={24}
                height={21}
                className={styles.avatarImage}
              />
            </AvatarFallback>
          </Avatar>
          <p className={styles.nickname}>{maskedMemberName}</p>
        </div>

        {isAuthenticated && (
          <ReviewActionMenu
            type={type}
            foodId={foodId}
            reviewId={id}
            isMyReview={myReview}
          />
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.row}>
          <div className={styles.ratingGroup}>
            <div className={styles.stars}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={18}
                  className={
                    index < rating ? styles.starFilled : styles.starEmpty
                  }
                />
              ))}
            </div>
            {isBest && <span className={styles.bestBadge}>BEST 리뷰</span>}
          </div>
          <span className={styles.date}>{formattedDate}</span>
        </div>
        {images && images.length > 0 && (
          <ul className={styles.images}>
            {images.map(({ id, url }, i) => (
              <li key={id} className={styles.imageItem}>
                {/* S3 presigned URL이 10분 뒤 만료돼서 next/image 캐시를 쓰면 깨져요 */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={`리뷰 사진 ${i + 1}`}
                  className={styles.image}
                />
              </li>
            ))}
          </ul>
        )}
        <ReviewKeywordChips
          keywords={{ saltLevel, spicyLevel, portionLevel, valueLevel }}
          className={styles.keywords}
        />
        <p className={styles.content}>{content}</p>
      </div>

      <div className={styles.footer}>
        <ReviewFavButton
          type={type}
          reviewId={id}
          reviewRating={rating}
          initialIsLiked={isLiked}
          likedCount={likedCount}
          isAuthenticated={isAuthenticated}
          location={location}
        />
      </div>
    </div>
  );
}
