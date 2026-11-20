import type { RiddleResult } from "../hunts/useHuntResult";
import { formatPlayTime } from "../profile/profile";

export default function RiddleResultsTable({ results }: { results: RiddleResult[] }) {
  if (results.length === 0) {
    return <p className="ranking__message">Le détail par énigme n'est pas encore disponible.</p>;
  }

  return (
    <table className="ranking">
      <caption className="visually-hidden">Résultat de chaque énigme</caption>
      <thead>
        <tr>
          <th scope="col">Énigme</th>
          <th scope="col">Lieu</th>
          <th scope="col">Temps</th>
          <th scope="col">Résultat</th>
        </tr>
      </thead>
      <tbody>
        {results.map((riddle) => (
          <tr key={riddle.order} className="ranking__row">
            <td className="ranking__rank">{riddle.order}</td>
            <td>{riddle.location}</td>
            <td>{formatPlayTime(riddle.time)}</td>
            <td>
              {riddle.malus > 0 ? (
                <span className="hunt-end__badge hunt-end__badge--malus">+{formatPlayTime(riddle.malus)} malus</span>
              ) : (
                <span className="hunt-end__badge">Réussi</span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
