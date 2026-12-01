import { Skeleton } from '@kiryong/design-system';

export default function SearchSkeleton() {
  return (
    <div className='md:px-gutter flex gap-3 border-t border-grey-100 px-4 py-3.5'>
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <Skeleton className='size-[116px] rounded-lg' />
      <div className='flex flex-col gap-1.5 px-1'>
        <Skeleton className='h-5 w-28' />
        <Skeleton className='h-4 w-20' />
        <Skeleton className='h-6 w-16' />
      </div>
    </div>
  );
}
