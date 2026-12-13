'use client';

import { Button, Title } from '@kiryong/design-system';
import Link from 'next/link';

function getErrorMessage(error: Error): string {
  const msg = error.message ?? '';
  if (msg.includes('status: 401') || msg.includes('status: 403')) {
    return '로그인이 필요해요';
  }
  if (msg.includes('status: 5') || msg.includes('Failed to fetch')) {
    return '서버에 연결하지 못했어요';
  }
  return '내 정보를 불러오지 못했어요';
}

function getErrorDescription(error: Error): string {
  const msg = error.message ?? '';
  if (msg.includes('status: 401') || msg.includes('status: 403')) {
    return '다시 로그인한 뒤 시도해주세요.';
  }
  return '잠시 후 다시 시도해주세요.';
}

export default function UserPageErrorFallback({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    // eslint-disable-next-line tailwindcss/no-arbitrary-value
    <div className='flex min-h-[60vh] w-full flex-col items-center justify-center gap-4'>
      <Title>{getErrorMessage(error)}</Title>
      <p className='text-grey-600'>{getErrorDescription(error)}</p>
      <div className='flex gap-2'>
        <Button variant='outline' size='lg' asChild>
          <Link href='/'>홈으로</Link>
        </Button>
        <Button variant='default' size='lg' onClick={reset}>
          다시 시도
        </Button>
      </div>
    </div>
  );
}
