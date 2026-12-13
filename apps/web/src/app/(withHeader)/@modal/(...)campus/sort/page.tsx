import CampusSortSheet from '@/widgets/campus/CampusSortSheet';

import type { CampusMenuSort } from '@/entities/campus/api/api.type';

export default async function CampusSortModal({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; sort?: CampusMenuSort }>;
}) {
  const { from, sort } = await searchParams;

  return <CampusSortSheet from={from ?? '/'} sort={sort} />;
}
