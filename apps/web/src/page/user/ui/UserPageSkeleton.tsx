export default function UserPageSkeleton() {
  return (
    <div className='flex flex-col pt-2.5'>
      <div className='flex animate-pulse flex-col items-end gap-3 bg-white pt-2.5 pr-5 pb-5'>
        <div className='h-7 w-24 rounded-md bg-grey-100' />
        <div className='h-5 w-40 rounded-md bg-grey-100' />
      </div>

      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='md:px-gutter flex animate-pulse gap-2.5 border-t border-grey-200 bg-white px-5 pt-[18px] pb-6'>
        {Array.from({ length: 2 }).map((_, i) => (
          // eslint-disable-next-line tailwindcss/no-arbitrary-value
          <div key={i} className='flex w-[110px] flex-col gap-0.5'>
            <div className='h-4 w-16 rounded-md bg-grey-100' />
            <div className='mt-1 h-12 w-10 rounded-md bg-grey-100' />
          </div>
        ))}
      </div>

      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='md:mx-gutter mx-4 mt-3.5 flex animate-pulse flex-col rounded-[14px] bg-white py-2'>
        <div className='h-5 w-16 rounded-md bg-grey-100 px-3.5 py-1.5 mx-3.5 my-1.5' />
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className='flex items-center justify-between px-3.5 py-2.5'
          >
            <div className='h-5 w-24 rounded-md bg-grey-100' />
            <div className='size-5 rounded-md bg-grey-100' />
          </div>
        ))}
      </div>
    </div>
  );
}

export function UserReviewPageSkeleton({ count = 4 }: { count?: number }) {
  return (
    <>
      <div className='md:px-gutter flex animate-pulse flex-col gap-1 px-4'>
        <div className='h-7 w-28 rounded-md bg-grey-100' />
        <div className='h-4 w-48 rounded-md bg-grey-100' />
      </div>

      <div className='md:px-gutter flex flex-col gap-2 px-4 pt-2'>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className='flex animate-pulse flex-col gap-1.5 rounded-xl border border-grey-100 px-4 py-3'
          >
            <div className='flex items-center justify-between'>
              <div className='h-5 w-24 rounded-md bg-grey-100' />
              <div className='h-4 w-16 rounded-md bg-grey-100' />
            </div>
            <div className='flex items-center gap-1.5'>
              <div className='h-5 w-10 rounded-full bg-grey-100' />
              <div className='h-5 w-28 rounded-md bg-grey-100' />
            </div>
            <div className='flex flex-col gap-1 pt-0.5'>
              <div className='h-4 w-full rounded-md bg-grey-100' />
              <div className='h-4 w-4/5 rounded-md bg-grey-100' />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export function UserFavReviewPageSkeleton({ count = 4 }: { count?: number }) {
  return (
    <>
      <div className='md:px-gutter flex animate-pulse flex-col gap-1 px-4'>
        <div className='h-7 w-28 rounded-md bg-grey-100' />
        <div className='h-4 w-48 rounded-md bg-grey-100' />
      </div>

      <div className='flex flex-col gap-2 pt-2'>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className='md:px-gutter flex animate-pulse flex-col gap-3 border-t border-grey-100 px-4 py-5'
          >
            <div className='flex items-center gap-2'>
              <div className='size-9 shrink-0 rounded-full bg-grey-100' />
              <div className='h-4 w-16 rounded-md bg-grey-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <div className='flex items-center justify-between'>
                <div className='flex gap-0.5'>
                  {Array.from({ length: 5 }).map((_, j) => (
                    // eslint-disable-next-line tailwindcss/no-arbitrary-value
                    <div key={j} className='size-[18px] rounded-sm bg-grey-100' />
                  ))}
                </div>
                <div className='h-4 w-16 rounded-md bg-grey-100' />
              </div>
              <div className='flex flex-col gap-1 pt-1'>
                {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
                <div className='h-[21px] w-full rounded-md bg-grey-100' />
                {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
                <div className='h-[21px] w-4/5 rounded-md bg-grey-100' />
              </div>
            </div>
            <div className='flex justify-end'>
              <div className='h-6 w-14 rounded-md bg-grey-100' />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
