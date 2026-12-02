'use client';

import type { LottiePlayer } from 'lottie-web';
import { useEffect, useRef, useState } from 'react';

export default function Loader({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lottie, setLottie] = useState<LottiePlayer | null>(null);

  useEffect(() => {
    import('lottie-web').then(Lottie => setLottie(Lottie.default));
  }, []);

  useEffect(() => {
    if (!lottie || !ref.current) return;
    const animation = lottie.loadAnimation({
      container: ref.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: '/lottie/loading.json',
    });

    return () => animation.destroy();
  }, [lottie]);

  return <div ref={ref} className={className} />;
}
