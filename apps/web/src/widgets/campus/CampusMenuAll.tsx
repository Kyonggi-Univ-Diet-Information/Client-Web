import { AnimatedCard, Card } from '@kiryong/design-system';

import { fetchCampusMenu } from '@/features/campus/api/fetchCampusMenu';

import { FOOD_COURT_ID } from '@/shared/api';
import {
  CAMPUS_RESTAURANT,
  CAMPUS_RESTAURANT_NAME,
  RESTAURANT_ID_BY_NAME,
} from '@/shared/constants/campus/restaurant';

import * as styles from './CampusMenuAll.css';

export default async function CampusMenuAll() {
  const campusMenu = await fetchCampusMenu();
  const defaultFoodCourtId = FOOD_COURT_ID.KYONGSUL;

  return (
    <>
      {CAMPUS_RESTAURANT_NAME.map((restaurant, index) => (
        <AnimatedCard key={restaurant} index={index}>
          <Card
            className={styles.card}
            href={`/campus/${defaultFoodCourtId}/${RESTAURANT_ID_BY_NAME[restaurant]}`}
          >
            <p className={styles.title}>
              <span>{CAMPUS_RESTAURANT[restaurant]}</span>
            </p>
            <Card.Content>
              {campusMenu[restaurant].slice(0, 8).map(menu => (
                <p className={styles.menuRow} key={menu.id}>
                  <span className={styles.menuName}>{menu.name}</span>
                  <span className={styles.menuPrice}>{menu.price}원</span>
                </p>
              ))}
            </Card.Content>
          </Card>
        </AnimatedCard>
      ))}
    </>
  );
}
