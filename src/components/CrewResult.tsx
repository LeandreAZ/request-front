import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCrewRanking } from "../hunts/useCrewRanking";
import { useMyCrew } from "../hunts/useMyCrew";

export default function CrewResult({ huntId }: { huntId: string }) {
  const { result: myCrew, retry: retryMyCrew } = useMyCrew(huntId);
  const { result: ranking, retry: retryRanking } = useCrewRanking(huntId);

  if (myCrew.status === "no-crew") return null;
  if (myCrew.status === "loading" || ranking.status === "loading") {
    return (
      <p className="hunt-end__crew-message" role="status">
        Chargement du score de ton équipe…
      </p>
    );
  }
  if (myCrew.status === "error" || ranking.status === "error") {
    return (
      <div className="hunt-end__crew-message" role="alert">
        <p>Impossible de charger le score de ton équipe.</p>
        <button
          type="button"
          className="button"
          onClick={() => {
            if (myCrew.status === "error") retryMyCrew();
            if (ranking.status === "error") retryRanking();
          }}
        >
          Réessayer
        </button>
      </div>
    );
  }

  const entry = ranking.entries.find((item) => item.crewId === myCrew.crew.id) ?? null;

  return (
    <section className="hunt-end__crew" aria-labelledby="hunt-end-crew-title">
      <h3 id="hunt-end-crew-title">
        <FontAwesomeIcon icon={faUsers} className="hunt-end__crew-icon" /> Équipe {myCrew.crew.label}
      </h3>
      {entry === null ? (
        <p className="hunt-end__crew-message">Le score de ton équipe n'est pas encore disponible.</p>
      ) : (
        <>
          <dl className="hunt-end__stats">
            <div>
              <dt>score d'équipe</dt>
              <dd>{entry.crewScore} pts</dd>
            </div>
            <div>
              <dt>classement des équipes</dt>
              <dd>#{entry.rank}</dd>
            </div>
            <div>
              <dt>membres arrivés</dt>
              <dd>
                {entry.finishedMembers}/{entry.members}
              </dd>
            </div>
          </dl>
          {entry.finishedMembers < entry.members && (
            <p className="hunt-end__crew-message">Le score d'équipe sera recalculé quand les autres membres auront terminé.</p>
          )}
        </>
      )}
    </section>
  );
}
