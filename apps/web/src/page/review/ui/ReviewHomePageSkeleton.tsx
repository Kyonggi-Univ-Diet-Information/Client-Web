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
    <div className='flex animate-pulse flex-col gap-4'>
      <div className='h-7 w-36 rounded-md bg-grey-100' />
      <div className='w-full space-y-1.5'>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className='h-14 w-full rounded-lg bg-grey-100' />
        ))}
      </div>
    </div>
  );
}

function RecentReviewSkeleton() {
  return (
    <div className='flex animate-pulse flex-col gap-4'>
      <div className='h-7 w-24 rounded-md bg-grey-100' />
      <div className='flex flex-col gap-2.5'>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className='flex flex-col gap-3 rounded-2xl border border-grey-100 p-4'>
            <div className='h-5 w-32 rounded-md bg-grey-100' />
            <div className='h-4 w-48 rounded-md bg-grey-100' />
            <div className='flex gap-1.5'>
              <div className='h-7 w-20 rounded-full bg-grey-100' />
              <div className='h-7 w-16 rounded-full bg-grey-100' />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
