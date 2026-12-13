import { fetchCampusMenuHasSet } from '@/features/campus/api/fetchCampusMenuHasSet';

import type { CampusSetMenu } from '@/entities/campus/api/api.type';

import { CampusFoodCourt } from '@/shared/api';

import * as styles from './CampusMenuSet.css';

export default async function CampusMenuSet({
  type,
  baseFoodId,
}: {
  type: CampusFoodCourt;
  baseFoodId: number;
}) {
  const setMenus = await fetchCampusMenuHasSet(type, baseFoodId).catch(
    () => [],
  );

  if (setMenus.length === 0) return null;

  const description = (setMenu: CampusSetMenu) =>
    setMenu.name.includes('세트')
      ? '단품 + 감자튀김 + 탄산음료'
      : '단품 + 탄산음료';

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>연관 세트 메뉴</h3>
      <div className={styles.list}>
        {setMenus.map(setMenu => (
          <div className={styles.card} key={setMenu.id}>
            <p className={styles.name}>{setMenu.name}</p>
            <p className={styles.description}>{description(setMenu)}</p>
            <p className={styles.price}>{setMenu.price.toLocaleString()}원</p>
          </div>
        ))}
      </div>
    </div>
  );
}
