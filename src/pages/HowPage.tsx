import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { PLAYER_FAQ } from "../faq/playerFaq";

// FAQ of the players: each question opens and closes its answer with the native <details> element.
export default function HowPage() {
  return (
    <>
      <PageBanner title="Questions fréquentes">
        <p>Tout ce qu'il faut savoir pour jouer. Clique sur une question pour afficher sa réponse.</p>
      </PageBanner>

      <section className="page faq">
        {PLAYER_FAQ.map((theme) => (
          <div key={theme.title} className="faq__theme">
            <h2 className="faq__theme-title">{theme.title}</h2>
            {theme.entries.map((entry) => (
              <details key={entry.question} className="faq__item">
                <summary className="faq__question">
                  {entry.question}
                  <FontAwesomeIcon icon={faPlus} className="faq__icon faq__icon--closed" />
                  <FontAwesomeIcon icon={faMinus} className="faq__icon faq__icon--open" />
                </summary>
                <p className="faq__answer">{entry.answer}</p>
              </details>
            ))}
          </div>
        ))}

        <div className="faq__cta">
          <Link to="/hunts" className="button home-hero__btn-primary">
            Voir les chasses disponibles
          </Link>
        </div>
      </section>
    </>
  );
}
