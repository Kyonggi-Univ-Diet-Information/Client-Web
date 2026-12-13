'use client';

import { useEffect } from 'react';

import { useAppBarStore } from '@/shared/lib/appBarStore';

interface AppBarTitleProps {
  title: string;
}

export default function AppBarTitle({ title }: AppBarTitleProps) {
  const setTitle = useAppBarStore(s => s.setTitle);

  useEffect(() => {
    setTitle(title);
    return () => setTitle(null);
  }, [title, setTitle]);

  return null;
}
