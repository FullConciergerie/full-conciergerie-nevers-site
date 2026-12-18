import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Full Conciergerie — channel manager certifié Airbnb, Booking.com, Expedia, Vrbo et plus, avec assistant IA",
  description:
    "Channel manager certifié en connexion directe avec Airbnb, Booking.com, Expedia, Vrbo, Agoda, Google et les autres plateformes, assistant IA qui agit à votre place, missions, prestataires, linge, avis et facturation : le logiciel qui fait tourner notre conciergerie, ouvert aux propriétaires et aux conciergeries de la communauté.",
  alternates: { canonical: 'https://full-nevers-conciergerie.fr/application' },
  openGraph: {
    title: "Full Conciergerie — channel manager certifié, assistant IA",
    description:
      "Connexion directe certifiée avec Airbnb, Booking.com, Expedia, Vrbo et les autres plateformes, assistant IA qui agit, terrain, linge et facturation au même endroit. Le logiciel qui fait tourner notre conciergerie à Nevers, ouvert à la vôtre.",
    url: 'https://full-nevers-conciergerie.fr/application',
  },
};

/** Questions fréquentes : affichées en bas de page et déclarées aux moteurs de recherche. */
const FAQ: { q: string; a: string }[] = [
  {
    q: "Je viens d'un autre logiciel, comment se passe le changement ?",
    a: "La migration est offerte. Que vous veniez de SuperHote, Smoobu, Lodgify, Beds24 ou d'un autre outil, nous reprenons gratuitement vos logements, vos réservations, vos propriétaires et vos prestataires : vous n'avez rien à ressaisir. Nous vous accompagnons à chaque étape, jusqu'à la connexion directe de vos annonces à Airbnb, Booking et Expedia. Vous créez votre compte, vous nous dites d'où vous venez, et nous préparons le changement avec vous.",
  },
  {
    q: "Faut-il installer quelque chose ?",
    a: "Non, rien à installer. L'application s'ouvre dans le navigateur, sur ordinateur comme sur téléphone, pour vous comme pour votre équipe.",
  },
  {
    q: "Puis-je essayer avant de m'engager ?",
    a: "Oui. Une conciergerie essaie pendant 30 jours offerts sur l'ensemble de ses logements, sans engagement. Un propriétaire lance sa première mission sans frais de plateforme.",
  },
];

