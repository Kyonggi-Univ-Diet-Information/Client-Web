'use client';

import { Tab } from '@kiryong/design-system';
import { useRouter, useSearchParams } from 'next/navigation';

import type { TopMenuPeriod } from '@/features/campus/api/fetchTopMenu';

const PERIOD_TABS: { value: TopMenuPeriod; label: string }[] = [
  { value: 'daily', label: '오늘' },
  { value: 'weekly', label: '주간' },
  { value: 'monthly', label: '월간' },
];

export default function CampusTopMenuTabs() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const period = (searchParams.get('period') ?? 'weekly') as TopMenuPeriod;

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('period', value);
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return (
    <Tab
      size='md'
      options={PERIOD_TABS}
      value={period}
      onChange={handleChange}
    />
  );
}
