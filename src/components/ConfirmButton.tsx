import { type ReactNode, useState } from "react";

interface ConfirmButtonProps {
  children: ReactNode;
  confirmLabel?: string;
  disabled?: boolean;
  message: string;
  onConfirm: () => void;
}

// bouton en 2 temps pour les actions qu'on peut pas annuler, pas de window.confirm (eslint le bloque et c'est moche)
export default function ConfirmButton({ children, confirmLabel = "Confirmer", disabled = false, message, onConfirm }: ConfirmButtonProps) {
  const [isAsking, setIsAsking] = useState(false);

  if (!isAsking) {
    return (
      <button
        type="button"
        className="button"
        disabled={disabled}
        onClick={() => {
          setIsAsking(true);
        }}
      >
        {children}
      </button>
    );
  }

  return (
    <div className="confirm" role="alertdialog" aria-label={message}>
      <p className="confirm__message">{message}</p>
      <div className="confirm__buttons">
        <button
          type="button"
          className="button button--danger"
          disabled={disabled}
          onClick={() => {
            setIsAsking(false);
            onConfirm();
          }}
        >
          {confirmLabel}
        </button>
        {/* focus sur annuler direct, comme ca si on spam entrée ca casse rien */}
        <button
          type="button"
          className="button"
          autoFocus
          onClick={() => {
            setIsAsking(false);
          }}
        >
          Annuler
        </button>
      </div>
    </div>
  );
}
