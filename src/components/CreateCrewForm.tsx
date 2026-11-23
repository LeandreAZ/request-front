import { type SyntheticEvent, useState } from "react";
import { CrewActionError, useCreateCrew } from "../hunts/crewActions";
import type { Hunt } from "../hunts/hunt";
import TextField from "./TextField";

const LABEL_MAX_LENGTH = 50;
const CODE_MAX_LENGTH = 50;

export default function CreateCrewForm({ hunt, onCreated }: { hunt: Hunt; onCreated: () => void }) {
  const createCrew = useCreateCrew(String(hunt.id));
  const [label, setLabel] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function submit() {
    setError(null);
    setIsLoading(true);
    try {
      await createCrew(label.trim(), code);
      onCreated();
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
    <form className="auth-form crew-room__form" onSubmit={handleSubmit}>
      {error && (
        <p className="auth-form__error" role="alert">
          {error}
        </p>
      )}
      <TextField autoComplete="off" error={null} id="crew-label" label="Nom de l'équipe" maxLength={LABEL_MAX_LENGTH} onChange={setLabel} value={label} />
      <TextField
        autoComplete="off"
        error={null}
        id="crew-code"
        label="Code de l'équipe (4 caractères minimum)"
        maxLength={CODE_MAX_LENGTH}
        onChange={setCode}
        value={code}
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Création…" : "Créer l'équipe"}
      </button>
    </form>
  );
}
