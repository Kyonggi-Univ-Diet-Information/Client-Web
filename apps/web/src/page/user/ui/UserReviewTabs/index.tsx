'use client';

import { Tab } from '@kiryong/design-system';
import { useRouter } from 'next/navigation';

interface UserReviewTabsProps {
  activeTab: 'my' | 'fav';
  myCount: number;
  likedCount: number;
}

export default function UserReviewTabs({
  activeTab,
  myCount,
  likedCount,
}: UserReviewTabsProps) {
  const router = useRouter();

  return (
    <Tab
      size='sm'
      variant='text'
      options={[
        { value: 'my', label: `작성한 리뷰 ${myCount}` },
        { value: 'fav', label: `공감한 리뷰 ${likedCount}` },
      ]}
      value={activeTab}
      onChange={value =>
        router.replace(value === 'my' ? '/user/my' : '/user/fav')
      }
    />
  );
}