const css = `
.fca-mock{background:var(--ivoire);border:1px solid var(--ligne);box-shadow:0 24px 60px -32px rgba(15,38,37,.35)}
.fca-mock.dark{background:#12201f;border-color:rgba(245,241,232,.14);box-shadow:0 30px 70px -30px rgba(0,0,0,.6)}
.fca-bar{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--ligne)}
.fca-mock.dark .fca-bar{border-bottom-color:rgba(245,241,232,.12)}
.fca-dot{width:9px;height:9px;border-radius:50%;background:var(--ligne)}
.fca-mock.dark .fca-dot{background:rgba(245,241,232,.2)}
.fca-bar-t{font-family:var(--mono);font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--texte-mute);margin-left:8px}
.fca-mock.dark .fca-bar-t{color:rgba(245,241,232,.5)}
.fca-body{padding:22px}

.fca-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(148px,1fr));gap:1px;background:var(--ligne)}
.fca-mock.dark .fca-kpis{background:rgba(245,241,232,.12)}
.fca-kpi{background:var(--ivoire);padding:18px 20px;display:flex;flex-direction:column;gap:6px}
.fca-mock.dark .fca-kpi{background:#12201f}
.fca-kpi .l{font-family:var(--mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--texte-mute)}
.fca-mock.dark .fca-kpi .l{color:rgba(245,241,232,.5)}
.fca-kpi .v{font-family:var(--serif);font-size:34px;line-height:1;color:var(--vert-deep)}
.fca-mock.dark .fca-kpi .v{color:var(--ivoire)}
.fca-kpi .s{font-size:12.5px;color:var(--texte-mute)}
.fca-mock.dark .fca-kpi .s{color:rgba(245,241,232,.55)}
.fca-mock.dark .fca-kpi.alert{background:#241614}
.fca-kpi.alert .v{color:#e08b7c}
.fca-kpi.alert .s{color:#e08b7c;font-weight:600}

.fca-rows{display:flex;flex-direction:column}
.fca-row{display:grid;grid-template-columns:1fr auto;gap:4px 18px;align-items:baseline;padding:14px 0;border-bottom:1px solid var(--ligne)}
.fca-row .n{font-size:15px;color:var(--vert-deep);font-weight:500}
.fca-row .c{grid-column:1;font-family:var(--mono);font-size:11.5px;color:var(--texte-mute);letter-spacing:.02em}
.fca-row .a{grid-row:1 / span 2;grid-column:2;font-family:var(--mono);font-size:15px;color:var(--vert-deep);font-variant-numeric:tabular-nums;align-self:center}
.fca-total{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding-top:18px}
.fca-total .l{font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--texte-mute)}
.fca-total .v{font-family:var(--serif);font-size:32px;color:var(--vert-deep);font-variant-numeric:tabular-nums}

.fca-split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,5vw,72px);align-items:center;margin-top:clamp(40px,5vw,64px)}
@media(max-width:900px){.fca-split{grid-template-columns:1fr;gap:40px}}
.fca-prose{display:flex;flex-direction:column;gap:18px;max-width:52ch}
.fca-prose h3{font-family:var(--serif);font-weight:400;font-size:clamp(28px,3.4vw,42px);line-height:1.1;color:var(--vert-deep)}
.bg-charbon .fca-prose h3{color:var(--ivoire)}
.fca-prose p{color:var(--texte-mute);font-size:16.5px;line-height:1.65}
.bg-charbon .fca-prose p{color:rgba(245,241,232,.68)}
.fca-prose strong{color:var(--vert-deep);font-weight:600}
.bg-charbon .fca-prose strong{color:var(--ivoire)}

.fca-phone{max-width:320px;margin:0 auto;border-radius:26px;overflow:hidden;background:#12201f;border:1px solid rgba(245,241,232,.16);box-shadow:0 30px 70px -28px rgba(0,0,0,.65)}
.fca-phone .top{padding:10px 0;text-align:center;font-family:var(--mono);font-size:10px;letter-spacing:.18em;color:rgba(245,241,232,.45);text-transform:uppercase;border-bottom:1px solid rgba(245,241,232,.1)}
.fca-mission{padding:20px;display:flex;flex-direction:column;gap:13px}
.fca-mission .when{font-family:var(--mono);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--or)}
.fca-mission .name{font-family:var(--serif);font-size:24px;color:var(--ivoire);line-height:1.15}
.fca-mission .addr{font-size:13px;color:rgba(245,241,232,.5)}
.fca-chips{display:flex;flex-wrap:wrap;gap:8px}
.fca-chip{font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;padding:5px 10px;border:1px solid rgba(245,241,232,.2);color:rgba(245,241,232,.72)}
.fca-chip.done{border-color:rgba(201,168,104,.5);color:var(--or)}
.fca-shot{display:flex;gap:8px}
.fca-shot span{flex:1;aspect-ratio:4/3;max-width:100%;background:linear-gradient(135deg,rgba(245,241,232,.13),rgba(245,241,232,.04));border:1px solid rgba(245,241,232,.12)}
.fca-stamp{font-family:var(--mono);font-size:10px;color:rgba(245,241,232,.42);letter-spacing:.06em}
.fca-cta-mock{margin-top:4px;text-align:center;padding:12px;background:var(--or);color:var(--vert-deep);font-size:13px;font-weight:600;letter-spacing:.04em}

.fca-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:1px;background:var(--ligne);border:1px solid var(--ligne);margin-top:clamp(40px,5vw,64px)}
.fca-cell{background:var(--ivoire);padding:30px 28px;display:flex;flex-direction:column;gap:12px}
.fca-cell .h{font-family:var(--serif);font-size:24px;color:var(--vert-deep);line-height:1.15}
.fca-cell ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}
.fca-cell li{font-size:14.5px;color:var(--texte-mute);padding-left:16px;position:relative;line-height:1.5}
.fca-cell li:before{content:"";position:absolute;left:0;top:10px;width:7px;height:1px;background:var(--or)}

.fca-plus{display:grid;grid-template-columns:repeat(auto-fit,minmax(278px,1fr));gap:clamp(28px,3.5vw,52px);margin-top:clamp(40px,5vw,64px)}
.fca-plus article{display:flex;flex-direction:column;gap:12px}
.fca-plus .num{font-family:var(--mono);font-size:11px;letter-spacing:.2em;color:var(--or)}
.fca-plus h3{font-family:var(--serif);font-weight:400;font-size:27px;line-height:1.15;color:var(--vert-deep)}
.fca-plus p{color:var(--texte-mute);font-size:15.5px;line-height:1.65}

.fca-offers{display:grid;grid-template-columns:repeat(auto-fit,minmax(272px,1fr));gap:clamp(24px,3vw,40px);margin-top:clamp(40px,5vw,64px)}

.fca-offer{border:1px solid var(--ligne);padding:clamp(28px,3.5vw,46px);display:flex;flex-direction:column;gap:18px;background:var(--ivoire)}
.fca-offer.gold{border-color:var(--or);background:var(--ivoire-2)}
.fca-offer .tag{font-family:var(--mono);font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--texte-mute)}
.fca-offer.gold .tag{color:var(--or)}
.fca-offer h3{font-family:var(--serif);font-weight:400;font-size:clamp(28px,3vw,36px);line-height:1.1;color:var(--vert-deep)}
.fca-offer p{color:var(--texte-mute);font-size:15.5px;line-height:1.65}
.fca-offer .price{font-family:var(--serif);font-size:22px;color:var(--vert-deep)}
.fca-offer .price em{font-style:italic;color:var(--or)}
.fca-offer .go{margin-top:auto;padding-top:8px}

.fca-chat{display:flex;flex-direction:column;gap:12px;padding:20px}
.fca-bubble{max-width:86%;padding:11px 14px;font-size:13.5px;line-height:1.5;border-radius:16px}
.fca-bubble.in{align-self:flex-start;background:rgba(245,241,232,.08);color:rgba(245,241,232,.86);border-bottom-left-radius:4px}
.fca-bubble.out{align-self:flex-end;background:var(--or);color:var(--vert-deep);border-bottom-right-radius:4px}
.fca-bubble .who{display:block;font-family:var(--mono);font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.65;margin-bottom:4px}
.fca-notif{margin:0 20px 20px;padding:12px 14px;border:1px solid rgba(245,241,232,.14);display:flex;gap:12px;align-items:center}
.fca-notif .ic{width:30px;height:30px;border-radius:8px;background:var(--or);color:var(--vert-deep);display:flex;align-items:center;justify-content:center;font-size:15px;flex:none}
.fca-notif .t{font-size:12.5px;color:rgba(245,241,232,.82);line-height:1.4}
.fca-notif .t b{display:block;color:var(--ivoire);font-weight:600}

.fca-rates{display:flex;flex-direction:column;gap:14px}
.fca-rate{display:grid;grid-template-columns:1fr auto;gap:6px 14px;align-items:center}
.fca-rate .k{font-size:14px;color:var(--vert-deep)}
.fca-rate .k.key{font-weight:600}
.fca-rate .n{font-family:var(--mono);font-size:13px;color:var(--vert-deep);font-variant-numeric:tabular-nums}
.fca-rate .bar{grid-column:1 / span 2;height:5px;background:var(--ligne)}
.fca-rate .bar i{display:block;height:100%;background:var(--or)}
.fca-rate .bar.key i{background:var(--vert-deep)}
.fca-rank{margin-top:22px;border-top:1px solid var(--ligne);padding-top:16px;display:flex;flex-direction:column;gap:10px}
.fca-rank .r{display:flex;justify-content:space-between;gap:12px;font-size:14px;color:var(--texte-mute)}
.fca-rank .r b{color:var(--vert-deep);font-weight:600;font-family:var(--mono);font-size:13px}

.fca-extras{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:var(--ligne)}
.fca-extra{background:var(--ivoire);padding:16px 18px;display:flex;flex-direction:column;gap:4px}
.fca-extra .e{font-size:20px}
.fca-extra .l{font-size:14px;color:var(--vert-deep);font-weight:500}
.fca-extra .d{font-size:12px;color:var(--texte-mute)}

.fca-hero h1{font-size:clamp(42px,6.4vw,92px);line-height:1;letter-spacing:-.02em;max-width:15ch;margin:18px 0 28px;color:var(--ivoire)}
.fca-hero h1 em{color:var(--or);font-style:italic}
.fca-demo-note{font-size:15px;line-height:1.5;color:rgba(245,241,232,.72);max-width:52ch;margin:16px 0 0}
.fca-demo-note a{color:var(--or);text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.final-cta .fca-demo-note{font-size:15px;margin:-8px auto 0}
@media(max-width:760px){.fca-hero .container{display:flex;flex-direction:column;align-items:stretch}.fca-hero h1{margin-bottom:24px}.fca-hero .lede{order:5;margin:28px 0 0}.fca-hero .fca-migr{order:6}.fca-hero .fca-note{order:7}.fca-hero .hero-actions{gap:12px}.fca-hero .hero-actions .btn{width:100%;justify-content:center}}
.fca-hero .lede{font-size:clamp(17px,1.4vw,20px);line-height:1.6;color:rgba(245,241,232,.78);max-width:60ch;margin-bottom:36px}
.fca-vs{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--ligne);border:1px solid var(--ligne);margin-top:clamp(40px,5vw,64px)}
@media(max-width:760px){.fca-vs{grid-template-columns:1fr}}
.fca-vs>div{background:var(--ivoire);padding:clamp(24px,3vw,40px);display:flex;flex-direction:column;gap:12px}
.fca-vs>div.us{background:var(--vert-deep)}
.fca-vs .h{font-family:var(--mono);font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--texte-mute)}
.fca-vs .us .h{color:var(--or)}
.fca-vs ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.fca-vs li{font-size:15.5px;color:var(--texte-mute);display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid var(--ligne);padding-bottom:10px}
.fca-vs li s{text-decoration-color:rgba(176,70,60,.6)}
.fca-vs .us li{color:rgba(245,241,232,.86);border-bottom-color:rgba(245,241,232,.12)}
.fca-vs .us li b{color:var(--or);font-weight:600;font-family:var(--mono);font-size:12px;letter-spacing:.08em}
.fca-vs .tot{font-family:var(--serif);font-size:26px;color:var(--vert-deep);margin-top:6px}
.fca-vs .us .tot{color:var(--ivoire)}
.fca-cert{display:inline-flex;align-items:center;gap:12px;margin-bottom:22px;padding:9px 16px 9px 10px;border:1px solid rgba(201,168,104,.55);background:rgba(201,168,104,.08)}
.fca-cert .seal{width:30px;height:30px;border-radius:50%;border:1.5px solid var(--or);display:flex;align-items:center;justify-content:center;color:var(--or);font-size:14px;font-weight:700;flex:none}
.fca-cert .txt{font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--or)}
.fca-cal{display:flex;flex-direction:column}
.fca-cal-row{display:grid;grid-template-columns:1fr auto auto;gap:6px 14px;align-items:center;padding:13px 18px;border-bottom:1px solid rgba(245,241,232,.1)}
.fca-cal-row .n{font-size:14.5px;color:var(--ivoire)}
.fca-cal-row .c{grid-column:1;font-family:var(--mono);font-size:11px;color:rgba(245,241,232,.5)}
.fca-cal-row .p{grid-row:1 / span 2;grid-column:2;font-family:var(--mono);font-size:14px;color:var(--ivoire);font-variant-numeric:tabular-nums}
.fca-cal-row .src{grid-row:1 / span 2;grid-column:3;display:flex;gap:6px}
.fca-src{font-family:var(--mono);font-size:9.5px;letter-spacing:.1em;padding:4px 7px;border:1px solid rgba(201,168,104,.5);color:var(--or)}
.fca-sync{display:flex;justify-content:space-between;gap:12px;padding:14px 18px;font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(245,241,232,.55)}
.fca-sync b{color:var(--or);font-weight:600}
.fca-action{margin:0 20px 20px;border:1px solid rgba(201,168,104,.45);padding:14px;display:flex;flex-direction:column;gap:8px}
.fca-action .h{font-family:var(--mono);font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--or)}
.fca-action .t{font-size:13px;color:rgba(245,241,232,.85);line-height:1.45}
.fca-action .b{display:flex;gap:8px}
.fca-action .b span{flex:1;text-align:center;padding:9px;font-size:12.5px;font-weight:600;letter-spacing:.03em}
.fca-action .b .ok{background:var(--or);color:var(--vert-deep)}
.fca-action .b .no{border:1px solid rgba(245,241,232,.2);color:rgba(245,241,232,.7)}
.fca-migr{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px;margin-top:22px;padding:14px 18px;border:1px solid rgba(201,168,104,.55);background:rgba(201,168,104,.08);max-width:60ch}
.fca-migr b{font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--or);font-weight:600;white-space:nowrap}
.fca-migr span{font-size:14.5px;line-height:1.5;color:rgba(245,241,232,.82)}
.fca-migr a{color:var(--or);text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.fca-offer .migr{font-size:14px;line-height:1.5;border-left:2px solid var(--or);padding-left:12px}
.fca-note{font-family:var(--mono);font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--texte-mute);margin-top:22px}
.bg-charbon .fca-note{color:rgba(245,241,232,.45)}
`;

