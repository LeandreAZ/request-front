import type { Answer, AnswerResult, Riddle } from "../hunts/riddle";
import { useAnswer } from "../hunts/useAnswer";
import { formatPlayTime } from "../profile/profile";
import ChoiceAnswer from "./ChoiceAnswer";
import TextAnswer from "./TextAnswer";

interface RiddleAnswerProps {
  huntId: string;
  onAnswered: (result: AnswerResult) => void;
  riddle: Riddle;
}

export default function RiddleAnswer({ huntId, onAnswered, riddle }: RiddleAnswerProps) {
  const { error, isSending, send } = useAnswer(huntId, riddle, onAnswered);

  function submit(answer: Answer) {
    send(answer).catch(() => null);
  }

  function renderForm() {
    switch (riddle.type) {
      case "text":
        return <TextAnswer isSending={isSending} onSubmit={submit} />;
      case "multiple_choice":
        return <ChoiceAnswer choices={riddle.choices} isSending={isSending} onSubmit={submit} />;
      default:
        return null;
    }
  }

  return (
    <section className="riddle-answer">
      {riddle.hasPenalty && <p className="riddle-answer__rule">Une mauvaise réponse ajoute {formatPlayTime(riddle.malus)} à ton temps.</p>}

      {renderForm()}

      {error !== null && (
        <p className="riddle-answer__error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
