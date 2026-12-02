export default function CampusMenuSkeleton({ count = 6 }: { count?: number }) {
  return (
    <>
      <div className='scrollbar-hide flex gap-2 overflow-x-hidden border-b border-grey-100 px-4 py-2'>
        {[48, 36, 52, 40, 44].map((w, i) => (
          <div
            key={i}
            className='h-8 shrink-0 animate-pulse rounded-full bg-grey-100'
            style={{ width: w }}
          />
        ))}
      </div>

      <div className='md:px-gutter flex animate-pulse items-center justify-between px-4 py-2'>
        <div className='h-4 w-16 rounded-md bg-grey-100' />
        <div className='h-4 w-10 rounded-md bg-grey-100' />
      </div>

      <div className='flex flex-col md:grid md:grid-cols-2 md:gap-4'>
        {Array.from({ length: count }).map((_, i) => (
          <CampusMenuCardSkeleton key={i} />
        ))}
      </div>
    </>
  );
}

function CampusMenuCardSkeleton() {
  return (
    <div className='md:px-gutter flex animate-pulse gap-3 border-t border-grey-100 px-4 py-3.5'>
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='size-[116px] shrink-0 rounded-lg bg-grey-100' />
      <div className='flex flex-col gap-1.5 px-1'>
        <div className='flex flex-col gap-1'>
          <div className='h-5 w-32 rounded-md bg-grey-100' />
          <div className='h-6 w-20 rounded-md bg-grey-100' />
        </div>
        <div className='h-4 w-24 rounded-md bg-grey-100' />
      </div>
    </div>
  );
}
