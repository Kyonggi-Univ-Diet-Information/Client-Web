export default function OrderOnlyBadge() {
  return (
    // eslint-disable-next-line tailwindcss/no-arbitrary-value
    <div className='relative h-[31px] w-[109px]'>
      <svg
        className='absolute inset-0'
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
      {/* eslint-disable-next-line tailwindcss/no-arbitrary-value */}
      <span className='absolute top-[3px] left-0 right-0 text-center text-xs font-medium leading-normal tracking-[-0.2px] text-[#cc5125]'>
        여기만 주문받는 중
      </span>
    </div>
  );
}
