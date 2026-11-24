import { faTrophy } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { ReactNode } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import CrewResult from "../components/CrewResult";
import PageBanner from "../components/PageBanner";
import RiddleResultsTable from "../components/RiddleResultsTable";
import { isTeamHunt } from "../hunts/hunt";
import { isSamePlayer } from "../hunts/ranking";
import { useHunt } from "../hunts/useHunt";
import { type PlayerResult, useHuntResult } from "../hunts/useHuntResult";
import { formatPlayTime } from "../profile/profile";

function HuntSummary({ children, label, player, rank }: { children?: ReactNode; label: string; player: PlayerResult; rank: number | null }) {
  return (
    <article className="hunt-end__summary">
      <FontAwesomeIcon icon={faTrophy} className="hunt-end__trophy" />
      <h2>{label}, terminée</h2>
      {/* eslint-disable-next-line no-warning-comments */}
      {/* todo: no finish date in the api, show it here once participate stores it */}
      <dl className="hunt-end__stats">
        <div>
          <dt>temps total</dt>
          <dd>{formatPlayTime(player.currentTime)}</dd>
        </div>
        <div>
          <dt>score final</dt>
          <dd>{player.score} pts</dd>
        </div>
        <div>
          <dt>classement</dt>
          <dd>{rank === null ? "–" : `#${String(rank)}`}</dd>
        </div>
      </dl>
      {children}
    </article>
  );
}

export default function HuntEndPage() {
  const { huntId = "" } = useParams();
  const { user } = useAuth();
  const { result, retry } = useHuntResult(huntId);
  const { result: huntResult } = useHunt(huntId);
  const hunt = huntResult.status === "ready" ? huntResult.hunt : null;
  const riddleCount = hunt?.riddleCount ?? null;

  // not finished yet: back to the riddle
  if (result.status === "ready" && result.player.participationStatus !== "finished") {
    return <Navigate to={`/hunts/${huntId}/riddle`} replace />;
  }

  // rank from the api, not resorted
  const rank = result.status === "ready" ? (result.entries.find((entry) => isSamePlayer(entry.player, user))?.rank ?? null) : null;

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Liste des chasses", to: "/hunts" }, { label: "Résultats" }]}
        caption={hunt?.label}
        title="Chasse terminée !"
      >
        <p>Bravo, tu as résolu {riddleCount === null ? "toutes les" : `les ${String(riddleCount)}`} énigmes de la chasse.</p>
      </PageBanner>

      <section className="page hunt-end">
        {result.status === "loading" && (
          <p className="ranking__message" role="status">
            Chargement de tes résultats…
          </p>
        )}
        {result.status === "error" && (
          <div className="ranking__message" role="alert">
            <p>Impossible de charger tes résultats. Vérifie ta connexion puis réessaie.</p>
            <button type="button" className="button" onClick={retry}>
              Réessayer
            </button>
          </div>
        )}
        {result.status === "not-found" && <p className="ranking__message">Tu ne participes pas à cette chasse.</p>}
        {result.status === "ready" && (
          <>
            <HuntSummary label={hunt?.label ?? `Chasse n°${huntId}`} player={result.player} rank={rank}>
              {hunt !== null && isTeamHunt(hunt) && <CrewResult huntId={huntId} />}
            </HuntSummary>
            <RiddleResultsTable results={result.riddles} />
          </>
        )}

        <div className="hunt-end__actions">
          <Link to={`/hunts/${huntId}/ranking`} className="hunt-end__primary">
            Voir le classement complet
          </Link>
          <Link to="/hunts" className="button">
            Retour aux chasses
          </Link>
        </div>
      </section>
    </>
  );
}
