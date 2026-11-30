'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getProjectById } from '@/lib/content';

const LEGACY_PREFIX = '#/project/';

export default function LegacyHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const redirectIfLegacyHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith(LEGACY_PREFIX)) return;

      const rawId = hash.slice(LEGACY_PREFIX.length).replace(/\/+$/, '');
      const project = getProjectById(rawId);
      if (project) {
        router.replace(`/projects/${project.id}/`);
      }
    };

    redirectIfLegacyHash();
    window.addEventListener('hashchange', redirectIfLegacyHash);
    return () => window.removeEventListener('hashchange', redirectIfLegacyHash);
  }, [router]);

  return null;
}
