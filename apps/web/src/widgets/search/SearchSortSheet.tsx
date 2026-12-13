import { BottomSheet } from '@kiryong/design-system';
import { Check } from 'lucide-react';
import Link from 'next/link';

import {
  SORTING_TYPE,
  SORTING_TYPE_NAME,
  type SortingType,
} from '@/entities/search/model/search';

import {
  sortSheetCheck,
  sortSheetList,
  sortSheetOption,
  sortSheetTitle,
} from '@/shared/styles';

export default function SearchSortSheet({
  from,
  sort = SORTING_TYPE.BASIC,
}: {
  from: string;
  sort?: SortingType;
}) {
  return (
    <BottomSheet href={from}>
      <p className={sortSheetTitle}>정렬</p>
      <div className={sortSheetList}>
        {Object.values(SORTING_TYPE).map(option => {
          const isSelected = option === sort;
          const optionHref = `${from}${from.includes('?') ? '&' : '?'}sort=${option}`;

          return (
            <Link
              key={option}
              href={optionHref}
              replace
              className={sortSheetOption[isSelected ? 'selected' : 'default']}
            >
              {SORTING_TYPE_NAME[option]}
              {isSelected && <Check size={22} className={sortSheetCheck} />}
            </Link>
          );
        })}
      </div>
    </BottomSheet>
  );
}
