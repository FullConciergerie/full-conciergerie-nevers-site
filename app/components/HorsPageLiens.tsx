'use client';

import { usePathname } from 'next/navigation';

/** En-tête, pied de page et bulle WhatsApp : sur toutes les pages, sauf « /liens » (page autonome). */
export function HorsPageLiens({ children }: { children: React.ReactNode }) {
  return usePathname() === '/liens' ? null : children;
}
