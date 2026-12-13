import Link from 'next/link';

import { cn } from '@/shared/lib';

export interface CampusFoodCourt {
  href: string;
  title: string;
  location: string;
  operatingHours: string;
  orderDeadline: string;
}

export default function CampusFoodCourtCard({
  href,
  location,
  operatingHours,
  orderDeadline,
  viewMenuText,
  className,
}: CampusFoodCourt & {
  viewMenuText: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line tailwindcss/no-arbitrary-value
    <div className={cn('flex flex-col gap-[5px] rounded-[16px] bg-white px-5 py-2.5', className)}>
      <div className='flex items-center justify-between py-1'>
        <h3 className='text-grey-900 text-lg font-semibold'>{location}</h3>
        <Link
          href={href}
          // eslint-disable-next-line tailwindcss/no-arbitrary-value
          className='rounded-full bg-[#f3f4f6] px-2.5 py-1.5 text-[13px] font-medium text-[#555]'
        >
          {viewMenuText}
        </Link>
      </div>
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='grid grid-cols-2 divide-x divide-[#efefef] border-t border-[#efefef] pt-4 pb-5'>
        <div className='flex flex-col gap-2'>
          {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
          <span className='text-sm text-[#767676]'>평일 운영</span>
          {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
          <span className='text-grey-900 text-[20px] font-semibold'>
            {operatingHours}
          </span>
        </div>
        <div className='flex flex-col gap-2 pl-4'>
          {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
          <span className='text-sm text-[#767676]'>주문 마감</span>
          {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
          <span className='text-grey-900 text-[20px] font-semibold'>
            {orderDeadline}
          </span>
        </div>
      </div>
    </div>
  );
}
