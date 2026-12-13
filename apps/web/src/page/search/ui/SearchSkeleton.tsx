import { Skeleton } from '@kiryong/design-system';

import * as styles from './SearchSkeleton.css';

export default function SearchSkeleton() {
  return (
    <div className={styles.container}>
      <Skeleton className={styles.image} />
      <div className={styles.body}>
        <Skeleton className={styles.title} />
        <Skeleton className={styles.meta} />
        <Skeleton className={styles.price} />
      </div>
    </div>
  );
}
