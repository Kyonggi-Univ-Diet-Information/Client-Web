import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import BottomNavBar from '@/widgets/layout/BottomNavBar';
import Header from '@/widgets/layout/Header';

import { main } from './layout.css';

export const metadata: Metadata = {
  title: '기룡아 밥먹자',
  description: '경기대학교 내부 식당 정보를 쉽게 찾아봐요!',
};

type Props = {
  children: ReactNode;
  modal: ReactNode;
};

export default function HeaderLayout({ children, modal }: Props) {
  return (
    <>
      <Header />
      <main className={main}>{children}</main>
      <BottomNavBar />
      {modal}
    </>
  );
}
