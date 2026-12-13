'use client';

import { motion } from 'motion/react';
import React from 'react';

import { cn } from '@/shared/lib';

import {
  authBottomGradient,
  authCardInner,
  authCardInnerRoundedBottom,
  authCardMotionDiv,
  authPageWrapperStyle,
  authTopGradient,
} from './index.css';

interface AuthPageWrapperProps {
  children: React.ReactNode;
  className?: string;
  showTopGradient?: boolean;
  showBottomGradient?: boolean;
}

export function AuthPageWrapper({
  children,
  className,
  showTopGradient = false,
  showBottomGradient = true,
}: AuthPageWrapperProps) {
  return (
    <main className={cn(authPageWrapperStyle, className)}>
      {showTopGradient && <div className={authTopGradient} />}
      {showBottomGradient && <div className={authBottomGradient} />}
      {children}
    </main>
  );
}

interface AuthCardProps {
  children: React.ReactNode;
  className?: string;
  initialY?: number;
  maxWidth?: number;
  roundedBottom?: boolean;
}

export function AuthCard({
  children,
  className,
  initialY = 20,
  maxWidth = 400,
  roundedBottom = true,
}: AuthCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: initialY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(authCardMotionDiv, className)}
      style={{ maxWidth }}
    >
      <div
        className={cn(
          authCardInner,
          roundedBottom && authCardInnerRoundedBottom,
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}
