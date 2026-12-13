'use client';

import type { DormMenuStatus } from '@/entities/dorm/api/api.type';

import { noData } from '../DormSection/index.css';

export default function DormNoDataMessage({
  status,
}: {
  status: DormMenuStatus;
}) {
  const message = status === 'CLOSED' ? '미운영' : '아직 정보가 없어요!';
  return <p className={noData}>{message}</p>;
}
