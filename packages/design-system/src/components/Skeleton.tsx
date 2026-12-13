import { cn } from '../lib/cn';
import { skeletonStyle } from './Skeleton.css';

export default function Skeleton({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='skeleton'
      className={cn(skeletonStyle, className)}
      {...props}
    />
  );
}
