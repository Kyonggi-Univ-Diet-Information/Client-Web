export default function ReviewPageSkeleton() {
  return (
    <div className='flex animate-pulse flex-col pb-10'>
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <div className='h-[380px] w-full bg-grey-100' />

      <div className='md:px-gutter flex flex-col gap-2 px-4 pt-5'>
        <div className='flex items-center justify-between'>
          <div className='h-6 w-40 rounded-md bg-grey-100' />
          <div className='flex gap-0.5'>
            {Array.from({ length: 5 }).map((_, i) => (
              // eslint-disable-next-line tailwindcss/no-arbitrary-value
              <div key={i} className='size-[18px] rounded-sm bg-grey-100' />
            ))}
          </div>
        </div>
        <div className='flex items-center justify-between'>
          <div className='h-4 w-32 rounded-md bg-grey-100' />
          <div className='h-4 w-12 rounded-md bg-grey-100' />
        </div>
        <div className='h-8 w-28 rounded-md bg-grey-100' />
      </div>

      <div className='border-grey-100 mt-5 border-t-6' />

      <ReviewCountSectionSkeleton />
    </div>
  );
}

export function ReviewCountSectionSkeleton() {
  return (
    <div className='md:px-gutter mt-2 flex animate-pulse items-center justify-between px-4 py-2'>
      <div className='flex items-center gap-2'>
        <div className='size-6 rounded-full bg-grey-100' />
        <div className='h-6 w-36 rounded-md bg-grey-100' />
      </div>
      <div className='size-5 rounded-md bg-grey-100' />
    </div>
  );
}

export function CampusMenuSetSkeleton() {
  return (
    <div className='md:px-gutter border-grey-100 flex animate-pulse flex-col border-t-6 px-4 pt-4'>
      <div className='mb-4 h-6 w-24 rounded-md bg-grey-100' />
      <div className='flex flex-col gap-2.5'>
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className='flex flex-col gap-1.5 rounded-[8px] border border-grey-100 p-4'
          >
            <div className='h-5 w-40 rounded-md bg-grey-100' />
            <div className='h-4 w-32 rounded-md bg-grey-100' />
            <div className='flex justify-end'>
              <div className='h-7 w-20 rounded-md bg-grey-100' />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewPreviewCarouselSkeleton() {
  return (
    <div className='scrollbar-hide md:px-gutter flex gap-2.5 overflow-x-hidden px-4 pt-2.5 pb-9'>
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          // eslint-disable-next-line tailwindcss/no-arbitrary-value
          className='flex w-[293px] shrink-0 animate-pulse flex-col gap-[25px] rounded-lg border border-grey-100 bg-white px-5 pt-5 pb-11'
        >
          <div className='flex flex-col gap-2.5'>
            <div className='flex items-center justify-between gap-6'>
              <div className='flex flex-col gap-0.5'>
                {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
                <div className='h-[19px] w-12 rounded-md bg-grey-100' />
                {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
                <div className='mt-0.5 h-[18px] w-16 rounded-md bg-grey-100' />
              </div>
              <div className='h-7 w-10 rounded-md bg-grey-100' />
            </div>
            <div className='flex flex-col gap-2'>
              {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
              <div className='h-[19px] w-24 rounded-md bg-grey-100' />
              <div className='flex flex-col gap-1'>
                {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
                <div className='h-[21px] w-full rounded-md bg-grey-100' />
                {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
                <div className='h-[21px] w-3/4 rounded-md bg-grey-100' />
              </div>
            </div>
            <div className='flex gap-1.5'>
              {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
              <div className='h-[26px] w-14 rounded-full bg-grey-100' />
              {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
              <div className='h-[26px] w-14 rounded-full bg-grey-100' />
              {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
              <div className='h-[26px] w-14 rounded-full bg-grey-100' />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
