import * as styles from './ReviewPageSkeleton.css';

export default function ReviewPageSkeleton() {
  return (
    <div className={styles.container}>
      <div className={styles.hero} />

      <div className={styles.info}>
        <div className={styles.row}>
          <div className={styles.name} />
          <div className={styles.stars}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={styles.star} />
            ))}
          </div>
        </div>
        <div className={styles.row}>
          <div className={styles.breadcrumb} />
          <div className={styles.rating} />
        </div>
        <div className={styles.price} />
      </div>

      <div className={styles.divider} />

      <ReviewCountSectionSkeleton />
    </div>
  );
}

export function ReviewCountSectionSkeleton() {
  return (
    <div className={styles.countSection}>
      <div className={styles.countGroup}>
        <div className={styles.countIcon} />
        <div className={styles.countText} />
      </div>
      <div className={styles.countChevron} />
    </div>
  );
}

export function CampusMenuSetSkeleton() {
  return (
    <div className={styles.menuSet}>
      <div className={styles.menuSetTitle} />
      <div className={styles.menuSetList}>
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className={styles.menuSetCard}>
            <div className={styles.menuSetName} />
            <div className={styles.menuSetDescription} />
            <div className={styles.menuSetFooter}>
              <div className={styles.menuSetButton} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewPreviewCarouselSkeleton() {
  return (
    <div className={styles.carousel}>
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className={styles.carouselCard}>
          <div className={styles.carouselBody}>
            <div className={styles.carouselHeader}>
              <div className={styles.carouselProfile}>
                <div className={styles.carouselNickname} />
                <div className={styles.carouselDate} />
              </div>
              <div className={styles.carouselRating} />
            </div>
            <div className={styles.carouselContent}>
              <div className={styles.carouselTitle} />
              <div className={styles.carouselLines}>
                <div className={styles.carouselLineFull} />
                <div className={styles.carouselLineShort} />
              </div>
            </div>
            <div className={styles.chipRow}>
              <div className={styles.chip} />
              <div className={styles.chip} />
              <div className={styles.chip} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
