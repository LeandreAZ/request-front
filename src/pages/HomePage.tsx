import { faArrowRight, faTrophy } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

const STEPS = [
  {
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    number: "01",
    title: "Inscris-toi",
  },
  {
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.",
    number: "02",
    title: "Résous les énigmes",
  },
  {
    description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
    number: "03",
    title: "Grimpe au classement",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="home-hero">
        <div className="home-hero__container">
          <div className="home-hero__content">
            <h1 className="home-hero__title">Explore ton campus, traque l'énigme, décroche le trésor.</h1>
            <p className="home-hero__subtitle">
              Ce texte présentera brièvement le principe de Re'Quest et invitera l'étudiant à rejoindre une chasse au trésor.
            </p>

            <div className="home-hero__actions">
              <Link to="/hunts" className="button home-hero__btn-primary">
                Rejoindre une chasse
              </Link>
              <Link to="/hunts" className="home-hero__btn-secondary">
                Voir les chasses <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>

            <div className="home-hero__stats">
              <div className="home-stat">
                <div className="home-stat__circle">27</div>
                <span className="home-stat__label">chasses actives</span>
              </div>
              <div className="home-stat__divider" aria-hidden="true" />
              <div className="home-stat">
                <div className="home-stat__circle">1340</div>
                <span className="home-stat__label">étudiants inscrits</span>
              </div>
            </div>
          </div>

          <div className="home-hero__visual" aria-hidden="true">
            <div className="riddle-preview">
              <div className="riddle-preview__timer">
                <span className="riddle-preview__timer-dot" /> 07:42
              </div>

              <div className="riddle-preview__header">
                <div className="riddle-preview__icon" />
                <div>
                  <span className="riddle-preview__badge">ÉNIGME 4 / 9</span>
                  <h2 className="riddle-preview__title">Consectetur Adipiscing</h2>
                </div>
              </div>

              <div className="riddle-preview__grid">
                <span className="riddle-preview__target" />
              </div>

              <p className="riddle-preview__quote">« Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod ? »</p>

              <div className="riddle-preview__progress">
                <div className="riddle-preview__progress-bar" />
              </div>

              <div className="riddle-preview__reward">
                <FontAwesomeIcon icon={faTrophy} /> +250 pts
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-steps">
        <div className="home-steps__header">
          <h2 className="home-steps__title">Trois étapes, un seul objectif : le sommet du classement</h2>
          <p className="home-steps__subtitle">Ce texte décrira le déroulement d'une chasse au trésor en trois étapes.</p>
        </div>

        <ol className="home-steps__grid">
          {STEPS.map((step) => (
            <li key={step.number} className="home-step-card">
              <span className="home-step-card__number">{step.number}</span>
              <h3 className="home-step-card__title">{step.title}</h3>
              <p className="home-step-card__description">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
