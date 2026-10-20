import { useState } from "react";
import HuntCard from "../components/HuntCard";
import PageBanner from "../components/PageBanner";
import { type Difficulty, DIFFICULTY_LABELS } from "../hunts/hunt";
import { type ListedHunt, useHunts } from "../hunts/useHunts";

type Filter = Difficulty | "all";

const FILTERS: Filter[] = ["all", "easy", "medium", "hard"];

function filterLabel(filter: Filter): string {
  return filter === "all" ? "Toutes" : DIFFICULTY_LABELS[filter];
}

function HuntList({ filter, hunts }: { filter: Filter; hunts: ListedHunt[] }) {
  const shown = filter === "all" ? hunts : hunts.filter(({ hunt }) => hunt.difficulty === filter);

  if (shown.length === 0) {
    return (
      <p className="hunts__message">
        {filter === "all" ? "Aucune chasse n'est ouverte pour le moment. Revenez bientôt !" : `Aucune chasse de niveau ${filterLabel(filter)} pour le moment.`}
      </p>
    );
  }

  return (
    <ul className="hunts__grid">
      {shown.map((item) => (
        <li key={item.hunt.id}>
          <HuntCard hunt={item.hunt} state={item.state} />
        </li>
      ))}
    </ul>
  );
}

export default function HuntsPage() {
  const { result, retry } = useHunts();
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <>
      <PageBanner
        breadcrumb={[{ label: "Accueil", to: "/" }, { label: "Chasse" }, { label: "Liste des chasses" }]}
        caption="Chasse au trésor"
        title="Toutes les chasses au trésor"
      >
        <p>Choisis une chasse ouverte et rejoins-la. Filtre par niveau de difficulté pour trouver celle qui te convient.</p>
      </PageBanner>

      <section className="page hunts">
        <div className="hunts__filters" role="group" aria-label="Filtrer par difficulté">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              className="pill"
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item);
              }}
            >
              {filterLabel(item)}
            </button>
          ))}
        </div>

        {result.status === "loading" && (
          <p className="hunts__message" role="status">
            Chargement des chasses…
          </p>
        )}
        {result.status === "error" && (
          <div className="hunts__message" role="alert">
            <p>Impossible de charger les chasses. Vérifiez votre connexion puis réessayez.</p>
            <button type="button" className="button" onClick={retry}>
              Réessayer
            </button>
          </div>
        )}
        {result.status === "ready" && <HuntList filter={filter} hunts={result.hunts} />}
      </section>
    </>
  );
}
