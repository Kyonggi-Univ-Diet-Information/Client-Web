import * as styles from './ReviewDetailPageSkeleton.css';

export default function ReviewDetailPageSkeleton() {
  return (
    <div className={styles.container}>
      <ReviewRatingSkeleton />
      <ReviewDetailCountSectionSkeleton />
      <ReviewItemListSkeleton />
    </div>
  );
}

export function ReviewRatingSkeleton() {
  return (
    <div className={styles.rating}>
      <div className={styles.ratingSummary}>
        <div className={styles.ratingScore} />
        <div className={styles.starRow}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={styles.star} />
          ))}
        </div>
      </div>

      <div className={styles.distribution}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className={styles.distributionRow}>
            <div className={styles.distributionLabel} />
            <div className={styles.distributionBar} />
            <div className={styles.distributionCount} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewDetailCountSectionSkeleton() {
  return (
    <>
      <div className={styles.countHeader}>
        <div className={styles.countTitle} />
      </div>
      <div className={styles.filterRow}>
        <div className={styles.filterBone} />
      </div>
    </>
  );
}

export function ReviewItemListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <ReviewItemSkeleton key={i} />
      ))}
    </>
  );
}

function ReviewItemSkeleton() {
  return (
    <div className={styles.item}>
      <div className={styles.profileRow}>
        <div className={styles.avatar} />
        <div className={styles.nickname} />
      </div>

      <div className={styles.body}>
        <div className={styles.bodyHeader}>
          <div className={styles.stars}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={styles.itemStar} />
            ))}
          </div>
          <div className={styles.date} />
        </div>
        <div className={styles.lines}>
          <div className={styles.lineFull} />
          <div className={styles.lineShort} />
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.footerBone} />
      </div>
    </div>
  );
}
