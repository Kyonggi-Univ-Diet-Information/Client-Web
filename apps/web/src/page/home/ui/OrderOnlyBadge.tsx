import * as styles from './OrderOnlyBadge.css';

export default function OrderOnlyBadge() {
  return (
    <div className={styles.badge}>
      <svg
        className={styles.shape}
        width='109'
        height='31'
        viewBox='0 0 109 31.1615'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
        preserveAspectRatio='none'
        overflow='visible'
      >
        <path
          d='M54.5 30.5L47.5723 24.5H8.5C4.08172 24.5 0.5 20.9183 0.5 16.5V8.5C0.5 4.08172 4.08172 0.5 8.5 0.5H100.5C104.918 0.500001 108.5 4.08172 108.5 8.5V16.5C108.5 20.9183 104.918 24.5 100.5 24.5H61.4277L54.5 30.5Z'
          fill='white'
          stroke='#E99B78'
        />
      </svg>
      <span className={styles.label}>여기만 주문받는 중</span>
    </div>
  );
}
