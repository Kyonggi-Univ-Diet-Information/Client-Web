import { Router } from '@solidjs/router';
import { FileRoutes } from '@solidjs/start/router';
import { Suspense } from 'solid-js';
import 'lenis/dist/lenis.css';
import './app.css';
import { inject } from '@vercel/analytics';

import { useSmoothScroll } from './lib/smooth-scroll';

export default function App() {
  inject();
  useSmoothScroll();

  return (
    <Router
      root={props => (
        <>
          <Suspense>{props.children}</Suspense>
        </>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
