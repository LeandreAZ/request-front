import { type SyntheticEvent, useState } from "react";
import type { Answer, Choice } from "../hunts/riddle";
interface ChoiceAnswerProps {
  choices: Choice[];
  isSending: boolean;
  onSubmit: (answer: Answer) => void;
}

export default function ChoiceAnswer({ choices, isSending, onSubmit }: ChoiceAnswerProps) {
  const [choiceId, setChoiceId] = useState<number | null>(null);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (choiceId !== null) {
      onSubmit({ choiceId });
    }
  }

  return (
    <form className="riddle-answer__form" onSubmit={handleSubmit}>
      <fieldset className="riddle-answer__choices">
        <legend>Choisis une réponse</legend>
        {choices.map((choice) => (
          <label key={choice.id} className="riddle-answer__choice">
            <input
              type="radio"
              name="riddle-choice"
              checked={choiceId === choice.id}
              onChange={() => {
                setChoiceId(choice.id);
              }}
            />
            {choice.label}
          </label>
        ))}
      </fieldset>

      <button type="submit" className="button" disabled={choiceId === null || isSending}>
        Valider ma réponse
      </button>
    </form>
  );
}
