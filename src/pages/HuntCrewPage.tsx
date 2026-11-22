import { faCrown, faLock, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, Navigate, useParams } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import PageBanner from "../components/PageBanner";
import { type CrewView, isFounder, memberName } from "../hunts/crew";
import { type Hunt, isTeamHunt } from "../hunts/hunt";
import { useHunt } from "../hunts/useHunt";
import { useMyCrew } from "../hunts/useMyCrew";

function LockedNotice() {
  return (
    <p className="crew-room__locked" role="status">
      <FontAwesomeIcon icon={faLock} /> Équipe verrouillée : un membre a déjà commencé la chasse, plus personne ne peut la rejoindre ni la quitter.
    </p>
  );
}

function MyCrew({ crew, hunt }: { crew: CrewView; hunt: Hunt }) {
  const { user } = useAuth();
  const maxMembers = hunt.nbMaxParticipants ?? crew.members.length + crew.placesLeft;

  return (
    <article className="crew-room__card crew-room__card--mine">
      <p className="crew-room__caption">Ton équipe</p>
      <h2>
        <FontAwesomeIcon icon={faUsers} className="crew-room__icon" /> {crew.label}
      </h2>
      {crew.isLocked && <LockedNotice />}
      <p className="crew-room__places">
        {crew.members.length} / {maxMembers} joueurs, {crew.placesLeft === 0 ? "équipe complète" : `${String(crew.placesLeft)} place(s) libre(s)`}
      </p>
      <ul className="crew-room__members">
        {crew.members.map((member) => (
          <li key={member.id} className="crew-room__member">
            <span>{memberName(member)}</span>
            {member.id === user?.id && <span className="crew-room__me"> (toi)</span>}
            {isFounder(crew, member) && (
              <span className="crew-room__founder">
                <FontAwesomeIcon icon={faCrown} /> Fondateur
              </span>
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}

function CrewRoom({ hunt }: { hunt: Hunt }) {
  const { result, retry } = useMyCrew(String(hunt.id));

  if (result.status === "loading") {
    return (
      <p className="hunts__message" role="status">
        Chargement de ton équipe…
      </p>
    );
  }
  if (result.status === "error") {
    return (
      <div className="hunts__message" role="alert">
        <p>Impossible de charger ton équipe. Vérifie ta connexion puis réessaie.</p>
        <button type="button" className="button" onClick={retry}>
          Réessayer
        </button>
      </div>
    );
  }
  if (result.status === "no-crew") {
    return <p className="hunts__message">Tu n'as pas encore d'équipe pour cette chasse.</p>;
  }
  return <MyCrew crew={result.crew} hunt={hunt} />;
}

// A team hunt is played in crews: the room shows the crew of the player, or the crews they can choose from.
export default function HuntCrewPage() {
  const { huntId = "" } = useParams();
  const { result, retry } = useHunt(huntId);

  if (result.status === "ready" && !isTeamHunt(result.hunt)) {
    return <Navigate to={`/hunts/${huntId}/start`} replace />;
  }

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Liste des chasses", to: "/hunts" }, { label: "Salle d'équipe" }]}
        caption={result.status === "ready" ? result.hunt.label : "Chasse en équipe"}
        title="Salle d'équipe"
      >
        <p>Cette chasse se joue en équipe. Retrouve ici ton équipe et ses membres avant de partir.</p>
      </PageBanner>

      <section className="page crew-room">
        {result.status === "loading" && (
          <p className="hunts__message" role="status">
            Chargement de la chasse…
          </p>
        )}
        {result.status === "error" && (
          <div className="hunts__message" role="alert">
            <p>Impossible de charger la chasse. Vérifie ta connexion puis réessaie.</p>
            <button type="button" className="button" onClick={retry}>
              Réessayer
            </button>
          </div>
        )}
        {result.status === "not-found" && <p className="hunts__message">Cette chasse n'existe pas.</p>}
        {result.status === "ready" && <CrewRoom hunt={result.hunt} />}
        <Link to="/hunts" className="button">
          Retour aux chasses
        </Link>
      </section>
    </>
  );
}
