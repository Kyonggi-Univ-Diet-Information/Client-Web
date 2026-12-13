import * as styles from './UserPageSkeleton.css';

export default function UserPageSkeleton() {
  return (
    <div className={styles.container}>
      <div className={styles.profile}>
        <div className={styles.profileName} />
        <div className={styles.profileEmail} />
      </div>

      <div className={styles.stats}>
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className={styles.stat}>
            <div className={styles.statLabel} />
            <div className={styles.statCount} />
          </div>
        ))}
      </div>

      <div className={styles.menu}>
        <div className={styles.menuTitle} />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={styles.menuRow}>
            <div className={styles.menuLabel} />
            <div className={styles.menuIcon} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function UserReviewPageSkeleton({ count = 4 }: { count?: number }) {
  return (
    <>
      <div className={styles.listHeader}>
        <div className={styles.listTitle} />
        <div className={styles.listDescription} />
      </div>

      <div className={styles.reviewList}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={styles.reviewCard}>
            <div className={styles.row}>
              <div className={styles.reviewName} />
              <div className={styles.reviewDate} />
            </div>
            <div className={styles.reviewMeta}>
              <div className={styles.reviewBadge} />
              <div className={styles.reviewMetaText} />
            </div>
            <div className={styles.reviewLines}>
              <div className={styles.reviewLineFull} />
              <div className={styles.reviewLineShort} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export function UserFavReviewPageSkeleton({ count = 4 }: { count?: number }) {
  return (
    <>
      <div className={styles.listHeader}>
        <div className={styles.listTitle} />
        <div className={styles.listDescription} />
      </div>

      <div className={styles.favList}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className={styles.favCard}>
            <div className={styles.favProfile}>
              <div className={styles.favAvatar} />
              <div className={styles.favNickname} />
            </div>
            <div className={styles.favBody}>
              <div className={styles.row}>
                <div className={styles.favStars}>
                  {Array.from({ length: 5 }).map((_, j) => (
                    <div key={j} className={styles.favStar} />
                  ))}
                </div>
                <div className={styles.favDate} />
              </div>
              <div className={styles.favLines}>
                <div className={styles.favLineFull} />
                <div className={styles.favLineShort} />
              </div>
            </div>
            <div className={styles.favFooter}>
              <div className={styles.favFooterBone} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
