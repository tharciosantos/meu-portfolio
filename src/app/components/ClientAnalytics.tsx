'use client';

import { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';

const Analytics = dynamic(() => import('@vercel/analytics/next').then((mod) => mod.Analytics), {
  ssr: false,
});

const subscribe = () => () => {};
const getServerSnapshot = () => false;
const getClientSnapshot = () => {
  if (process.env.NODE_ENV !== 'production') return false;
  const host = window.location.hostname;
  return host !== 'localhost' && host !== '127.0.0.1';
};

export function ClientAnalytics() {
  const shouldRender = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  if (!shouldRender) {
    return null;
  }

  return <Analytics />;
}
