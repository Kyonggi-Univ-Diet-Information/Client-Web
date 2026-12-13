'use client';

import { motion } from 'motion/react';
import { type ReactNode } from 'react';

import * as styles from './CampusAnimatedCard.css';

interface CampusAnimatedCardProps {
  children: ReactNode;
  index: number;
}

export default function CampusAnimatedCard({
  children,
  index,
}: CampusAnimatedCardProps) {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        stiffness: 100,
      }}
    >
      {children}
    </motion.div>
  );
}
