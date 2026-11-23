import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";

const COPIED_DURATION_MS = 2000;

// The code of the crew, to share with the teammates: only the members receive it from the API.
export default function CrewCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  // "Copié" goes away by itself after a short time.
  useEffect(() => {
    const timer = setTimeout(() => {
      setCopied(false);
    }, COPIED_DURATION_MS);
    return () => {
      clearTimeout(timer);
    };
  }, [copied]);

  function copy() {
    navigator.clipboard
      .writeText(code)
      .then(() => {
        setCopied(true);
      })
      .catch(() => {
        setCopied(false);
      });
  }

  return (
    <p className="crew-room__code">
      <span>Code de l'équipe :</span>
      <strong className="crew-room__code-value">{code}</strong>
      <button type="button" className="button" onClick={copy}>
        <FontAwesomeIcon icon={copied ? faCheck : faCopy} /> {copied ? "Copié" : "Copier"}
      </button>
    </p>
  );
}
