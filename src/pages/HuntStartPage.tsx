import { faClock, faLocationDot, faTrophy } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { type SyntheticEvent, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import RankingTable from "../components/RankingTable";
import { LocationError, type LocationFailure, requestPosition } from "../hunts/geolocation";
import { DIFFICULTY_LABELS, formatDuration, type Hunt } from "../hunts/hunt";
import { StartHuntError, useStartHunt } from "../hunts/startHunt";
import { useHunt } from "../hunts/useHunt";
import { useRanking } from "../hunts/useRanking";

type Step = "idle" | "locating" | "starting";

const LOCATION_MESSAGES: Record<LocationFailure, string> = {
  denied:
    "Tu as refusé la localisation. Elle est obligatoire pour jouer : autorise-la pour ce site dans les réglages du navigateur (le cadenas à gauche de l'adresse), puis réessaie.",
  unavailable: "Ta position n'a pas pu être trouvée. Vérifie que la localisation de ton appareil est activée, puis réessaie.",
  unsupported: "Ton navigateur ne permet pas la localisation : utilise un navigateur récent pour jouer.",
};

const BUTTON_LABELS: Record<Step, string> = {
  idle: "Activer la localisation et lancer la chasse",
  locating: "Localisation en cours…",
  starting: "Lancement de la chasse…",
};

const isGeolocationSupported = "geolocation" in navigator;

function errorMessage(caught: unknown): string {
  if (caught instanceof LocationError) return LOCATION_MESSAGES[caught.reason];
  if (caught instanceof StartHuntError) return caught.message;
  return "Une erreur inattendue est survenue.";
}

function HuntSummary({ hunt }: { hunt: Hunt }) {
  return (
    <article className="hunt-start__summary">
      <span className={`hunt-start__badge hunt-start__badge--${hunt.difficulty}`}>{DIFFICULTY_LABELS[hunt.difficulty]}</span>
      <h2>{hunt.label}</h2>
      {hunt.description && <p>{hunt.description}</p>}
      <p className="hunt-start__meta">
        <FontAwesomeIcon icon={faClock} /> Durée estimée {formatDuration(hunt.duration)}
        {hunt.isPrivate && <> · Chasse privée</>}
      </p>
    </article>
  );
}

// The location is required for every hunt: the player only starts once the browser gave a position.
function StartForm({ hunt }: { hunt: Hunt }) {
  const navigate = useNavigate();
  const startHunt = useStartHunt(String(hunt.id));
  const [step, setStep] = useState<Step>("idle");
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState<string | null>(isGeolocationSupported ? null : LOCATION_MESSAGES.unsupported);

  async function start() {
    setError(null);
    setStep("locating");
    try {
      await requestPosition();
      setStep("starting");
      await startHunt(accessCode);
      await navigate(`/hunts/${String(hunt.id)}/riddle`);
    } catch (caught) {
      setError(errorMessage(caught));
      setStep("idle");
    }
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    start().catch(() => {
      setError("Une erreur inattendue est survenue.");
    });
  }

  return (
    <form className="hunt-start__location" onSubmit={handleSubmit}>
      <h2>
        <FontAwesomeIcon icon={faLocationDot} className="hunt-start__icon" /> Active ta localisation
      </h2>
      <p>
        Certaines énigmes se valident en te rendant sur place : l'application doit connaître ta position pendant la chasse. Sans localisation, tu ne peux pas
        jouer. Le chronomètre ne démarre qu'une fois la chasse lancée.
      </p>

      {hunt.isPrivate && (
        <label className="hunt-start__code">
          Code d'accès de la chasse
          <input
            type="text"
            autoComplete="off"
            required
            value={accessCode}
            onChange={(event) => {
              setAccessCode(event.target.value);
            }}
          />
        </label>
      )}

      {error && (
        <p className="hunt-start__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="hunt-start__submit" disabled={step !== "idle" || !isGeolocationSupported}>
        {BUTTON_LABELS[step]}
      </button>
    </form>
  );
}

function HuntRanking({ hunt }: { hunt: Hunt }) {
  const { result, retry } = useRanking(String(hunt.id));

  return (
    <section className="hunt-start__ranking" aria-labelledby="hunt-ranking-title">
      <h2 id="hunt-ranking-title">
        <FontAwesomeIcon icon={faTrophy} className="hunt-start__icon" /> Classement
      </h2>
      {result.status === "loading" && (
        <p className="ranking__message" role="status">
          Chargement du classement…
        </p>
      )}
      {result.status === "error" && (
        <div className="ranking__message" role="alert">
          <p>Impossible de charger le classement. Vérifie ta connexion puis réessaie.</p>
          <button type="button" className="button" onClick={retry}>
            Réessayer
          </button>
        </div>
      )}
      {result.status === "ready" && <RankingTable entries={result.entries} />}
    </section>
  );
}

export default function HuntStartPage() {
  const { huntId } = useParams();
  const { result, retry } = useHunt(huntId);

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Liste des chasses", to: "/hunts" }, { label: "Lancer la chasse" }]}
        caption="Avant de partir"
        title="Prêt à lancer la chasse ?"
      >
        <p>Vérifie la chasse choisie, active ta localisation, puis lance-toi.</p>
      </PageBanner>

      <section className="page hunt-start">
        {result.status === "loading" && (
          <p className="hunts__message" role="status">
            Chargement de la chasse…
          </p>
        )}
        {result.status === "error" && (
          <div className="hunts__message" role="alert">
            <p>Impossible de charger la chasse. Vérifie ta connexion puis réessaie.</p>
            <button type="button" className="button" onClick={retry}>
              Réessayer
            </button>
          </div>
        )}
        {result.status === "not-found" && <p className="hunts__message">Cette chasse n'existe pas.</p>}
        {result.status === "ready" && (
          <>
            <HuntSummary hunt={result.hunt} />
            <StartForm hunt={result.hunt} />
            <HuntRanking hunt={result.hunt} />
          </>
        )}
        <Link to="/hunts" className="button">
          Retour aux chasses
        </Link>
      </section>
    </>
  );
}
