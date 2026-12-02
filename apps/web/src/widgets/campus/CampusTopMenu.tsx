import { Card, Section } from '@kiryong/design-system';

import { fetchTopMenu } from '@/features/campus/api/fetchTopMenu';

import type { CampusTopMenu } from '@/entities/campus/api/api.type';

import { FOOD_COURT_ID, FOOD_COURT_NAME } from '@/shared/api';
import { cn } from '@/shared/lib/string';

export default async function CampusTopMenu() {
  const topMenus = await fetchTopMenu();

  if (topMenus.length === 0) {
    return (
      <Section>
        <div className='flex flex-col items-center gap-2 py-10 text-grey-400'>
          <span className='font-tossFace text-3xl'>😶</span>
          <p className='text-sm font-medium'>아직 리뷰가 없어요</p>
        </div>
      </Section>
    );
  }

  const podium = topMenus.slice(0, 3);
  const rest = topMenus.slice(3);

  return (
    <Section>
      {/* 포디엄: 2위-1위-3위 순서 */}
      <div className='mb-1 flex items-end gap-2 pb-4'>
        {([1, 0, 2] as const).map((menuIdx) => {
          const menu = podium[menuIdx];
          if (!menu) return null;
          const rank = menuIdx + 1;
          const isFirst = rank === 1;

          return (
            <PodiumCard
              key={menu.id}
              menu={menu}
              rank={rank}
              isFirst={isFirst}
            />
          );
        })}
      </div>

      {rest.length > 0 && (
        <div className='w-full space-y-1.5'>
          {rest.map((menu, i) => (
            <RankListCard key={menu.id} menu={menu} rank={i + 4} />
          ))}
        </div>
      )}
    </Section>
  );
}

function PodiumCard({
  menu,
  rank,
  isFirst,
}: {
  menu: CampusTopMenu;
  rank: number;
  isFirst: boolean;
}) {
  const foodCourtName = FOOD_COURT_NAME[menu.restaurantType];
  const href = `/review/${FOOD_COURT_ID[menu.restaurantType]}/${menu.id}`;

  return (
    <div className='relative min-w-0 flex-1'>
      <Card
        href={href}
        className={cn(
          'min-w-0 rounded-xl px-3 pb-6',
          isFirst ? 'border-primary-200 pt-6' : 'border-grey-100 pt-4',
        )}
      >
        <div className='flex flex-col items-center gap-2'>
          <div className='flex items-center gap-1'>
            <span className='font-tossFace text-sm'>💬</span>
            <span className='text-sm font-semibold'>{menu.reviewCount}개</span>
          </div>
          <span className='rounded-full bg-grey-100 px-2 py-0.5 text-xs font-medium text-grey-600'>
            {foodCourtName}
          </span>
          <span className='text-center text-sm font-semibold leading-tight text-grey-900'>
            {menu.name}
          </span>
        </div>
      </Card>
      <span
        className={cn(
          'absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full px-2 text-xs font-bold',
          isFirst ? 'bg-primary-500 text-white' : 'bg-grey-200 text-grey-600',
        )}
      >
        {rank}
      </span>
    </div>
  );
}

function RankListCard({ menu, rank }: { menu: CampusTopMenu; rank: number }) {
  const foodCourtName = FOOD_COURT_NAME[menu.restaurantType];
  const href = `/review/${FOOD_COURT_ID[menu.restaurantType]}/${menu.id}`;

  return (
    <Card
      href={href}
      className='border-grey-100 bg-white py-2 hover:bg-grey-50 active:bg-grey-50'
    >
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='grid grid-cols-[1.25rem_1fr_auto] items-center gap-2'>
        <span className='text-center text-sm font-bold text-grey-400'>{rank}</span>
        <div className='flex min-w-0 items-center gap-1.5 text-base font-semibold text-grey-900'>
          <span className='shrink-0 rounded-full bg-grey-100 px-2 py-0.5 text-xs font-medium text-grey-600'>
            {foodCourtName}
          </span>
          <span className='truncate'>{menu.name}</span>
        </div>
        <div className='flex items-center gap-0.5 text-grey-500'>
          <span className='font-tossFace text-sm'>💬</span>
          <span className='text-sm font-medium'>{menu.reviewCount}</span>
        </div>
      </div>
    </Card>
  );
}
