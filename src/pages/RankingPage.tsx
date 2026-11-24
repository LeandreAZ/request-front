import { type KeyboardEvent, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import CrewRanking from "../components/CrewRanking";
import PageBanner from "../components/PageBanner";
import RankingTable from "../components/RankingTable";
import { isTeamHunt } from "../hunts/hunt";
import { useHunt } from "../hunts/useHunt";
import { useRanking } from "../hunts/useRanking";

type Tab = "crews" | "players";

function useRankingTab() {
  const [searchParams] = useSearchParams();
  return useState<Tab>(searchParams.get("tab") === "crews" ? "crews" : "players");
}

export default function RankingPage() {
  const { huntId = "" } = useParams();
  const { result, retry } = useRanking(huntId);
  const { result: huntResult } = useHunt(huntId);
  const [tab, setTab] = useRankingTab();
  const huntLabel = result.status === "ready" ? result.huntLabel : null;
  const isTeam = huntResult.status === "ready" && isTeamHunt(huntResult.hunt);

  function selectTab(next: Tab) {
    setTab(next);
    document.getElementById(`ranking-tab-${next}`)?.focus();
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    selectTab(tab === "players" ? "crews" : "players");
  }

  const playersRanking = (
    <>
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
    </>
  );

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
        {isTeam ? (
          <>
            <div role="tablist" aria-label="Classement de la chasse" className="ranking__tabs" onKeyDown={handleTabKeyDown}>
              <button
                type="button"
                role="tab"
                id="ranking-tab-players"
                aria-controls="ranking-panel-players"
                aria-selected={tab === "players"}
                tabIndex={tab === "players" ? 0 : -1}
                className="pill"
                onClick={() => {
                  setTab("players");
                }}
              >
                Joueurs
              </button>
              <button
                type="button"
                role="tab"
                id="ranking-tab-crews"
                aria-controls="ranking-panel-crews"
                aria-selected={tab === "crews"}
                tabIndex={tab === "crews" ? 0 : -1}
                className="pill"
                onClick={() => {
                  setTab("crews");
                }}
              >
                Équipes
              </button>
            </div>
            <div role="tabpanel" id="ranking-panel-players" aria-labelledby="ranking-tab-players" hidden={tab !== "players"}>
              {playersRanking}
            </div>
            <div role="tabpanel" id="ranking-panel-crews" aria-labelledby="ranking-tab-crews" hidden={tab !== "crews"}>
              {tab === "crews" && <CrewRanking huntId={huntId} />}
            </div>
          </>
        ) : (
          playersRanking
        )}

        <Link to="/hunts" className="button ranking__back">
          Retour aux chasses
        </Link>
      </section>
    </>
  );
}
