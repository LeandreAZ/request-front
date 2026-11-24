import { faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import CrewRanking from "./CrewRanking";

const TOP_CREWS = 5;

export default function TopCrews({ huntId }: { huntId: string }) {
  return (
    <section className="top-crews" aria-labelledby="top-crews-title">
      <h2 id="top-crews-title">
        <FontAwesomeIcon icon={faUsers} className="top-crews__icon" /> Top des équipes
      </h2>
      <CrewRanking huntId={huntId} limit={TOP_CREWS} />
      <Link to={`/hunts/${huntId}/ranking?tab=crews`} className="button">
        Voir tout le classement
      </Link>
    </section>
  );
}
