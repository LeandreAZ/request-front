import { Html5Qrcode } from "html5-qrcode";
import { useEffect, useRef, useState } from "react";
import type { Answer } from "../hunts/riddle";
import AnswerFooter from "./AnswerFooter";

interface QrCodeAnswerProps {
  isSending: boolean;
  note: string | null;
  onSubmit: (answer: Answer) => void;
}

const VIEWFINDER_ID = "riddle-answer-qr";
const SCAN_SETTINGS = { fps: 10, qrbox: 220 };
const CAMERA_MESSAGE = "La caméra n'a pas pu s'ouvrir. Autorise-la avant de pouvoir scanner.";

async function stopCamera(scanner: Html5Qrcode | null) {
  if (scanner?.isScanning === true) {
    await scanner.stop();
  }
}

export default function QrCodeAnswer({ isSending, note, onSubmit }: QrCodeAnswerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  async function stopScanner() {
    const scanner = scannerRef.current;
    scannerRef.current = null;
    setIsScanning(false);
    await stopCamera(scanner);
  }

  async function handleDecoded(text: string) {
    if (scannerRef.current === null) {
      return;
    }

    await stopScanner();
    onSubmit({ answer: text.trim() });
  }

  async function startScanner() {
    setCameraError(null);
    setIsScanning(true);
    const scanner = new Html5Qrcode(VIEWFINDER_ID);
    scannerRef.current = scanner;

    try {
      await scanner.start(
        { facingMode: "environment" },
        SCAN_SETTINGS,
        (text) => {
          handleDecoded(text).catch(() => null);
        },
        () => null,
      );
    } catch {
      scannerRef.current = null;
      setIsScanning(false);
      setCameraError(CAMERA_MESSAGE);
    }
  }

  useEffect(() => {
    return () => {
      stopCamera(scannerRef.current).catch(() => null);
    };
  }, []);

  return (
    <div className="riddle-answer__form">
      <div id={VIEWFINDER_ID} className="riddle-answer__viewfinder" />

      {cameraError !== null && (
        <p className="riddle-answer__error" role="alert">
          {cameraError}
        </p>
      )}

      <AnswerFooter note={note}>
        {isScanning ? (
          <button
            type="button"
            className="button"
            onClick={() => {
              stopScanner().catch(() => null);
            }}
          >
            Annuler
          </button>
        ) : (
          <button
            type="button"
            className="riddle-answer__submit"
            disabled={isSending}
            onClick={() => {
              startScanner().catch(() => null);
            }}
          >
            Scanner le QR code
          </button>
        )}
      </AnswerFooter>
    </div>
  );
}
