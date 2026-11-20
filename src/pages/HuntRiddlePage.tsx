import { Navigate, useParams } from "react-router-dom";
import NextRiddleScreen from "../components/NextRiddleScreen";
import PageBanner from "../components/PageBanner";
import RiddleAnswer from "../components/RiddleAnswer";
import RiddleCard from "../components/RiddleCard";
import RiddleTimer from "../components/RiddleTimer";
import { useHunt } from "../hunts/useHunt";
import { type GameState, useRiddleGame } from "../hunts/useRiddleGame";

// Landing page once the hunt is started. The riddle itself and its timer come with their own ticket.
// eslint-disable-next-line no-warning-comments
// todo: navigate to /hunts/:huntId/end when the answer returns participationStatus "finished"
function bannerTitle(state: GameState, total: number | null): string {
  if (state.status !== "playing") {
    return "Énigme en cours";
  }
  const current = String(state.snapshot.currentRiddle);
  if (total === null) {
    return `Énigme ${current}`;
  }
  return `Énigme ${current} sur ${String(total)}`;
}

export default function HuntRiddlePage() {
  const { huntId = "" } = useParams();
  const { result: huntResult } = useHunt(huntId);
  const { applyAnswer, reload, state } = useRiddleGame(huntId);

  if (state.status === "not-registered") {
    return <Navigate to="/hunts" replace />;
  }
  if (state.status === "finished") {
    return <Navigate to={`/hunts/${huntId}/end`} replace />;
  }

  const hunt = huntResult.status === "ready" ? huntResult.hunt : null;
  const total = hunt?.riddleCount ?? null;

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Liste des chasses", to: "/hunts" }, { label: "Énigme" }]}
        caption={hunt?.label}
        title={bannerTitle(state, total)}
      />

      <section className="page riddle">
        {state.status === "loading" && (
          <p className="hunts__message" role="status">
            Chargement de l'énigme…
          </p>
        )}
        {state.status === "error" && (
          <div className="hunts__message" role="alert">
            <p>Impossible de charger l'énigme. Vérifie ta connexion puis réessaie.</p>
            <button type="button" className="button" onClick={reload}>
              Réessayer
            </button>
          </div>
        )}
        {state.status === "idle" && (
          <p className="hunts__message" role="status">
            Aucune énigme en cours pour le moment.
          </p>
        )}
        {state.status === "between" && <NextRiddleScreen huntId={huntId} onStarted={reload} />}
        {state.status === "playing" && (
          <>
            <div className="riddle__status">
              <RiddleTimer
                key={`${String(state.snapshot.elapsedTime)}-${String(state.snapshot.currentMalus)}`}
                baseSeconds={state.snapshot.elapsedTime + state.snapshot.currentMalus}
              />
            </div>
            <RiddleCard riddle={state.riddle}>
              <RiddleAnswer key={state.riddle.id} huntId={huntId} riddle={state.riddle} onAnswered={applyAnswer} />
            </RiddleCard>
          </>
        )}
      </section>
    </>
  );
}
