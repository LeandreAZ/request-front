import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

const STEPS = [
  {
    description: "Crée ton compte en quelques secondes, puis choisis une chasse ouverte et lance-toi, en solo ou avec ton équipe.",
    number: "01",
    title: "Inscris-toi",
  },
  {
    description: "Tape une réponse, choisis la bonne proposition, scanne un QR code ou rends-toi sur place : chaque énigme a sa façon de se résoudre.",
    number: "02",
    title: "Résous les énigmes",
  },
  {
    description: "Ton score, c'est ton temps total plus tes malus. Va vite, évite les mauvaises réponses et vise la première place.",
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
              Re'Quest, c'est la chasse au trésor du département informatique de l'IUT de Reims. Résous les énigmes cachées sur le campus, seul ou en équipe, et
              décroche la première place du classement.
            </p>

            <div className="home-hero__actions">
              <Link to="/hunts" className="button home-hero__btn-primary">
                Rejoindre une chasse
              </Link>
              <Link to="/hunts" className="home-hero__btn-secondary">
                Voir les chasses <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-steps">
        <div className="home-steps__header">
          <h2 className="home-steps__title">Trois étapes, un seul objectif : le sommet du classement</h2>
          <p className="home-steps__subtitle">
            Une chasse, c'est une suite d'énigmes à résoudre dans l'ordre, avec un chronomètre qui ne tourne que pendant que tu cherches.
          </p>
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
