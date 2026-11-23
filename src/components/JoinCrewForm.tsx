import { type SyntheticEvent, useState } from "react";
import type { CrewView } from "../hunts/crew";
import { CrewActionError, useJoinCrew } from "../hunts/crewActions";
import type { Hunt } from "../hunts/hunt";
import TextField from "./TextField";

const CODE_MAX_LENGTH = 50;

interface JoinCrewFormProps {
  crew: CrewView;
  hunt: Hunt;
  onJoined: () => void;
}

// The field and the submit button: the server ignores the case and the spaces around the code.
function CodeForm({ crew, hunt, onJoined }: JoinCrewFormProps) {
  const joinCrew = useJoinCrew(String(hunt.id));
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function submit() {
    setError(null);
    setIsLoading(true);
    try {
      await joinCrew(crew.id, code);
      onJoined();
    } catch (caught) {
      setError(caught instanceof CrewActionError ? caught.message : "Une erreur inattendue est survenue.");
      setIsLoading(false);
    }
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    submit().catch(() => {
      setError("Une erreur inattendue est survenue.");
      setIsLoading(false);
    });
  }

  return (
    <form className="auth-form crew-room__join" onSubmit={handleSubmit}>
      {error && (
        <p className="auth-form__error" role="alert">
          {error}
        </p>
      )}
      <TextField
        autoComplete="off"
        error={null}
        id={`join-code-${String(crew.id)}`}
        label={`Code de l'équipe « ${crew.label} »`}
        maxLength={CODE_MAX_LENGTH}
        onChange={setCode}
        value={code}
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Connexion à l'équipe…" : "Valider"}
      </button>
    </form>
  );
}

// "Rejoindre" opens the code form. A locked crew (a member started the hunt) and a full crew cannot be joined.
export default function JoinCrewForm({ crew, hunt, onJoined }: JoinCrewFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isClosed = crew.isLocked || crew.placesLeft === 0;

  if (isOpen && !isClosed) {
    return <CodeForm crew={crew} hunt={hunt} onJoined={onJoined} />;
  }
  return (
    <button
      type="button"
      className="button crew-room__join"
      disabled={isClosed}
      aria-expanded={isOpen}
      onClick={() => {
        setIsOpen(true);
      }}
    >
      Rejoindre
    </button>
  );
}
