import { useEffect, useState } from 'react';

/**
 * Verifies whether the configured resume PDF actually exists at runtime.
 * Checks Content-Type so SPA HTML fallback responses do not count as a valid PDF.
 *
 * Returns: 'checking' | 'available' | 'missing'
 */
export function useResumeStatus(resumePath) {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    if (!resumePath) {
      setStatus('missing');
      return undefined;
    }

    const controller = new AbortController();
    let isMounted = true;

    async function checkResume() {
      try {
        const response = await fetch(resumePath, {
          method: 'HEAD',
          signal: controller.signal,
          cache: 'no-store',
        });

        if (!isMounted) return;

        const contentType = (response.headers.get('content-type') || '').toLowerCase();
        const isPdf = response.ok && contentType.includes('pdf');
        setStatus(isPdf ? 'available' : 'missing');
      } catch (err) {
        if (err.name === 'AbortError') return;
        if (isMounted) setStatus('missing');
      }
    }

    checkResume();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [resumePath]);

  return status;
}
