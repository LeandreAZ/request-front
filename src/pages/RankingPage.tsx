import { Link, useParams } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import PageBanner from "../components/PageBanner";
import { formatTime, isPodium, isSamePlayer, playerInitials, type RankingEntry } from "../hunts/ranking";
import { useRanking } from "../hunts/useRanking";

function rowClassName(entry: RankingEntry, isMe: boolean): string {
  const classes = ["ranking__row"];
  if (isPodium(entry)) classes.push(`ranking__row--podium ranking__row--rank-${String(entry.rank)}`);
  if (isMe) classes.push("ranking__row--me");
  return classes.join(" ");
}

function RankingTable({ entries }: { entries: RankingEntry[] }) {
  const { user } = useAuth();

  if (entries.length === 0) {
    return <p className="ranking__message">Personne n'a encore terminé cette chasse. Sois le premier !</p>;
  }

  return (
    <table className="ranking">
      <caption className="visually-hidden">Classement des joueurs, du plus rapide au plus lent</caption>
      <thead>
        <tr>
          <th scope="col">Rang</th>
          <th scope="col">Joueur</th>
          <th scope="col">Temps</th>
          <th scope="col">Points</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry, index) => {
          const isMe = isSamePlayer(entry.player, user);
          return (
            <tr key={`${String(index)}-${entry.player.firstName}-${entry.player.lastName}`} className={rowClassName(entry, isMe)} aria-current={isMe}>
              <td className="ranking__rank">{entry.rank}</td>
              <td>
                <span className="ranking__player">
                  <span className="avatar" aria-hidden="true">
                    {playerInitials(entry.player)}
                  </span>
                  <span>
                    {entry.player.firstName} {entry.player.lastName}
                    {isMe && <span className="ranking__me"> (toi)</span>}
                  </span>
                </span>
              </td>
              <td>{formatTime(entry.time)}</td>
              <td>{entry.score}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default function RankingPage() {
  const { huntId = "" } = useParams();
  const { result, retry } = useRanking(huntId);
  const huntLabel = result.status === "ready" ? result.huntLabel : null;

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Liste des chasses", to: "/hunts" }, { label: "Classement" }]}
        caption={huntLabel ?? `Chasse n°${huntId}`}
        title="Classement"
      >
        <p>Compare ton temps avec celui des autres chasseurs. Le plus rapide l'emporte !</p>
      </PageBanner>

      <section className="page">
        {result.status === "loading" && (
          <p className="ranking__message" role="status">
            Chargement du classement…
          </p>
        )}
        {result.status === "error" && (
          <div className="ranking__message" role="alert">
            <p>Impossible de charger le classement. Vérifiez votre connexion puis réessayez.</p>
            <button type="button" className="button" onClick={retry}>
              Réessayer
            </button>
          </div>
        )}
        {result.status === "ready" && <RankingTable entries={result.entries} />}

        <Link to="/hunts" className="button ranking__back">
          Retour aux chasses
        </Link>
      </section>
    </>
  );
}
