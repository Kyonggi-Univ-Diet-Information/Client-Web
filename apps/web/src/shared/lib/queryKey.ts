import type { CampusFoodCourt, FoodCourt } from '@/shared/api';

export type QueryKey = readonly unknown[];

function startsWith(key: unknown[], prefix: readonly unknown[]): boolean {
  if (prefix.length > key.length) return false;
  return prefix.every((p, i) => key[i] === p);
}

export function toTag(key: QueryKey): string {
  return key.map(String).join(':');
}

function createQueryKeyFactory<T extends QueryKey, A extends unknown[]>(
  keyBuilder: (...args: A) => T,
) {
  const fn = keyBuilder as ((...args: A) => T) & {
    tag: (...args: A) => string;
  };
  fn.tag = (...args: A) => toTag(keyBuilder(...args));
  return fn;
}

export const authKeys = {
  status: createQueryKeyFactory(() => ['auth-status'] as const),
} as const;

export const reviewKeys = {
  all: createQueryKeyFactory(() => ['reviews'] as const),
  byFood: createQueryKeyFactory(
    (type: FoodCourt, foodId: number) => ['reviews', type, foodId] as const,
  ),
  paged: createQueryKeyFactory(
    (
      type: FoodCourt,
      foodId: number,
      pageIndex: number = 0,
      sort?: string,
      hasImage?: boolean,
    ) => {
      const base = ['reviews', type, foodId, pageIndex] as const;
      if (sort && hasImage) return [...base, sort, hasImage] as const;
      if (sort) return [...base, sort] as const;
      if (hasImage) return [...base, undefined, hasImage] as const;
      return base;
    },
  ),
  imageCount: createQueryKeyFactory(
    (type: FoodCourt, foodId: number) =>
      ['reviews', 'image-count', type, foodId] as const,
  ),
  count: createQueryKeyFactory(
    (type: FoodCourt, foodId: number) =>
      ['reviews', 'count', type, foodId] as const,
  ),
  averageRating: createQueryKeyFactory(
    (type: FoodCourt, foodId: number) =>
      ['reviews', 'average-rating', type, foodId] as const,
  ),
  ratingCount: createQueryKeyFactory(
    (type: FoodCourt, foodId: number) =>
      ['reviews', 'rating-count', type, foodId] as const,
  ),
  faved: createQueryKeyFactory(
    (type: FoodCourt) => ['reviews', 'faved', type] as const,
  ),
  favedCount: createQueryKeyFactory(
    (type: FoodCourt, reviewId: number) =>
      ['reviews', 'faved-count', type, reviewId] as const,
  ),
  recent: createQueryKeyFactory(
    (pageNo: number = 0) => ['reviews', 'recent', pageNo] as const,
  ),
} as const;

export const memberKeys = {
  info: createQueryKeyFactory(() => ['member', 'info'] as const),
  reviews: createQueryKeyFactory(
    (page: number = 0) => ['member', 'reviews', page] as const,
  ),
  favReviews: createQueryKeyFactory(
    (page: number = 0) => ['member', 'fav-reviews', page] as const,
  ),
} as const;

export const menuFavoriteKeys = {
  all: createQueryKeyFactory(() => ['menu-favorites'] as const),
  status: createQueryKeyFactory(
    (type: FoodCourt, foodId: number) =>
      ['menu-favorites', 'status', type, foodId] as const,
  ),
  list: createQueryKeyFactory(
    (page: number = 0) => ['menu-favorites', 'list', page] as const,
  ),
} as const;

export const menuKeys = {
  dorm: createQueryKeyFactory(() => ['menu', 'dorm'] as const),
  dormByDay: createQueryKeyFactory(
    (day: string) => ['menu', 'dorm', day] as const,
  ),
  campus: createQueryKeyFactory(
    (foodCourt: FoodCourt) => ['menu', 'campus', foodCourt] as const,
  ),
  campusDetail: createQueryKeyFactory(
    (foodCourt: FoodCourt, menuId: number) =>
      ['menu', 'campus', foodCourt, 'detail', menuId] as const,
  ),
  campusSet: createQueryKeyFactory(
    (foodCourt: CampusFoodCourt, baseFoodId: number) =>
      ['menu', 'campus', foodCourt, 'set', baseFoodId] as const,
  ),
  top: createQueryKeyFactory(
    (period?: string) =>
      period ? (['menu', 'top', period] as const) : (['menu', 'top'] as const),
  ),
} as const;

export function createMutateMatcher(
  ...keys: (readonly unknown[])[]
): (key: unknown) => boolean {
  return (key: unknown): boolean => {
    if (!Array.isArray(key)) return false;
    return keys.some(k => startsWith(key, k));
  };
}

export function matchDomain(key: unknown, domain: string): boolean {
  return Array.isArray(key) && key.length > 0 && key[0] === domain;
}

export function isQueryKey(key: unknown): key is QueryKey {
  return Array.isArray(key) && key.length > 0;
}

export function queryKeyToString(key: unknown): string {
  if (!isQueryKey(key)) return String(key);
  return JSON.stringify(key);
}
