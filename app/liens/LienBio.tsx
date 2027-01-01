'use client';

import { useEffect, useState } from 'react';
import { avecReseau } from '@/lib/reseau';

/** Bouton de la page « /liens ». `transmettreReseau` : ajoute utm_source à l'adresse ouverte. */
export function LienBio({ cle, label, href, transmettreReseau }: { cle: string; label: string; href: string; transmettreReseau: boolean }) {
  const [adresse, setAdresse] = useState(href);

  // Après l'affichage : la page est statique, l'adresse du visiteur n'est connue que dans son navigateur.
  useEffect(() => {
    if (transmettreReseau) setAdresse(avecReseau(href, window.location.search));
  }, [href, transmettreReseau]);

  return (
    <a href={adresse} data-lien-bio={cle}>
      <span>{label}</span>
      <span className="liens-fleche" aria-hidden="true">→</span>
    </a>
  );
}
