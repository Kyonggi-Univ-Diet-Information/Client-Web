import { AnimatedCard, Section } from '@kiryong/design-system';

import DormSection from '@/widgets/dorm/DormSection';
import { PageContainer } from '@/widgets/layout';

import { fetchDormMenu } from '@/features/dorm/api/fetchDormMenu';

import { FOOD_COURT_ID } from '@/shared/api';
import { RESTAURANT_ID_BY_NAME } from '@/shared/constants/campus/restaurant';
import { GoogleAdSlot } from '@/shared/ui';

import CampusFoodCourtGrid from './CampusFoodCourtGrid';
import CampusFoodCourtSwitcher from './CampusFoodCourtSwitcher';
import ReviewCallout from './ReviewCallout';

export default async function HomePage() {
  const dormMenu = await fetchDormMenu().catch(() => null);
  const CampusFoodCourts = [
    {
      href: `/campus/${FOOD_COURT_ID.KYONGSUL}/${RESTAURANT_ID_BY_NAME.MANKWON}`,
      title: '경슐랭',
      location: '제1복지관 지하 1층',
      operatingHours: '10:30-19:00',
      orderDeadline: '18:30',
    },
    {
      href: `/campus/${FOOD_COURT_ID.E_SQUARE}`,
      title: '이스퀘어',
      location: '4강의동 옆',
      operatingHours: '07:30-20:30',
      orderDeadline: '19:30',
    },
    {
      href: `/campus/${FOOD_COURT_ID.SALLY_BOX}`,
      title: '샐리박스',
      location: '교수연구동(학생회관 앞) 5층',
      operatingHours: '08:30-19:30',
      orderDeadline: '19:00',
    },
  ];

  return (
    <PageContainer className='bg-grey-100 gap-0 p-0 lg:px-0'>
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='lg:px-gutter lg:pt-safe-6rem flex flex-1 flex-col lg:mx-auto lg:grid lg:w-full lg:max-w-[1180px] lg:grid-cols-3 lg:content-start lg:gap-x-4 lg:gap-y-6 lg:pb-16'>
        <Section className='md:px-gutter pt-safe-5rem px-4 lg:col-span-3 lg:p-0'>
          <div className='lg:hidden'>
            <CampusFoodCourtSwitcher campusFoodCourts={CampusFoodCourts} />
          </div>
          <div className='hidden lg:flex lg:flex-col lg:gap-3'>
            <h2 className='tracking-tight-5 text-grey-900 px-1 text-lg leading-26 font-semibold'>
              교내 식당
            </h2>
            <CampusFoodCourtGrid campusFoodCourts={CampusFoodCourts} />
          </div>
        </Section>
        <Section className='md:px-gutter lg:top-safe-5rem px-4 py-2 lg:sticky lg:col-start-3 lg:row-start-2 lg:p-0'>
          <ReviewLinkButton />
          <GoogleAdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_HOME_SLOT_ID} />
        </Section>
        <div className='pb-safe-5rem bg-grey-100 flex flex-1 flex-col px-4 lg:col-span-2 lg:col-start-1 lg:row-start-2 lg:overflow-hidden lg:rounded-2xl lg:bg-white lg:p-0 lg:pb-6'>
          <div className='overflow-hidden rounded-2xl bg-white lg:rounded-none'>
            {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
            <header className='px-5 pt-[18px] pb-3.5'>
              <h2 className='tracking-tight-5 text-grey-900 text-lg leading-26 font-semibold'>
                이번주 기숙사 메뉴
              </h2>
            </header>
            <DormSection dormMenu={dormMenu} className='lg:px-6' />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

function ReviewLinkButton() {
  const campusHref = `/campus/${FOOD_COURT_ID.KYONGSUL}/${RESTAURANT_ID_BY_NAME.MANKWON}`;

  return (
    <ReviewCallout campusHref={campusHref}>
      <AnimatedCard index={0} animationType='spring'>
        <div className='flex items-center gap-3'>
          <div className='bg-grey-50 flex size-10 shrink-0 items-center justify-center rounded-lg'>
            {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
            <ChatIcon className='text-primary-500 size-[26px]' />
          </div>
          <div className='flex flex-col'>
            <span className='text-grey-900 text-base font-semibold'>
              식사 후기 남기기
            </span>
            <span className='text-body-sm text-grey-600'>
              최근 본 메뉴에서 골라보세요
            </span>
          </div>
        </div>
      </AnimatedCard>
    </ReviewCallout>
  );
}

function ChatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox='0 0 22 20' fill='none' className={className}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M9.75 0H11.9167C17.3014 0 21.6667 4.36522 21.6667 9.75C21.6667 15.1348 17.3014 19.5 11.9167 19.5H4.33333C1.9401 19.5 0 17.5599 0 15.1667V9.75C0 4.36522 4.36522 0 9.75 0ZM10.8333 10.8333C11.4316 10.8333 11.9167 10.3483 11.9167 9.75C11.9167 9.15169 11.4316 8.66667 10.8333 8.66667C10.235 8.66667 9.75 9.15169 9.75 9.75C9.75 10.3483 10.235 10.8333 10.8333 10.8333ZM16.25 9.75C16.25 10.3483 15.765 10.8333 15.1667 10.8333C14.5684 10.8333 14.0833 10.3483 14.0833 9.75C14.0833 9.15169 14.5684 8.66667 15.1667 8.66667C15.765 8.66667 16.25 9.15169 16.25 9.75ZM6.5 10.8333C7.09831 10.8333 7.58333 10.3483 7.58333 9.75C7.58333 9.15169 7.09831 8.66667 6.5 8.66667C5.90169 8.66667 5.41667 9.15169 5.41667 9.75C5.41667 10.3483 5.90169 10.8333 6.5 10.8333Z'
        fill='currentColor'
      />
    </svg>
  );
}
