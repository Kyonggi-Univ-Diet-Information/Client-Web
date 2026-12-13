import React, { ReactNode } from 'react';

import { cn } from '../lib/cn';
import {
  sectionContainer,
  sectionContent,
  sectionHeaderEl,
  sectionHeaderInner,
  sectionHeaderSubtitle,
  sectionHeaderTitle,
  sectionHeaderTitleGroup,
} from './Section.css';

export default function Section({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(sectionContainer, className)}>{children}</div>;
}

function SectionHeader({
  className,
  children,
  title,
  subtitle,
  action,
}: {
  className?: string;
  children?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <header className={cn(sectionHeaderEl, className)}>
      <div className={sectionHeaderInner}>
        <div className={sectionHeaderTitleGroup}>
          {title && <div className={sectionHeaderTitle}>{title}</div>}
          {subtitle && <div className={sectionHeaderSubtitle}>{subtitle}</div>}
        </div>
        {action}
      </div>
      {children}
    </header>
  );
}

function SectionContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(sectionContent, className)}>
      {children}
    </div>
  );
}

Section.Header = SectionHeader;
Section.Content = SectionContent;
