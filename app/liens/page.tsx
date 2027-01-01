import type { Metadata, Viewport } from 'next';
import Image from 'next/image';
import './liens.css';

/**
 * Page « liens » : lien en bio des réseaux de Delil. Autonome (sans menu, pied de page ni bulle
 * WhatsApp, voir HorsPageLiens), absente du plan du site et exclue de l'indexation.
 * Ne pas la bloquer dans robots.ts : Google doit pouvoir la lire pour voir le « noindex ».
 */
export const metadata: Metadata = {
  title: { absolute: 'Delil Torgursul' },
  description: 'Investisseur, conciergerie, mandataire iad : tous les liens de Delil Torgursul.',
  alternates: { canonical: '/liens' },
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Delil Torgursul',
    description: 'Investisseur · Conciergerie · Mandataire iad',
    url: '/liens',
  },
};

export const viewport: Viewport = { themeColor: '#0f2625' };

const LIENS = [
  // Provisoire : à remplacer par l'adresse du tunnel VSL.
  { label: 'Propriétaire : ne vendez pas à perte', href: '/bien-invendu' },
  { label: 'Confier mon bien en gestion', href: 'https://full-nevers-conciergerie.fr' },
  { label: 'Devenir concierge : formation gratuite', href: 'https://fullconciergerie.systeme.io/formation-conciergerie' },
  { label: 'Logiciel Full Conciergerie', href: 'https://full-nevers-conciergerie.fr/application' },
  { label: 'Mon parcours', href: 'https://tdconseils.fr/delil-torgursul' },
] as const;

export default function LiensPage() {
  return (
    <div className="liens">
      <div className="liens-profil">
        <Image className="liens-photo" src="/delil-liens.jpg" alt="Portrait de Delil Torgursul" width={128} height={128} preload />
        <h1>Delil Torgursul</h1>
        <p>Investisseur · Conciergerie · Mandataire iad</p>
      </div>

      <nav aria-label="Liens">
        <ul>
          {LIENS.map((lien) => (
            <li key={lien.label}>
              <a href={lien.href}>
                <span>{lien.label}</span>
                <span className="liens-fleche" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <footer>
        Delil TORGURSUL EI, agent commercial indépendant iad France, immatriculé au RSAC de Nevers sous le <span className="liens-numero">n° 791 851 793</span>.
      </footer>
    </div>
  );
}
