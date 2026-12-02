export default function ReviewDetailPageSkeleton() {
  return (
    <div className='flex flex-col pb-28'>
      <ReviewRatingSkeleton />
      <ReviewDetailCountSectionSkeleton />
      <ReviewItemListSkeleton />
    </div>
  );
}

export function ReviewRatingSkeleton() {
  return (
    <div className='md:px-gutter flex animate-pulse items-end gap-8 bg-white pr-10 pb-4 pl-8'>
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='flex h-full w-[72px] flex-col items-center justify-center gap-1.5'>
        {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
        <div className='h-[38px] w-14 rounded-md bg-grey-100' />
        <div className='flex items-center gap-0.5'>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className='size-4 rounded-sm bg-grey-100' />
          ))}
        </div>
      </div>

      <div className='flex flex-1 flex-col gap-1'>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className='flex items-center gap-2'>
            <div className='h-4 w-6 shrink-0 rounded-md bg-grey-100' />
            <div className='h-1 flex-1 rounded-full bg-grey-100' />
            <div className='h-4 w-4 shrink-0 rounded-md bg-grey-100' />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewDetailCountSectionSkeleton() {
  return (
    <>
      <div className='md:px-gutter animate-pulse border-t-6 border-grey-100 px-4 py-4'>
        <div className='h-7 w-28 rounded-md bg-grey-100' />
      </div>
      <div className='md:px-gutter flex animate-pulse justify-end px-4 py-2'>
        <div className='h-5 w-16 rounded-md bg-grey-100' />
      </div>
    </>
  );
}

export function ReviewItemListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <ReviewItemSkeleton key={i} />
      ))}
    </>
  );
}

function ReviewItemSkeleton() {
  return (
    <div className='md:px-gutter flex animate-pulse flex-col gap-3 border-t border-grey-100 px-4 py-5'>
      <div className='flex items-center gap-2'>
        <div className='size-9 shrink-0 rounded-full bg-grey-100' />
        <div className='h-4 w-16 rounded-md bg-grey-100' />
      </div>

      <div className='flex flex-col gap-2'>
        <div className='flex items-center justify-between'>
          <div className='flex gap-0.5'>
            {Array.from({ length: 5 }).map((_, i) => (
              // eslint-disable-next-line tailwindcss/no-arbitrary-value
              <div key={i} className='size-[18px] rounded-sm bg-grey-100' />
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
  );
}
