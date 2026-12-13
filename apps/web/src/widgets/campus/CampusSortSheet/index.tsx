import { BottomSheet } from '@kiryong/design-system';
import { Check } from 'lucide-react';
import Link from 'next/link';

import type { CampusMenuSort } from '@/entities/campus/api/api.type';

import {
  sortSheetCheck,
  sortSheetList,
  sortSheetOption,
  sortSheetTitle,
} from '@/shared/styles';

export const CAMPUS_SORT_LABEL: Record<CampusMenuSort, string> = {
  review_count: '리뷰 많은순',
  rating: '평점 높은순',
  name: '가나다순',
};

export default function CampusSortSheet({
  from,
  sort,
}: {
  from: string;
  sort?: CampusMenuSort;
}) {
  return (
    <BottomSheet href={from}>
      <p className={sortSheetTitle}>정렬</p>
      <div className={sortSheetList}>
        {(Object.keys(CAMPUS_SORT_LABEL) as CampusMenuSort[]).map(option => {
          const isSelected = option === sort;
          const optionHref = `${from}${from.includes('?') ? '&' : '?'}sort=${option}`;

          return (
            <Link
              key={option}
              href={optionHref}
              replace
              className={sortSheetOption[isSelected ? 'selected' : 'default']}
            >
              {CAMPUS_SORT_LABEL[option]}
              {isSelected && <Check size={22} className={sortSheetCheck} />}
            </Link>
          );
        })}
      </div>
    </BottomSheet>
  );
}
