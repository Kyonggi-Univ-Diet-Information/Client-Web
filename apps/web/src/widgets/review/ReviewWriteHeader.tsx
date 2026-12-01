'use client';

import { useRouter } from 'next/navigation';

import BackIcon from '../../../public/icons/icon-back.svg';

export default function ReviewWriteHeader() {
  const router = useRouter();

  return (
    <header className='z-10 flex h-safe-header shrink-0 items-center border-b border-grey-100 bg-white pt-(--safe-area-top) pr-4 pl-3'>
      <button
        type='button'
        onClick={() => router.back()}
        className='flex cursor-pointer items-center p-1'
        aria-label='뒤로가기'
      >
        <BackIcon />
      </button>
      <h1 className='absolute left-1/2 -translate-x-1/2 text-lg leading-26 font-semibold tracking-tight-5 text-grey-900'>
        리뷰 작성
      </h1>
    </header>
  );
}
