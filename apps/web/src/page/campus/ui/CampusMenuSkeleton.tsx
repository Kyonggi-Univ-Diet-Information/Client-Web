import * as styles from './CampusMenuSkeleton.css';

export default function CampusMenuSkeleton({ count = 6 }: { count?: number }) {
  return (
    <>
      <div className={styles.chipRow}>
        {[48, 36, 52, 40, 44].map((w, i) => (
          <div key={i} className={styles.chip} style={{ width: w }} />
        ))}
      </div>

      <div className={styles.listHeader}>
        <div className={styles.headerBoneWide} />
        <div className={styles.headerBoneNarrow} />
      </div>

      <div className={styles.list}>
        {Array.from({ length: count }).map((_, i) => (
          <CampusMenuCardSkeleton key={i} />
        ))}
      </div>
    </>
  );
}

function CampusMenuCardSkeleton() {
  return (
    <div className={styles.card}>
      <div className={styles.cardImage} />
      <div className={styles.cardBody}>
        <div className={styles.cardTitleGroup}>
          <div className={styles.cardTitle} />
          <div className={styles.cardPrice} />
        </div>
        <div className={styles.cardMeta} />
      </div>
    </div>
  );
}
