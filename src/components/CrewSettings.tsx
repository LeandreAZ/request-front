import { faGear } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import type { CrewView } from "../hunts/crew";
import PasswordField from "./PasswordField";
import TextField from "./TextField";

interface CrewSettingsProps {
  crew: CrewView;
  isPending: boolean;
  onChangeCode: (password: string) => Promise<boolean>;
  onRename: (label: string) => Promise<boolean>;
}

function RenameForm({ crew, isPending, onRename }: CrewSettingsProps) {
  const [label, setLabel] = useState(crew.label);
  const trimmed = label.trim();

  return (
    <form
      className="auth-form"
      onSubmit={(event) => {
        event.preventDefault();
        onRename(trimmed).catch(() => null);
      }}
    >
      <TextField autoComplete="off" error={null} id="crew-label" label="Nom de l'équipe" maxLength={50} onChange={setLabel} value={label} />
      {/* rien a envoyer si c'est vide ou le meme nom */}
      <button type="submit" disabled={isPending || trimmed === "" || trimmed === crew.label}>
        Renommer
      </button>
    </form>
  );
}

const CODE_MIN_LENGTH = 4;

function CodeForm({ isPending, onChangeCode }: CrewSettingsProps) {
  const [code, setCode] = useState("");

  return (
    <form
      className="auth-form"
      onSubmit={(event) => {
        event.preventDefault();
        onChangeCode(code)
          .then((isSaved) => {
            // on vide le champ que si l'api a dit ok, sinon on laisse corriger
            if (isSaved) setCode("");
          })
          .catch(() => null);
      }}
    >
      <PasswordField autoComplete="new-password" describedBy="crew-code-hint" id="crew-code" label="Nouveau code de l'équipe" onChange={setCode} value={code} />
      <p className="crew-settings__hint" id="crew-code-hint">
        Au moins {CODE_MIN_LENGTH} caractères, sans espace au début ni à la fin. Les membres actuels restent dans l'équipe.
      </p>
      <button type="submit" disabled={isPending || code.length < CODE_MIN_LENGTH}>
        Changer le code
      </button>
    </form>
  );
}

// les réglages que seul le fondateur peut faire
export default function CrewSettings(props: CrewSettingsProps) {
  return (
    <section className="crew-settings" aria-labelledby="crew-settings-title">
      <h3 id="crew-settings-title">
        <FontAwesomeIcon icon={faGear} className="crew-room__icon" /> Gérer l'équipe
      </h3>
      <RenameForm {...props} />
      <CodeForm {...props} />
    </section>
  );
}
