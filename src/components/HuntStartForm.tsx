import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { type SyntheticEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LOCATION_MESSAGES, LocationError, requestPosition } from "../hunts/geolocation";
import type { Hunt } from "../hunts/hunt";
import { StartHuntError, useStartHunt } from "../hunts/startHunt";

type Step = "idle" | "locating" | "starting";

interface HuntStartFormProps {
  hunt: Hunt;
  startLabel?: string;
  warning?: string | null;
}

interface AccessCodeFieldProps {
  onChange: (value: string) => void;
  value: string;
}

const BUTTON_LABELS: Record<Step, string> = {
  idle: "Activer la localisation et lancer la chasse",
  locating: "Localisation en cours…",
  starting: "Lancement de la chasse…",
};

const UNEXPECTED_ERROR = "Une erreur inattendue est survenue.";

const isGeolocationSupported = "geolocation" in navigator;

function errorMessage(caught: unknown): string {
  if (caught instanceof LocationError) {
    return LOCATION_MESSAGES[caught.reason];
  }
  if (caught instanceof StartHuntError) {
    return caught.message;
  }

  return UNEXPECTED_ERROR;
}

function LocationIntro() {
  return (
    <>
      <h2>
        <FontAwesomeIcon icon={faLocationDot} className="hunt-start__icon" /> Active ta localisation
      </h2>
      <p>
        Certaines énigmes se valident en te rendant sur place : l'application doit connaître ta position pendant la chasse. Sans localisation, tu ne peux pas
        jouer. Le chronomètre ne démarre qu'une fois la chasse lancée.
      </p>
    </>
  );
}

function AccessCodeField({ onChange, value }: AccessCodeFieldProps) {
  return (
    <label className="hunt-start__code">
      Code d'accès de la chasse
      <input
        type="text"
        autoComplete="off"
        required
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
    </label>
  );
}

export default function HuntStartForm({ hunt, startLabel = BUTTON_LABELS.idle, warning = null }: HuntStartFormProps) {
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
      setError(UNEXPECTED_ERROR);
    });
  }

  const buttonLabel = step === "idle" ? startLabel : BUTTON_LABELS[step];
  const isDisabled = step !== "idle" || !isGeolocationSupported;

  return (
    <form className="hunt-start__location" onSubmit={handleSubmit}>
      <LocationIntro />

      {hunt.isPrivate && <AccessCodeField value={accessCode} onChange={setAccessCode} />}

      {warning !== null && <p className="hunt-start__warning">{warning}</p>}

      {error !== null && (
        <p className="hunt-start__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="hunt-start__submit" disabled={isDisabled}>
        {buttonLabel}
      </button>
    </form>
  );
}
