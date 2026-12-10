'use client';

import { useEffect, useState, type ReactNode } from 'react';

let hasMountedOnce = false;

export default function Template({ children }: { children: ReactNode }) {
  const [shouldAnimate] = useState(() => hasMountedOnce);

  useEffect(() => {
    hasMountedOnce = true;
  }, []);

  return <div className={shouldAnimate ? 'animate-route-enter' : undefined}>{children}</div>;
}
