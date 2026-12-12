import { Section } from '@kiryong/design-system';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import { fetchTopMenu } from '@/features/campus/api/fetchTopMenu';

import type { CampusTopMenu } from '@/entities/campus/api/api.type';

import { FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';

import CampusMenuImage from './CampusMenuImage';

export default async function CampusTopMenu() {
  const topMenus = await fetchTopMenu();

  if (topMenus.length === 0) {
    return (
      <Section>
        <Section.Header title='리뷰 가장 많은 메뉴' />
        <div className='flex flex-col items-center gap-2 py-10 text-grey-400'>
          <span className='font-tossFace text-3xl'>😶</span>
          <p className='text-sm font-medium'>아직 리뷰가 없어요</p>
        </div>
      </Section>
    );
  }

  const top3 = topMenus.slice(0, 3);

  return (
    <Section>
      <Section.Header title='리뷰 가장 많은 메뉴' />
      <div className='flex flex-col'>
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
    <Link
      href={href}
      prefetch
      className='flex items-center gap-2 transition-colors hover:bg-grey-50 active:bg-grey-50'
    >
      <CampusMenuImage
        menuId={menu.id}
        foodCourt={menu.restaurantType}
        className='size-12 shrink-0 rounded'
        sizes='48px'
      />
      <div className='flex flex-1 items-center justify-between overflow-hidden border-b border-grey-100 py-2.5'>
        <div className='flex min-w-0 flex-1 items-center gap-2.5'>
          <span className='w-4 shrink-0 text-center text-base font-bold text-grey-900'>
            {rank}
          </span>
          <div className='flex min-w-0 flex-1 flex-col gap-px'>
            <span className='truncate text-base font-medium text-grey-900'>
              {menu.name}
            </span>
            <span className='text-xs text-grey-400'>
              {foodCourtName} · {menu.reviewCount}개 리뷰
            </span>
          </div>
        </div>
        <ChevronRight className='size-6 shrink-0 text-grey-400' />
      </div>
    </Link>
  );
}
