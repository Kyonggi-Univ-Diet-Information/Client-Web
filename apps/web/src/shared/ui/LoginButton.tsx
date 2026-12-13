import { Button } from '@kiryong/design-system';
import Image from 'next/image';

import { cn } from '@/shared/lib';

import { loginButtonStyle } from './LoginButton.css';

interface LoginButtonProps {
  iconSrc: string;
  iconAlt: string;
  children: React.ReactNode;
  className: string;
  iconClassName?: string;
  iconSize?: { width: number; height: number };
  onClick?: () => void;
}

export default function LoginButton({
  iconSrc,
  iconAlt,
  children,
  className,
  iconClassName,
  iconSize = { width: 22, height: 22 },
  onClick,
}: LoginButtonProps) {
  return (
    <Button className={cn(loginButtonStyle, className)} onClick={onClick}>
      <Image
        src={iconSrc}
        alt={iconAlt}
        width={iconSize.width}
        height={iconSize.height}
        className={iconClassName}
      />
      {children}
    </Button>
  );
}
