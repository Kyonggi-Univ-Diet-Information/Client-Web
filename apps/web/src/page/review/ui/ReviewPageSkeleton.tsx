export default function ReviewPageSkeleton() {
  return (
    <div className='flex animate-pulse flex-col pb-10'>
      <div className='h-[380px] w-full bg-grey-100' />

      <div className='md:px-gutter flex flex-col gap-2 px-4 pt-5'>
        <div className='flex items-center justify-between'>
          <div className='h-6 w-40 rounded-md bg-grey-100' />
          <div className='flex gap-0.5'>
            {Array.from({ length: 5 }).map((_, i) => (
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

      <div className='md:px-gutter mt-2 flex items-center justify-between px-4 py-2'>
        <div className='h-6 w-36 rounded-md bg-grey-100' />
        <div className='size-5 rounded-md bg-grey-100' />
      </div>
    </div>
  );
}
