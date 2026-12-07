export default function ReviewHomePageSkeleton() {
  return (
    <div className='md:px-gutter grid grid-cols-1 gap-6 px-4 lg:grid-cols-2'>
      <CampusTopMenuSkeleton />
      <div className='bg-grey-100 relative left-1/2 h-1.5 w-screen -translate-x-1/2 lg:hidden' />
      <RecentReviewSkeleton />
    </div>
  );
}

function CampusTopMenuSkeleton() {
  return (
    <div className='flex animate-pulse flex-col gap-4 rounded-xl border border-grey-100 p-4'>
      <div className='mb-1 flex items-end gap-2 pb-4'>
        {[48, 64, 48].map((h, i) => (
          <div
            key={i}
            className='flex-1 rounded-xl bg-grey-100'
            style={{ height: h }}
          />
        ))}
      </div>
      <div className='w-full space-y-1.5'>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className='h-10 w-full rounded-lg bg-grey-100' />
        ))}
      </div>
    </div>
  );
}

function RecentReviewSkeleton() {
  return (
    <div className='flex animate-pulse flex-col gap-3 rounded-xl border border-grey-100 p-4'>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className='flex flex-col gap-2'>
          <div className='flex items-center justify-between'>
            <div className='h-4 w-24 rounded-md bg-grey-100' />
            <div className='h-4 w-16 rounded-md bg-grey-100' />
          </div>
          <div className='h-4 w-full rounded-md bg-grey-100' />
          <div className='h-4 w-3/4 rounded-md bg-grey-100' />
        </div>
      ))}
    </div>
  );
}
