'use client';

import { Tab } from '@kiryong/design-system';
import { useRouter } from 'next/navigation';

import { getCampusMainTabs } from '@/entities/campus/model/campus';

import { gutterX } from '@/shared/styles';

export default function CampusMainTabs({
  currentTabKey,
}: {
  currentTabKey: string;
}) {
  const router = useRouter();
  const mainTabs = getCampusMainTabs('ko', '기숙사', new Date().getDay());

  return (
    <div className={gutterX}>
      <Tab
        size='md'
        options={mainTabs.map(tab => ({ value: tab.key, label: tab.label }))}
        value={currentTabKey}
        onChange={value => {
          const tab = mainTabs.find(mainTab => mainTab.key === value);
          if (tab) router.push(tab.href);
        }}
      />
    </div>
  );
}
