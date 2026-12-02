import Link from 'next/link';

import { INQUIRY_URL } from '@/shared/api';

export default function MaintenancePage() {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center'>
      <div className='mb-8 text-6xl'>🍽️</div>
      <h1 className='mb-4 text-2xl font-bold text-grey-900'>
        잠시 쉬어가는 중이에요
      </h1>
      <p className='mb-2 text-grey-500'>
        방학 기간 동안 서비스 점검 중입니다.
      </p>
      <p className='text-grey-500'>
        새학기와 함께 더 나은 모습으로 돌아올게요!
      </p>
      <div className='mt-8 rounded-lg bg-grey-100 px-6 py-4'>
        <p className='text-sm text-grey-500'>
          문의사항이 있으시면 아래로 연락해주세요
        </p>
        <p className='text-primary-500 mt-2 font-medium underline'>
          <Link href={INQUIRY_URL} target='_blank'>
            {INQUIRY_URL}
          </Link>
        </p>
      </div>
    </div>
  );
}
