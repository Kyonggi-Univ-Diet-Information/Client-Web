import CampusFoodCourtCard, {
  type CampusFoodCourt,
} from './CampusFoodCourtCard';
import * as styles from './CampusFoodCourtGrid.css';

export default function CampusFoodCourtGrid({
  campusFoodCourts,
}: {
  campusFoodCourts: CampusFoodCourt[];
}) {
  return (
    <div className={styles.grid}>
      {campusFoodCourts.map(campusFoodCourt => (
        <div key={campusFoodCourt.href} className={styles.item}>
          <span className={styles.title}>{campusFoodCourt.title}</span>

          <CampusFoodCourtCard
            {...campusFoodCourt}
            viewMenuText='메뉴보기'
            className={styles.card}
          />
        </div>
      ))}
    </div>
  );
}
