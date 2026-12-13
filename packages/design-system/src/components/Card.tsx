import Link from 'next/link';
import type { ReactNode } from 'react';

import { cn } from '../lib/cn';
import { cardContent, cardDiv, cardHeader, cardLink } from './Card.css';

export default function Card({
  href,
  children,
  className,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  if (href) {
    return (
      <Link href={href} prefetch className={cn(cardLink, className)}>
        {children}
      </Link>
    );
  }

  return (
    <div className={cn(cardDiv, className)}>
      {children}
    </div>
  );
}

function CardHeader({ children }: { children: ReactNode }) {
  return <p className={cardHeader}>{children}</p>;
}

function CardContent({ children }: { children: ReactNode }) {
  return <div className={cardContent}>{children}</div>;
}

Card.Header = CardHeader;
Card.Content = CardContent;
