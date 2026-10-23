import PageBanner from "../components/PageBanner";

export default function HowPage() {
  return (
    <main className="main">
      <PageBanner title="Comment ça marche ?" breadcrumb={[]} />

      <section className="page-container">
        <div className="how-steps">
          {/* Étape 1 */}
          <div className="how-step">
            <div className="how-step__number">1</div>
            <div className="how-step__content">
              <h2 className="how-step__title">Créez votre compte</h2>
              <p className="how-step__description">
                Inscrivez-vous sur la plateforme pour pouvoir sauvegarder votre progression. Votre profil vous permettra de garder une trace de vos réussites et
                d'interagir avec la communauté des chasseurs.
              </p>
            </div>
          </div>

          {/* Étape 2 */}
          <div className="how-step">
            <div className="how-step__number">2</div>
            <div className="how-step__content">
              <h2 className="how-step__title">Rejoignez un "Crew"</h2>
              <p className="how-step__description">
                L'aventure est conçue pour être vécue en équipe ! Créez votre propre équipe (Crew) et invitez vos amis, ou rejoignez un Crew existant pour
                affronter les chasses à plusieurs cerveaux.
              </p>
            </div>
          </div>

          {/* Étape 3 */}
          <div className="how-step">
            <div className="how-step__number">3</div>
            <div className="how-step__content">
              <h2 className="how-step__title">Choisissez une chasse</h2>
              <p className="how-step__description">
                Parcourez la liste des chasses au trésor disponibles. Consultez la difficulté, le thème et le scénario pour choisir l'aventure qui correspond le
                mieux à votre équipe.
              </p>
            </div>
          </div>

          {/* Étape 4 */}
          <div className="how-step">
            <div className="how-step__number">4</div>
            <div className="how-step__content">
              <h2 className="how-step__title">Résolvez les énigmes</h2>
              <p className="how-step__description">
                C'est ici que le vrai jeu commence. Analysez les indices, collaborez avec votre Crew et soumettez la bonne réponse pour valider l'énigme et
                progresser jusqu'à la fin de la chasse.
              </p>
            </div>
          </div>

          {/* Étape 5 */}
          <div className="how-step">
            <div className="how-step__number">5</div>
            <div className="how-step__content">
              <h2 className="how-step__title">Gravissez le classement</h2>
              <p className="how-step__description">
                Terminez les chasses le plus rapidement possible pour gagner un maximum de points. Comparez le score de votre Crew avec les autres équipes dans
                le Leaderboard mondial !
              </p>
            </div>
          </div>
        </div>

        {/* Bouton d'action final */}
        <div className="how-steps__cta">
          <a href="/hunts" className="button home-hero__btn-primary">
            Voir les chasses disponibles
          </a>
        </div>
      </section>
    </main>
  );
}
