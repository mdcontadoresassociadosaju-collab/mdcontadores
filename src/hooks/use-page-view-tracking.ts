import { useEffect } from 'react';

export const usePageViewTracking = () => {
  useEffect(() => {
    // Track page view conversion
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        'send_to': 'AW-17657734705/fluHCK22yrAbELHM7uNB',
        'value': 1.0,
        'currency': 'BRL'
      });
    }
  }, []);
};
