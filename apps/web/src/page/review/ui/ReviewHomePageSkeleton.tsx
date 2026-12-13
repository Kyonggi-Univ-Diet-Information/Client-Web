import * as styles from './ReviewHomePageSkeleton.css';

export default function ReviewHomePageSkeleton() {
  return (
    <div className={styles.grid}>
      <CampusTopMenuSkeleton />
      <div className={styles.divider} />
      <RecentReviewSkeleton />
    </div>
  );
}

function CampusTopMenuSkeleton() {
  return (
    <div className={styles.section}>
      <div className={styles.topMenuTitle} />
      <div className={styles.topMenuList}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className={styles.topMenuItem} />
        ))}
      </div>
    </div>
  );
}

function RecentReviewSkeleton() {
  return (
    <div className={styles.section}>
      <div className={styles.recentTitle} />
      <div className={styles.recentList}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className={styles.recentCard}>
            <div className={styles.recentCardTitle} />
            <div className={styles.recentCardText} />
            <div className={styles.chipRow}>
              <div className={styles.chipWide} />
              <div className={styles.chipNarrow} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
