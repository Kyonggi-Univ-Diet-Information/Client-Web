'use client';

export default function SectionErrorFallback({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className='flex flex-col items-center justify-center gap-2 py-8'>
      <p className='text-sm text-grey-500'>불러오지 못했어요</p>
      <button onClick={reset} className='text-xs text-grey-400 underline'>
        다시 시도
      </button>
    </div>
  );
}
