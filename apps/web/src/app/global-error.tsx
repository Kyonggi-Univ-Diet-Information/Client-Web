'use client';

import '@/app/_styles/globals.css';

import { ErrorPage } from '@/page/error';

export default function GlobalError(props: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang='ko'>
      <body>
        <ErrorPage {...props} />
      </body>
    </html>
  );
}
