import { Section } from '@kiryong/design-system';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import type { CampusTopMenu } from '@/entities/campus/api/api.type';
import { fetchTopMenu } from '@/entities/campus/api/fetchTopMenu';
import CampusMenuImage from '@/entities/campus/ui/CampusMenuImage';

import { FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';

import * as styles from './index.css';

export default async function CampusTopMenu() {
  const topMenus = await fetchTopMenu();

  if (topMenus.length === 0) {
    return (
      <Section>
        <Section.Header title='리뷰 가장 많은 메뉴' />
        <div className={styles.empty}>
          <span className={styles.emptyEmoji}>😶</span>
          <p className={styles.emptyText}>아직 리뷰가 없어요</p>
        </div>
      </Section>
    );
  }

  const top3 = topMenus.slice(0, 3);

  return (
    <Section>
      <Section.Header title='리뷰 가장 많은 메뉴' />
      <div className={styles.list}>
        {top3.map((menu, i) => (
          <RankListCard key={menu.id} menu={menu} rank={i + 1} />
        ))}
      </div>
    </Section>
  );
}

function RankListCard({ menu, rank }: { menu: CampusTopMenu; rank: number }) {
  const foodCourtName = FOOD_COURT_NAME[menu.restaurantType];
  const href = `/review/${FOOD_COURT_ID[menu.restaurantType]}/${menu.id}`;

  return (
    <Link href={href} prefetch className={styles.card}>
      <CampusMenuImage
        menuId={menu.id}
        foodCourt={menu.restaurantType}
        className={styles.image}
        sizes='48px'
      />
      <div className={styles.body}>
        <div className={styles.main}>
          <span className={styles.rank}>{rank}</span>
          <div className={styles.text}>
            <span className={styles.name}>{menu.name}</span>
            <span className={styles.meta}>
              {foodCourtName} · {menu.reviewCount}개 리뷰
            </span>
          </div>
        </div>
        <ChevronRight className={styles.chevron} />
      </div>
    </Link>
  );
}
