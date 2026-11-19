import { lazy, Suspense } from "react";
import type { Answer, AnswerResult, Riddle } from "../hunts/riddle";
import { useAnswer } from "../hunts/useAnswer";
import { formatPlayTime } from "../profile/profile";
import ChoiceAnswer from "./ChoiceAnswer";
import GpsAnswer from "./GpsAnswer";
import TextAnswer from "./TextAnswer";

const QrCodeAnswer = lazy(() => import("./QrCodeAnswer"));

interface RiddleAnswerProps {
  huntId: string;
  onAnswered: (result: AnswerResult) => void;
  riddle: Riddle;
}

export default function RiddleAnswer({ huntId, onAnswered, riddle }: RiddleAnswerProps) {
  const { error, isSending, send } = useAnswer(huntId, riddle, onAnswered);
  const note = riddle.hasPenalty ? `Une mauvaise réponse ajoute ${formatPlayTime(riddle.malus)} à ton temps.` : null;

  function submit(answer: Answer) {
    send(answer).catch(() => null);
  }

  function renderForm() {
    switch (riddle.type) {
      case "text":
        return <TextAnswer isSending={isSending} note={note} onSubmit={submit} />;
      case "multiple_choice":
        return <ChoiceAnswer choices={riddle.choices} isSending={isSending} note={note} onSubmit={submit} />;
      case "qr_code":
        return (
          <Suspense fallback={<p className="riddle-answer__hint">Chargement du scanner…</p>}>
            <QrCodeAnswer isSending={isSending} note={note} onSubmit={submit} />
          </Suspense>
        );
      case "gps":
        return <GpsAnswer send={send} />;
      default:
        return null;
    }
  }

  return (
    <section className="riddle-answer">
      {renderForm()}

      {error !== null && (
        <p className="riddle-answer__error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
