import { type Participation, statusLabel } from "../profile/profile";
import { useMyParticipations } from "../profile/useMyParticipations";

function HuntRow({ participation }: { participation: Participation }) {
  return (
    <li className="profile-hunt">
      <p className="profile-hunt__title">{participation.hunt.label}</p>
      <span className={`profile-hunt__status profile-hunt__status--${participation.participationStatus}`}>{statusLabel(participation)}</span>
    </li>
  );
}

export default function ProfileHunts() {
  const result = useMyParticipations();

  return (
    <section className="profile-card" aria-labelledby="profile-hunts-title">
      <h2 id="profile-hunts-title">Mes chasses</h2>

      {result.status === "loading" && (
        <p className="profile-card__message" role="status">
          Chargement de vos chasses…
        </p>
      )}
      {result.status === "error" && (
        <p className="profile-card__message" role="alert">
          Impossible de charger vos chasses.
        </p>
      )}
      {result.status === "ready" && (
        <ul className="profile-hunts">
          {result.participations.map((participation) => (
            <HuntRow key={participation.hunt.id} participation={participation} />
          ))}
        </ul>
      )}
    </section>
  );
}
