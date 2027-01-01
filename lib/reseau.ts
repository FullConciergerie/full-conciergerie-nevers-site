/**
 * Transmission du réseau d'origine (utm_source) d'une page à la suivante, dans l'adresse.
 * Sans cookie, c'est le seul moyen de savoir quel réseau a amené une demande : la mesure
 * d'audience lit utm_source dans l'adresse de la page où se trouve le formulaire.
 */

const RESEAU = /^[a-z0-9_-]{1,30}$/;

/** Nom de réseau valide, en minuscules, ou '' (absent, ou autre chose qu'un simple nom). */
export function nomReseau(valeur: unknown): string {
  const nom = typeof valeur === 'string' ? valeur.trim().toLowerCase() : '';
  return RESEAU.test(nom) ? nom : '';
}

/** Réseau présent dans l'adresse de la page (« ?utm_source=instagram »), ou ''. */
export function reseauDeLAdresse(search: string): string {
  return nomReseau(new URLSearchParams(search).get('utm_source'));
}

/**
 * Ajoute à `href` le réseau présent dans `search` (« ?utm_source=instagram »).
 * - Adresse du site (« /bien-invendu ») ou d'un autre site (tunnel) : même résultat.
 * - Rien d'autre n'est recopié (fbclid, e-mail…), et un nom inattendu est ignoré.
 * - Les paramètres et l'ancre déjà présents dans `href` sont gardés ; un utm_source déjà posé aussi.
 */
export function avecReseau(href: string, search: string): string {
  const reseau = reseauDeLAdresse(search);
  if (!reseau) return href;

  const [sansAncre, ...ancre] = href.split('#');
  const [chemin, ...requete] = sansAncre.split('?');
  const params = new URLSearchParams(requete.join('?'));
  if (params.has('utm_source')) return href;
  params.set('utm_source', reseau);
  return `${chemin}?${params}${ancre.length ? `#${ancre.join('#')}` : ''}`;
}