export default function ApplicationPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* ------------------------------------------------------------ HERO */}
      <section className="bg-charbon fca-hero">
        <div className="container">
          <div className="fca-cert">
            <span className="seal">✓</span>
            <span className="txt">Channel manager certifié · Airbnb · Booking.com · Expedia · Vrbo · Agoda · Google</span>
          </div>
          <p className="eyebrow">
            Propriétaires &amp; conciergeries <span className="or-mark">—</span> L&apos;application
          </p>
          <h1>
            Toute votre conciergerie.
            <br />
            Une seule application.
            <br />
            <em>Et un assistant qui agit pour vous.</em>
          </h1>
          <p className="lede">
            Channel manager, prix, boutique d&apos;extras, ménages, courses, avis, factures : ce qui vous
            demandait cinq ou six logiciels tient dans une seule application, synchronisée en direct avec
            Airbnb, Booking.com, Expedia, Vrbo et les autres plateformes. Et un assistant à qui vous dites
            « bloque ce logement samedi » — c&apos;est fait. Construit par une conciergerie qui pilote plus
            de 40 logements, pour celles qui veulent en piloter davantage sans s&apos;épuiser.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="https://fullconciergerie.fr/demo">
              Essayer la démo, sans inscription <span className="arrow">→</span>
            </a>
            <a className="btn btn-ghost-light" href="https://fullconciergerie.fr/login">
              Créer mon compte <span className="arrow">→</span>
            </a>
          </div>
          <p className="fca-demo-note">
            Un espace déjà rempli, rien n&apos;est envoyé. Créez votre compte quand vous voulez.{' '}
            <a href="#dedans">Voir ce qu&apos;il y a dedans</a>
          </p>
          <div className="fca-migr">
            <b>Migration offerte</b>
            <span>
              Vous changez de logiciel ? Nous reprenons gratuitement vos logements, vos réservations, vos
              propriétaires et vos prestataires, et nous vous accompagnons jusqu&apos;au bout.{' '}
              <a href="#changer-de-logiciel">Comment ça se passe</a>
            </span>
          </div>
          <p className="fca-note">
            Connexion directe certifiée · Migration offerte · Sans abonnement pour les propriétaires · Conciergeries : 30 jours offerts
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------- PREUVE */}
      <section className="trust">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item">
              <span className="gold-rule" />
              <span className="trust-num">40+</span>
              <span className="trust-label">logements pilotés chaque jour</span>
            </div>
            <div className="trust-item center">
              <span className="gold-rule" />
              <span className="trust-num">30+</span>
              <span className="trust-label">prestataires dans l&apos;équipe</span>
            </div>
            <div className="trust-item end">
              <span className="gold-rule" />
              <span className="trust-num">1 000+</span>
              <span className="trust-label">commentaires voyageurs derrière la méthode</span>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 00 TOUT-EN-UN */}
      <section className="bg-ivoire">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              Tout-en-un <span className="or-mark">—</span> Économies &amp; temps gagné
            </p>
            <h2 className="title">
              Six logiciels à payer. <em>Ou un seul.</em>
            </h2>
            <p className="lede">
              Jusqu&apos;ici, faire tourner une conciergerie, c&apos;était un abonnement par besoin, des
              données recopiées d&apos;un outil à l&apos;autre, et des soirées à tout recouper. Ici, tout est
              inclus, et tout se parle.
            </p>
            <span className="gold-rule" />
          </div>

          <div className="fca-vs">
            <div>
              <span className="h">Avant</span>
              <ul>
                <li><s>Un channel manager</s><span>abonnement</span></li>
                <li><s>Un logiciel de prix</s><span>abonnement</span></li>
                <li><s>Une boutique d&apos;extras</s><span>abonnement</span></li>
                <li><s>Un planning des ménages</s><span>abonnement</span></li>
                <li><s>Un outil pour les courses et le linge</s><span>tableur</span></li>
                <li><s>Un livret d&apos;accueil numérique</s><span>abonnement</span></li>
                <li><s>Les factures propriétaires et prestataires</s><span>à la main</span></li>
              </ul>
              <span className="tot">Cinq à six factures par mois.</span>
            </div>
            <div className="us">
              <span className="h">Avec Full Conciergerie</span>
              <ul>
                <li>Channel manager certifié <b>INCLUS</b></li>
                <li>Prix et règles de réservation <b>INCLUS</b></li>
                <li>Boutique d&apos;extras voyageurs <b>INCLUS</b></li>
                <li>Missions, prestataires, rapports photo <b>INCLUS</b></li>
                <li>Courses, réassorts et linge <b>INCLUS</b></li>
                <li>Livret d&apos;accueil avec assistant IA <b>INCLUS</b></li>
                <li>Factures propriétaires, prestataires, voyageurs <b>INCLUS</b></li>
              </ul>
              <span className="tot">Un seul outil. Des heures rendues chaque semaine.</span>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------- 01 CHANNEL MANAGER */}
      <section className="bg-charbon">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              01 <span className="or-mark">—</span> Full Channex · Channel manager certifié
            </p>
            <h2 className="title">
              Toutes vos plateformes, <em>branchées en direct.</em>
            </h2>
            <p className="lede">
              Le channel manager n&apos;est plus un abonnement de plus : Full Channex est intégré à
              l&apos;application, et il a passé la certification officielle de
              connexion aux plateformes : Airbnb, Booking.com, Expedia, Vrbo, Agoda, Google et bien d&apos;autres.
            </p>
            <span className="gold-rule" />
          </div>

          <div className="fca-split">
            <div className="fca-mock dark">
              <div className="fca-bar">
                <span className="fca-dot" />
                <span className="fca-dot" />
                <span className="fca-dot" />
                <span className="fca-bar-t">Full Channex — samedi 19 décembre</span>
              </div>
              <div className="fca-cal">
                <div className="fca-cal-row">
                  <span className="n">Studio Pont-Neuf</span>
                  <span className="p">46 €</span>
                  <span className="src"><span className="fca-src">AIRBNB</span><span className="fca-src">BOOKING</span></span>
                  <span className="c">Réservé · ménage créé pour Camille</span>
                </div>
                <div className="fca-cal-row">
                  <span className="n">Le Clos des Tanneurs</span>
                  <span className="p">128 €</span>
                  <span className="src"><span className="fca-src">EXPEDIA</span><span className="fca-src">VRBO</span></span>
                  <span className="c">Libre · minimum 2 nuits, nuit isolée vendable</span>
                </div>
                <div className="fca-cal-row">
                  <span className="n">Villa Belvédère</span>
                  <span className="p">—</span>
                  <span className="src"><span className="fca-src">FERMÉ</span></span>
                  <span className="c">Bloqué par l&apos;assistant · séjour du propriétaire</span>
                </div>
              </div>
              <div className="fca-sync">
                <span>Dernière synchro</span>
                <b>il y a 4 s</b>
              </div>
            </div>

            <div className="fca-prose">
              <h3>Une réservation tombe. Tout le reste suit.</h3>
              <p>
                Disponibilités, <strong>prix par nuit</strong>, durée minimale, heure limite de réservation
                du jour même, nuits isolées entre deux séjours : vous réglez tout depuis l&apos;application, et
                c&apos;est poussé <strong>en direct</strong> sur Airbnb, Booking.com, Expedia, Vrbo, Agoda et les autres. Plus de double
                réservation, plus de calendrier oublié.
              </p>
              <p>
                Dès qu&apos;un voyageur réserve, vous êtes <strong>notifié</strong>, la mission ménage se crée
                toute seule et part au bon prestataire. Les messages des voyageurs de toutes les plateformes
                arrivent <strong>dans la même messagerie</strong> que votre équipe.
              </p>
              <p>
                Et la facture du voyageur, taxe de séjour comprise, sort <strong>en un clic</strong>, à
                partir des montants de la réservation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------- 02 ASSISTANT IA */}
      <section className="bg-sable">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              02 <span className="or-mark">—</span> Assistant IA
            </p>
            <h2 className="title">
              Vous parlez. <em>Il exécute.</em>
            </h2>
            <span className="gold-rule" />
          </div>

          <div className="fca-split">
            <div className="fca-prose">
              <h3>Pas un chatbot qui répond. Un assistant qui agit.</h3>
              <p>
                Dans l&apos;application, au bureau comme sur votre téléphone, vous lui écrivez ou vous lui
                dictez ce que vous voulez : <strong>fermer ou rouvrir des dates</strong>, écrire à un
                voyageur, retrouver un séjour, savoir qui fait le ménage demain.
              </p>
              <p>
                Il prépare l&apos;action, vous montre un <strong>aperçu</strong>, et attend votre «&nbsp;Confirmer&nbsp;».
                Rien ne part sans vous, et tout est gardé dans un journal.
              </p>
              <p>
                Côté voyageurs, le livret répond jour et nuit. Et quand il ne sait pas, <strong>vous êtes
                prévenu dans la minute</strong>, dans l&apos;application ou sur Telegram, pour répondre
                vous-même. Et si vous le souhaitez, vous pouvez <strong>connecter l&apos;application à votre propre
                intelligence artificielle</strong>.
              </p>
            </div>

            <div className="fca-phone">
              <div className="top">Assistant · Full Conciergerie</div>
              <div className="fca-chat">
                <div className="fca-bubble out">
                  <span className="who">Vous</span>
                  Ferme le Studio Pont-Neuf du 20 au 21 décembre, c&apos;est pour ma famille.
                </div>
                <div className="fca-bubble in">
                  <span className="who">Assistant</span>
                  C&apos;est noté. Voici ce que je vais faire — toutes vos plateformes seront mises à jour.
                </div>
              </div>
              <div className="fca-action">
                <span className="h">Aperçu de l&apos;action</span>
                <span className="t">Fermer Studio Pont-Neuf · nuits du 20 et du 21 décembre · toutes les plateformes</span>
                <div className="b">
                  <span className="ok">Confirmer</span>
                  <span className="no">Annuler</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- 03 FACTURATION */}
      <section className="bg-ivoire">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              03 <span className="or-mark">—</span> Facturation
            </p>
            <h2 className="title">
              Le 1er du mois ne vous prendra <em>plus la soirée.</em>
            </h2>
            <p className="lede">
              Factures des propriétaires, paiements des prestataires, factures des voyageurs : tout est
              calculé à partir des missions réellement faites. Vous vérifiez, vous validez, c&apos;est envoyé
              dans votre logiciel comptable.
            </p>
            <span className="gold-rule" />
          </div>

          <div className="fca-split">
            <div className="fca-mock">
              <div className="fca-bar">
                <span className="fca-dot" />
                <span className="fca-dot" />
                <span className="fca-dot" />
                <span className="fca-bar-t">Facturation du mois — novembre</span>
              </div>
              <div className="fca-body">
                <div className="fca-rows">
                  <div className="fca-row">
                    <span className="n">Propriétaire · Villa Belvédère</span>
                    <span className="a">1 284,00 €</span>
                    <span className="c">Commission + 4 ménages + réassorts</span>
                  </div>
                  <div className="fca-row">
                    <span className="n">Prestataire · Camille</span>
                    <span className="a">612,00 €</span>
                    <span className="c">17 missions validées avec rapport photo</span>
                  </div>
                  <div className="fca-row">
                    <span className="n">Voyageurs · 23 séjours</span>
                    <span className="a">23 factures</span>
                    <span className="c">Taxe de séjour sur une ligne à part</span>
                  </div>
                </div>
                <div className="fca-total">
                  <span className="l">Statut</span>
                  <span className="v">Prêt à vérifier</span>
                </div>
              </div>
            </div>

            <div className="fca-prose">
              <h3>Vous ne faites plus les factures. Vous les vérifiez.</h3>
              <p>
                <strong>Propriétaires d&apos;un côté, prestataires de l&apos;autre</strong> : chaque mois, les
                montants se calculent à partir des missions validées, des commissions et des réassorts. Plus
                de soirée à recouper un planning, des messages et un tableur.
              </p>
              <p>
                Un coup d&apos;œil, un clic, et les factures partent en brouillon dans votre{' '}
                <strong>logiciel comptable</strong> (Pennylane aujourd&apos;hui, d&apos;autres connecteurs
                arrivent). Le détail est visible ligne par ligne : le propriétaire ne conteste plus un total,
                il lit un décompte.
              </p>
              <p>
                Vous lavez le linge vous-même ? Les kits sont comptés aussi, logement par logement, à partir
                des départs réels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ 02 PILOTAGE */}
      <section className="bg-sable">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              04 <span className="or-mark">—</span> Pilotage
            </p>
            <h2 className="title">
              Un tableau de bord qui vous dit <em>ce qui va casser demain.</em>
            </h2>
            <span className="gold-rule" />
          </div>

          <div className="fca-split">
            <div className="fca-prose">
              <h3>Un tableur range. Celui-ci alerte.</h3>
              <p>
                À l&apos;ouverture, vous ne voyez pas des données : vous voyez{' '}
                <strong>ce qui n&apos;est pas réglé</strong>. Les missions du jour, celles qui restent, et
                surtout celles qui n&apos;ont encore personne en face.
              </p>
              <p>
                C&apos;est la différence que tout le monde sent sans savoir la nommer quand on demande
                pourquoi un tableur ne suffit plus. Un tableur attend qu&apos;on lui pose la bonne question.
                Une rotation sans prestataire à J-1, elle, ne se pose pas : elle se règle.
              </p>
              <p>
                Le planning est relié à <strong>Full Channex</strong>, notre channel manager certifié : les
                arrivées et les départs remontent seuls, et les missions se créent avec eux. Vous avez déjà
                un autre outil ? On s&apos;y synchronise aussi.
              </p>
            </div>

            <div className="fca-mock dark">
              <div className="fca-bar">
                <span className="fca-dot" />
                <span className="fca-dot" />
                <span className="fca-dot" />
                <span className="fca-bar-t">Tableau de bord — aujourd&apos;hui</span>
              </div>
              <div className="fca-kpis">
                <div className="fca-kpi">
                  <span className="l">Aujourd&apos;hui</span>
                  <span className="v">11</span>
                  <span className="s">faites · 0 restante</span>
                </div>
                <div className="fca-kpi alert">
                  <span className="l">À réassigner</span>
                  <span className="v">7</span>
                  <span className="s">sans prestataire</span>
                </div>
                <div className="fca-kpi">
                  <span className="l">Cette semaine</span>
                  <span className="v">33</span>
                  <span className="s">à faire sous 7 jours</span>
                </div>
                <div className="fca-kpi">
                  <span className="l">Prestataires</span>
                  <span className="v">26</span>
                  <span className="s">actifs dans l&apos;équipe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- 03 APP TERRAIN */}
      <section className="bg-charbon">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              05 <span className="or-mark">—</span> Terrain
            </p>
            <h2 className="title">
              Vos prestataires ont <em>leur propre application.</em>
            </h2>
            <span className="gold-rule" />
          </div>

          <div className="fca-split">
            <div className="fca-phone">
              <div className="top">Full Conciergerie · Prestataire</div>
              <div className="fca-mission">
                <span className="when">Demain · 11h00 — Check-out</span>
                <span className="name">Le Clos des Tanneurs</span>
                <span className="addr">Nevers · 3 chambres · 5 voyageurs</span>
                <div className="fca-chips">
                  <span className="fca-chip done">✓ Ménage</span>
                  <span className="fca-chip done">✓ Linge changé</span>
                  <span className="fca-chip">Réassort café</span>
                </div>
                <div className="fca-shot">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="fca-stamp">3 photos · 14 sept. 2026, 12:41</span>
                <div className="fca-cta-mock">Terminer la mission</div>
              </div>
            </div>

            <div className="fca-prose">
              <h3>Le bureau et le terrain, deux outils, une seule vérité.</h3>
              <p>
                Le prestataire reçoit ses missions, coche ce qui est fait, signale ce qui manque et
                photographie ce qu&apos;il trouve. Ni tableur à remplir, ni groupe de messagerie à
                dépouiller le soir.
              </p>
              <p>
                Chaque passage laisse un <strong>rapport horodaté avec photos</strong>. Le jour où un
                voyageur conteste un état des lieux ou une dégradation, vous ne discutez pas de mémoire :
                vous ouvrez le rapport. C&apos;est daté, c&apos;est illustré, et ça clôt la conversation.
              </p>
              <p>
                Le prix n&apos;est pas imposé à sens unique : si un logement demande plus de travail, le
                prestataire fait une <strong>contre-offre motivée</strong>, et le propriétaire l&apos;accepte
                ou la refuse en un clic. Six métiers sont gérés — ménage, linge, bricolage, espaces verts,
                débarras, check-in — et chaque prestataire ne voit que ce qui le concerne.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------- 04 MESSAGERIE & NOTIFS */}
      <section className="bg-ivoire">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              06 <span className="or-mark">—</span> Messagerie &amp; notifications
            </p>
            <h2 className="title">
              Une seule messagerie, <em>et rien ne vous échappe.</em>
            </h2>
            <span className="gold-rule" />
          </div>

          <div className="fca-split">
            <div className="fca-prose">
              <h3>Fini les groupes WhatsApp à dépouiller le soir.</h3>
              <p>
                Gestionnaire, prestataires et propriétaires échangent <strong>dans l&apos;application</strong>,
                chaque message rattaché à sa mission. Les messages des voyageurs <strong>de toutes vos
                plateformes</strong> y arrivent aussi, avec une alerte. L&apos;historique reste, même quand
                l&apos;équipe change.
              </p>
              <p>
                Les notifications arrivent tout de suite, <strong>dans l&apos;application sur votre téléphone
                ou sur Telegram</strong> — au choix, ou les deux. Sans SMS payant, sans rien à installer
                depuis un store.
              </p>
              <p>
                Les questions qui reviennent — où récupérer le linge, qui fournit les produits — reçoivent
                une <strong>réponse automatique</strong> avec votre procédure. Et la messagerie repère les
                échanges de coordonnées qui contourneraient la plateforme.
              </p>
            </div>

            <div className="fca-phone">
              <div className="top">Messagerie · Prestataire</div>
              <div className="fca-chat">
                <div className="fca-bubble out">
                  <span className="who">Prestataire</span>
                  Bonjour, où est-ce que je récupère le linge pour demain ?
                </div>
                <div className="fca-bubble in">
                  <span className="who">Réponse automatique</span>
                  Le linge propre est à la laverie, dans le sac bleu au nom du logement. Code de la boîte
                  à clés sur votre fiche mission.
                </div>
                <div className="fca-bubble in">
                  <span className="who">Gestionnaire</span>
                  Je serai là à 10 h pour vous briefer 👍
                </div>
              </div>
              <div className="fca-notif">
                <span className="ic">🔔</span>
                <span className="t">
                  <b>Nouvelle mission disponible</b>
                  Le Clos des Tanneurs · demain 11 h
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ 05 AVIS VOYAGEURS */}
      <section className="bg-sable">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              07 <span className="or-mark">—</span> Avis voyageurs
            </p>
            <h2 className="title">
              Chaque note va <em>à la bonne personne.</em>
            </h2>
            <span className="gold-rule" />
          </div>

          <div className="fca-split">
            <div className="fca-mock">
              <div className="fca-bar">
                <span className="fca-dot" />
                <span className="fca-dot" />
                <span className="fca-dot" />
                <span className="fca-bar-t">Avis du mois — septembre</span>
              </div>
              <div className="fca-body">
                <div className="fca-rates">
                  <div className="fca-rate">
                    <span className="k key">🧹 Propreté à l&apos;arrivée</span>
                    <span className="n">4,9</span>
                    <span className="bar key"><i style={{ width: '98%' }} /></span>
                  </div>
                  <div className="fca-rate">
                    <span className="k">🔑 Arrivée</span>
                    <span className="n">4,8</span>
                    <span className="bar"><i style={{ width: '96%' }} /></span>
                  </div>
                  <div className="fca-rate">
                    <span className="k">🏠 Logement et équipements</span>
                    <span className="n">4,6</span>
                    <span className="bar"><i style={{ width: '92%' }} /></span>
                  </div>
                  <div className="fca-rate">
                    <span className="k">📍 Emplacement</span>
                    <span className="n">4,7</span>
                    <span className="bar"><i style={{ width: '94%' }} /></span>
                  </div>
                  <div className="fca-rate">
                    <span className="k">✨ Autre chose</span>
                    <span className="n">5,0</span>
                    <span className="bar"><i style={{ width: '100%' }} /></span>
                  </div>
                </div>
                <div className="fca-rank">
                  <div className="r">Notes ménage — Camille <b>4,95 · 12 notes</b></div>
                  <div className="r">Notes ménage — Sofiane <b>4,80 · 9 notes</b></div>
                </div>
              </div>
            </div>

            <div className="fca-prose">
              <h3>Vos prestataires savent que le voyageur les note.</h3>
              <p>
                Le vrai problème des conciergeries qui travaillent avec des prestataires, c&apos;est
                l&apos;effort inégal d&apos;un passage à l&apos;autre. Ici, <strong>chaque ménage est jugé par
                le voyageur qui arrive</strong> : vous voyez qui tient le niveau, et chacun le sait.
              </p>
              <p>
                La veille de son départ, le voyageur note <strong>cinq sujets</strong> : la propreté à son
                arrivée, son arrivée, le logement et ses équipements, l&apos;emplacement, et ce qu&apos;il
                veut ajouter. Un wifi capricieux ne pénalise plus celle qui a fait le ménage.
              </p>
              <p>
                La note de propreté va au prestataire qui a <strong>préparé le logement pour ce
                voyageur</strong> — pas à celui qui passera après son départ. Chaque mois, le répertoire
                des notes ménage par prestataire vous sert de base pour vos <strong>primes</strong>.
              </p>
              <p>
                Une note de propreté basse ? Vous êtes prévenu dans la minute, avec le nom du logement et
                la remarque du voyageur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- 06 EXTRAS */}
      <section className="bg-charbon">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              08 <span className="or-mark">—</span> Extras voyageurs
            </p>
            <h2 className="title">
              Vos voyageurs commandent, <em>vous encaissez.</em>
            </h2>
            <span className="gold-rule" />
          </div>

          <div className="fca-split">
            <div className="fca-prose">
              <h3>Le petit plus du séjour, payé en ligne avant d&apos;arriver.</h3>
              <p>
                Depuis sa page de séjour, le voyageur commande ce que vous proposez :{' '}
                <strong>arrivée anticipée, départ tardif, petit-déjeuner, planche apéritive, ménage en
                cours de séjour, location de vélo…</strong>
              </p>
              <p>
                Vous fixez le prix, le délai de prévenance et, si besoin, votre validation avant
                paiement. Le paiement est en ligne ; vous recevez la commande et, pour ce que vous ne
                faites pas vous-même, l&apos;application peut prévenir votre partenaire.
              </p>
              <p>
                Des revenus en plus par séjour, sans relance ni encaissement à la main.
              </p>
            </div>

            <div className="fca-mock dark">
              <div className="fca-bar">
                <span className="fca-dot" />
                <span className="fca-dot" />
                <span className="fca-dot" />
                <span className="fca-bar-t">Page séjour — extras</span>
              </div>
              <div className="fca-extras">
                <div className="fca-extra">
                  <span className="e">🕐</span>
                  <span className="l">Arrivée anticipée</span>
                  <span className="d">Sous réserve de validation</span>
                </div>
                <div className="fca-extra">
                  <span className="e">🕰️</span>
                  <span className="l">Départ tardif</span>
                  <span className="d">2 heures de plus</span>
                </div>
                <div className="fca-extra">
                  <span className="e">🥐</span>
                  <span className="l">Petit-déjeuner</span>
                  <span className="d">Livré le matin</span>
                </div>
                <div className="fca-extra">
                  <span className="e">🧹</span>
                  <span className="l">Ménage en cours de séjour</span>
                  <span className="d">Pour les longs séjours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- 04 DEDANS */}
      <section className="bg-ivoire" id="dedans">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              09 <span className="or-mark">—</span> Le contenu
            </p>
            <h2 className="title">
              Ce qu&apos;il y a <em>dedans.</em>
            </h2>
            <p className="lede">
              Cinq espaces, construits dans l&apos;ordre où les problèmes sont apparus chez nous.
            </p>
            <span className="gold-rule" />
          </div>

          <div className="fca-grid">
            <div className="fca-cell">
              <span className="h">Terrain</span>
              <ul>
                <li>Logements et fiches détaillées</li>
                <li>Planning et missions</li>
                <li>Channel manager certifié multi-plateformes</li>
                <li>Prix, durées minimales, fermetures de dates</li>
                <li>Messagerie équipe + voyageurs de toutes les plateformes</li>
                <li>Assistant IA qui agit, avec confirmation</li>
                <li>Avis voyageurs en 5 catégories</li>
                <li>Incidents</li>
              </ul>
            </div>
            <div className="fca-cell">
              <span className="h">Équipe</span>
              <ul>
                <li>Prestataires et spécialités</li>
                <li>Rémunérations et commissions</li>
                <li>Notes ménage du mois, pour les primes</li>
                <li>Candidatures</li>
                <li>Vérification d&apos;identité</li>
                <li>Invitation par lien sécurisé</li>
              </ul>
            </div>
            <div className="fca-cell">
              <span className="h">Propriétaires</span>
              <ul>
                <li>Fiches propriétaires</li>
                <li>Facturation mensuelle automatique</li>
                <li>Factures voyageurs en un clic</li>
                <li>Contre-offres à valider en un clic</li>
                <li>Extras vendus aux voyageurs</li>
                <li>Suivi des demandes entrantes</li>
                <li>Comptabilité</li>
              </ul>
            </div>
            <div className="fca-cell">
              <span className="h">Logistique</span>
              <ul>
                <li>Packs linge par logement</li>
                <li>Linge à laver en priorité, selon les arrivées</li>
                <li>Suivi du linge en circulation</li>
                <li>Courses et réassorts</li>
                <li>Dépôt chez nos partenaires ou en point relais</li>
              </ul>
            </div>
            <div className="fca-cell">
              <span className="h">Matériel</span>
              <ul>
                <li>Inventaire par logement</li>
                <li>Ce qui manque, signalé du terrain</li>
                <li>Ce qui est à remplacer</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ 05 LES PLUS */}
      <section className="bg-sable">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              10 <span className="or-mark">—</span> Ce qui fait la différence
            </p>
            <h2 className="title">
              Quatre choses absentes <em>des logiciels génériques.</em>
            </h2>
            <p className="lede">
              Elles ne viennent pas d&apos;un cahier des charges, mais de journées où quelque chose nous a
              manqué.
            </p>
            <span className="gold-rule" />
          </div>

          <div className="fca-plus">
            <article>
              <span className="num">01</span>
              <h3>Le livret d&apos;accueil numérique, avec assistant IA</h3>
              <p>
                Le voyageur pose sa question à n&apos;importe quelle heure — le code du portail, le
                fonctionnement du chauffage, le jour des poubelles — et l&apos;assistant répond à partir du
                livret de ce logement précis. Vous dormez, l&apos;accueil continue. Il est en option, avec
                30 jours offerts.
              </p>
            </article>
            <article>
              <span className="num">02</span>
              <h3>Des partenaires locaux à présenter aux voyageurs</h3>
              <p>
                Commerçants et artisans de la région déposent leurs <strong>coupons de réduction</strong>
                dans le livret. Le voyageur arrive quelque part, pas seulement dans un logement : il repart
                avec le sentiment d&apos;avoir été reçu, le commerçant gagne un client, et une partie du
                chiffre revient.
              </p>
            </article>
            <article>
              <span className="num">03</span>
              <h3>Le dépannage de réassort à l&apos;unité</h3>
              <p>
                Il manque une housse, trois capsules, un rouleau de papier un dimanche à 18 h. Vous
                commandez la pièce, pas le carton de cinquante. Le prestataire la signale depuis le terrain,
                elle part avec le pack du logement.
              </p>
            </article>
            <article>
              <span className="num">04</span>
              <h3>Le linge, partout en France</h3>
              <p>
                Le linge sale est <strong>déposé chez nos partenaires ou en point relais</strong>, selon la
                formule choisie : avec repassage ou sans. Et si vous le lavez vous-même, l&apos;application
                vous montre <strong>quel linge laver en premier</strong>, selon les prochaines arrivées. Ce
                qui part, ce qui revient, ce qui circule : tout vit dans l&apos;application, et le linge cesse d&apos;être le point aveugle de votre
                marge.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------- 09 COMMUNAUTÉ */}
      <section className="bg-charbon">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              11 <span className="or-mark">—</span> La communauté Full Conciergerie
            </p>
            <h2 className="title">
              Votre conciergerie, votre marque. <em>Notre outil.</em>
            </h2>
            <p className="lede">
              La communauté Full Conciergerie réunit des conciergeries indépendantes qui travaillent avec
              nos méthodes et notre logiciel, chacune sous son propre nom.
            </p>
            <span className="gold-rule" />
          </div>

          <div className="fca-plus">
            <article>
              <span className="num">01</span>
              <h3>Tout est à votre nom</h3>
              <p>
                Livret d&apos;accueil, page voyageur, emails et alertes s&apos;affichent au nom de votre
                conciergerie, avec votre téléphone. Vos voyageurs et vos propriétaires ne voient que vous.
              </p>
            </article>
            <article>
              <span className="num">02</span>
              <h3>Votre espace, vos données</h3>
              <p>
                Vos propriétaires, votre équipe invitée par lien, vos logements, vos extras et vos avis
                voyageurs, séparés de ceux des autres conciergeries. Personne d&apos;autre n&apos;y a accès.
              </p>
            </article>
            <article>
              <span className="num">03</span>
              <h3>Un réseau derrière vous</h3>
              <p>
                Des prestataires disponibles quand votre équipe ne suffit pas, une solution linge adaptée
                à votre organisation, et l&apos;accompagnement de ceux qui font tourner la méthode chaque
                jour à Nevers.
              </p>
            </article>
          </div>

          <div className="hero-actions" style={{ marginTop: 'clamp(32px,4vw,48px)' }}>
            <a className="btn btn-gold" href="https://fullconciergerie.fr/inscription">
              Rejoindre la communauté <span className="arrow">→</span>
            </a>
          </div>
          <p className="fca-note">30 jours offerts sur tout votre portefeuille · Migration offerte · Sans engagement</p>
        </div>
      </section>

      {/* ----------------------------------------------------- 10 COMMENCER */}
      <section className="bg-ivoire">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">
              12 <span className="or-mark">—</span> Commencer
            </p>
            <h2 className="title">
              Trois façons <em>d&apos;entrer.</em>
            </h2>
            <p className="lede">
              Le principe tient en une phrase : celui qui gère le logement règle le pourcentage. Le
              propriétaire s&apos;il gère seul son Airbnb, la conciergerie si elle en a la gestion complète.
              Le prestataire, lui, ne paie jamais rien.
            </p>
            <span className="gold-rule" />
          </div>

          <div className="fca-offers">
            <div className="fca-offer gold">
              <span className="tag">Vous êtes propriétaire</span>
              <h3>Votre première mission, sans frais de plateforme.</h3>
              <p>
                Vous créez votre compte, vous ajoutez votre logement, et vous lancez votre première rotation
                sans frais de plateforme. Vous jugez sur pièce, pas sur une démonstration.
              </p>
              <p>
                Ensuite, l&apos;outil reste sans abonnement : seul un léger pourcentage s&apos;ajoute aux
                missions que vous lancez, prélevé après la mission seulement.
              </p>
              <p className="price">
                Première mission <em>sans frais de plateforme</em>
              </p>
              <div className="go">
                <a className="btn btn-gold" href="https://fullconciergerie.fr/login">
                  Créer mon compte <span className="arrow">→</span>
                </a>
              </div>
            </div>

            <div className="fca-offer">
              <span className="tag">Vous êtes une conciergerie</span>
              <h3>Rejoignez la communauté, gardez votre nom.</h3>
              <p>
                Votre espace de gestion à votre marque : vos logements, vos prestataires, vos propriétaires,
                le planning, la messagerie, les avis et la facturation. Rien à installer.
              </p>
              <p>
                Vous essayez sur l&apos;ensemble de vos logements avant de vous engager.
              </p>
              <p className="migr">
                <strong>Migration offerte.</strong> Vous venez d&apos;un autre logiciel (SuperHote, Smoobu,
                Lodgify, Beds24…) : nous reprenons gratuitement vos logements, réservations, propriétaires
                et prestataires.
              </p>
              <p className="price">
                30 jours <em>offerts</em>
              </p>
              <div className="go">
                <a className="btn btn-gold-outline" href="https://fullconciergerie.fr/inscription">
                  Rejoindre la communauté <span className="arrow">→</span>
                </a>
              </div>
            </div>

            <div className="fca-offer">
              <span className="tag">Vous êtes prestataire ou artisan</span>
              <h3>Vous ne payez rien. Jamais.</h3>
              <p>
                Vous recevez vos missions sur votre téléphone, vous cochez ce qui est fait, vous
                photographiez, vous validez. Vos rémunérations sont suivies dans l&apos;outil, et réglées par
                la conciergerie ou le propriétaire.
              </p>
              <p>
                Six métiers : ménage, linge, bricolage, espaces verts, débarras, check-in. Vous ne voyez que
                ce qui vous concerne.
              </p>
              <p className="price">
                Toujours <em>gratuit</em>
              </p>
              <div className="go">
                <Link className="btn btn-gold-outline" href="/devenir-prestataire">
                  Proposer mes services <span className="arrow">→</span>
                </Link>
              </div>
            </div>
          </div>

          <p className="fca-note">
            Vous préférez en parler d&apos;abord ? 03 76 15 02 29 — du lundi au samedi
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------- FAQ */}
      <section className="bg-sable" id="changer-de-logiciel">
        <div className="container">
          <div className="faq-grid">
            <div className="section-head">
              <p className="eyebrow">
                13 <span className="or-mark">—</span> Questions fréquentes
              </p>
              <h2 className="title">
                Changer de logiciel, <em>sans tout ressaisir.</em>
              </h2>
              <span className="gold-rule" />
            </div>
            <div className="faq-list">
              {FAQ.map((f, i) => (
                <details key={f.q} className="faq-item" style={{ padding: '24px 0' }} open={i === 0}>
                  <summary
                    className="faq-q"
                    style={{ listStyle: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}
                  >
                    <span>{f.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </summary>
                  <div className="faq-a-inner" style={{ paddingTop: '16px' }}>{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }),
        }}
      />

      {/* -------------------------------------------------------- CTA FINAL */}
      <section className="final-cta">
        <div className="container">
          <p className="eyebrow">
            Full Conciergerie <span className="or-mark">—</span> Nevers
          </p>
          <h2>
            Certifié par les plateformes.
            <br />
            <em>Écrit par ceux qui font le ménage.</em>
          </h2>
          <p>
            Nous n&apos;avons pas conçu ce logiciel pour le vendre. Nous l&apos;avons conçu parce que nous en
            avions besoin, et il tient parce qu&apos;il tourne tous les jours chez nous — jusqu&apos;à la
            connexion directe avec Airbnb, Booking.com et les autres plateformes. Si votre conciergerie ressemble à la nôtre, il
            vous ira.
          </p>
          <span className="gold-rule" />
          <div className="actions">
            <a className="btn btn-gold" href="https://fullconciergerie.fr/demo">
              Essayer la démo, sans inscription <span className="arrow">→</span>
            </a>
            <a className="btn btn-ghost-light" href="https://fullconciergerie.fr/login">
              Créer mon compte <span className="arrow">→</span>
            </a>
            <Link className="btn btn-ghost-light" href="/estimation">
              Estimer mes revenus <span className="arrow">→</span>
            </Link>
            <Link className="btn btn-ghost-light" href="/lancer-une-conciergerie">
              Lancer ma conciergerie <span className="arrow">→</span>
            </Link>
          </div>
          <p className="fca-demo-note">
            Un espace déjà rempli, rien n&apos;est envoyé. Créez votre compte quand vous voulez.
          </p>
        </div>
      </section>
    </>
  );
}
