import { type SyntheticEvent, useState } from "react";
import type { Answer } from "../hunts/riddle";
interface TextAnswerProps {
  isSending: boolean;
  onSubmit: (answer: Answer) => void;
}

export default function TextAnswer({ isSending, onSubmit }: TextAnswerProps) {
  const [text, setText] = useState("");
  const isEmpty = text.trim() === "";

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit({ answer: text.trim() });
  }

  return (
    <form className="riddle-answer__form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="riddle-answer-text">Ta réponse</label>
        <input
          id="riddle-answer-text"
          type="text"
          autoComplete="off"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
          }}
        />
      </div>

      <button type="submit" className="button" disabled={isEmpty || isSending}>
        Valider ma réponse
      </button>
    </form>
  );
}
