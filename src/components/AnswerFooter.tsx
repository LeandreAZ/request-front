import type { ReactNode } from "react";

interface AnswerFooterProps {
  children: ReactNode;
  note: string | null;
}

export default function AnswerFooter({ children, note }: AnswerFooterProps) {
  return (
    <div className="riddle-answer__footer">
      {note !== null && <p className="riddle-answer__note">{note}</p>}
      {children}
    </div>
  );
}
