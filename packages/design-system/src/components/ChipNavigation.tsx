import Link from 'next/link';

import { cn } from '../lib/cn';
import {
  chipItem,
  chipNavigationContainer,
  chipNavigationSpacer,
} from './ChipNavigation.css';

interface ChipNavigationTab {
  key: string;
  label: string;
  href: string;
}

export default function ChipNavigation({
  tabs,
  currentTabKey,
  variant = 'point',
  size = 'md',
  className,
}: {
  tabs: ChipNavigationTab[];
  currentTabKey: string;
  variant?: 'point' | 'black';
  size?: 'md' | 'small';
  className?: string;
}) {
  return (
    <div className={cn(chipNavigationContainer, className)}>
      <div className={chipNavigationSpacer} />
      {tabs.map(tab => (
        <Link
          prefetch
          key={tab.key}
          href={tab.href}
          replace
          className={chipItem({
            variant,
            size,
            selected: currentTabKey === tab.key,
          })}
        >
          {tab.label}
        </Link>
      ))}
      <div className={chipNavigationSpacer} />
    </div>
  );
}
