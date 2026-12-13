import type { ReactNode } from 'react';

import { titleStyle } from './Title.css';

export default function Title({ children }: { children: ReactNode }) {
  return <p className={titleStyle}>{children}</p>;
}
