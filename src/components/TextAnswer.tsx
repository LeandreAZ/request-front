import { type SyntheticEvent, useState } from "react";
import type { Answer } from "../hunts/riddle";
import AnswerFooter from "./AnswerFooter";
interface TextAnswerProps {
  isSending: boolean;
  note: string | null;
  onSubmit: (answer: Answer) => void;
}

export default function TextAnswer({ isSending, note, onSubmit }: TextAnswerProps) {
  const [text, setText] = useState("");
  const isEmpty = text.trim() === "";

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit({ answer: text.trim() });
  }

  return (
    <form className="riddle-answer__form" onSubmit={handleSubmit}>
      <div className="riddle-answer__field">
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

      <AnswerFooter note={note}>
        <button type="submit" className="riddle-answer__submit" disabled={isEmpty || isSending}>
          Valider ma réponse
        </button>
      </AnswerFooter>
    </form>
  );
}
