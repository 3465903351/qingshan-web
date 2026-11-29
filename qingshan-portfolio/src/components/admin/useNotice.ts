'use client';

import { useCallback, useEffect, useState } from 'react';
import type { NoticeState } from './Notice';

export function useNotice() {
  const [notice, setNotice] = useState<NoticeState>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), notice.ok ? 3500 : 8000);
    return () => clearTimeout(timer);
  }, [notice]);

  const success = useCallback((text: string) => setNotice({ ok: true, text }), []);
  const failure = useCallback((error: unknown) => setNotice({ ok: false, text: (error as Error).message }), []);

  return { notice, success, failure };
}
