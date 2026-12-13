import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import type { Review } from '@/entities/review/api/api.type';

import { cn } from '@/shared/lib';

import ReviewKeywordChips from './ReviewKeywordChips';
import * as styles from './ReviewPreviewCard.css';

const MAX_PREVIEW_IMAGES = 2;

const maskMemberName = (memberName?: string) =>
  memberName && memberName.length > 1 ? memberName.charAt(0) + '**' : '기**';

export interface ReviewPreviewCardProps extends Pick<
  Review,
  | 'memberName'
  | 'rating'
  | 'content'
  | 'images'
  | 'saltLevel'
  | 'spicyLevel'
  | 'portionLevel'
  | 'valueLevel'
> {
  href: string;
  menuName: string;
  dateLabel: string;
  menuPrefix?: ReactNode;
  className?: string;
}

export default function ReviewPreviewCard({
  href,
  memberName,
  dateLabel,
  rating,
  menuName,
  menuPrefix,
  content,
  images,
  saltLevel,
  spicyLevel,
  portionLevel,
  valueLevel,
  className,
}: ReviewPreviewCardProps) {
  return (
    <Link href={href} className={cn(styles.card, className)}>
      <div className={styles.body}>
        <div className={styles.header}>
          <div className={styles.profile}>
            <p className={styles.nickname}>{maskMemberName(memberName)}</p>
            <p className={styles.date}>{dateLabel}</p>
          </div>
          <div className={styles.rating}>
            <Image
              src='/icons/icon-star-rounded.svg'
              alt=''
              width={26}
              height={26}
            />
            <span className={styles.ratingText}>{rating.toFixed(1)}</span>
          </div>
        </div>
        <div className={styles.text}>
          <p className={styles.menu}>
            {menuPrefix}
            <span className={styles.menuName}>{menuName}</span>
          </p>
          <p className={styles.content}>{content}</p>
        </div>
        <ReviewKeywordChips
          keywords={{ saltLevel, spicyLevel, portionLevel, valueLevel }}
        />
      </div>
      {images && images.length > 0 && (
        <ul className={styles.images}>
          {images.slice(0, MAX_PREVIEW_IMAGES).map(({ id, url }, i) => (
            <li key={id} className={styles.imageItem}>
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
    </Link>
  );
}
