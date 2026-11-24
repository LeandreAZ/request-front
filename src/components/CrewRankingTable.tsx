import type { CrewLeaderboardEntry } from "../hunts/crew";
import { rankingRowClassName } from "../hunts/ranking";

interface CrewRankingTableProps {
  entries: CrewLeaderboardEntry[];
  myCrewId?: number | null;
}

export default function CrewRankingTable({ entries, myCrewId = null }: CrewRankingTableProps) {
  if (entries.length === 0) {
    return <p className="ranking__message">Aucune équipe n'a encore terminé cette chasse. Soyez les premiers !</p>;
  }

  return (
    <table className="ranking">
      <caption className="visually-hidden">Classement des équipes, du plus petit au plus grand score</caption>
      <thead>
        <tr>
          <th scope="col">Rang</th>
          <th scope="col">Équipe</th>
          <th scope="col">Arrivés</th>
          <th scope="col">Points</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry) => {
          const isMine = entry.crewId === myCrewId;
          return (
            <tr key={entry.crewId} className={rankingRowClassName(entry, isMine)} aria-current={isMine}>
              <td className="ranking__rank">{entry.rank}</td>
              <td>
                {entry.label}
                {isMine && <span className="ranking__me"> (ton équipe)</span>}
              </td>
              <td>
                {entry.finishedMembers}/{entry.members}
              </td>
              <td>{entry.crewScore}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
