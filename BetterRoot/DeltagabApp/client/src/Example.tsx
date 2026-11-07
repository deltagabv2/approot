
import React, { useMemo, useState } from "react";

type TournamentStatus = "LIVE" | "UPCOMING" | "COMPLETED";

type Tournament = {
  id: number;
  name: string;
  game: string;
  category: string;
  date: string;
  participants: number;
  status: TournamentStatus;
  icon: string;
  color: string;
  record: string;
};

const tournaments: Tournament[] = [
  {
    id: 1,
    name: "Summer Speedrun Cup",
    game: "Minecraft",
    category: "Any%",
    date: "Aujourd'hui · 20:00",
    participants: 24,
    status: "LIVE",
    icon: "⛏️",
    color: "#53dc9b",
    record: "12:48.32",
  },
  {
    id: 2,
    name: "Hollow Knight Challenge",
    game: "Hollow Knight",
    category: "Any% NMG",
    date: "Demain · 18:00",
    participants: 16,
    status: "UPCOMING",
    icon: "⚔️",
    color: "#9b8cff",
    record: "34:21.50",
  },
  {
    id: 3,
    name: "Celeste Community Run",
    game: "Celeste",
    category: "Any%",
    date: "25 octobre · 16:00",
    participants: 32,
    status: "UPCOMING",
    icon: "🏔️",
    color: "#ff9b71",
    record: "28:16.09",
  },
  {
    id: 4,
    name: "Portal Quick Challenge",
    game: "Portal",
    category: "Glitchless",
    date: "Terminé · 22 octobre",
    participants: 12,
    status: "COMPLETED",
    icon: "🌀",
    color: "#69baff",
    record: "19:42.18",
  },
];

const leaderboard = [
  { rank: 1, name: "PixelRunner", game: "Minecraft", time: "12:48.32", points: 980 },
  { rank: 2, name: "NexSpeed", game: "Minecraft", time: "13:02.71", points: 925 },
  { rank: 3, name: "DeltaDash", game: "Minecraft", time: "13:19.04", points: 870 },
  { rank: 4, name: "QuickFox", game: "Minecraft", time: "13:41.88", points: 810 },
];

const styles = `
  .sr-app {
    --bg: #0b0d12;
    --panel: #12151d;
    --panel2: #171b25;
    --border: #262b38;
    --text: #f2f4fa;
    --muted: #8c95a8;
    --accent: #a78bfa;
    min-height: 100vh;
    background: var(--bg);
    color: var(--text);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    box-sizing: border-box;
  }
  .sr-app *, .sr-app *::before, .sr-app *::after { box-sizing: border-box; }
  .sr-shell { max-width: 1440px; margin: auto; }
  .sr-topbar {
    display: flex; align-items: center; justify-content: space-between;
    gap: 18px; padding: 18px 28px; border-bottom: 1px solid var(--border);
    background: #0d0f15;
  }
  .sr-brand { display: flex; align-items: center; gap: 11px; font-size: 19px; font-weight: 850; letter-spacing: -.7px; }
  .sr-logo {
    display: grid; place-items: center; width: 38px; height: 38px;
    border-radius: 12px; background: linear-gradient(135deg, #a78bfa, #7156dc);
    color: #fff; font-size: 21px;
  }
  .sr-brand span { color: var(--accent); }
  .sr-top-right { display: flex; align-items: center; gap: 12px; }
  .sr-demo {
    border: 1px solid #665438; color: #f4c97b; background: #241e14;
    padding: 6px 10px; border-radius: 7px; font-size: 11px; font-weight: 800;
    letter-spacing: .6px;
  }
  .sr-avatar { width: 34px; height: 34px; border-radius: 50%; background: #29233d; display: grid; place-items: center; color: #c8b5ff; font-weight: 800; }
  .sr-layout { display: grid; grid-template-columns: 220px minmax(0, 1fr); min-height: calc(100vh - 73px); }
  .sr-sidebar { padding: 24px 14px; border-right: 1px solid var(--border); background: #0e1017; }
  .sr-nav-label { margin: 0 10px 12px; color: #687186; font-size: 10px; font-weight: 800; letter-spacing: 1.5px; }
  .sr-nav { width: 100%; border: 0; background: transparent; color: #939caf; border-radius: 9px; padding: 11px 12px; text-align: left; display: flex; align-items: center; gap: 11px; cursor: pointer; font: inherit; margin-bottom: 4px; }
  .sr-nav:hover, .sr-nav.active { color: #e4dcff; background: #241e38; }
  .sr-nav.active { box-shadow: inset 3px 0 #a78bfa; }
  .sr-side-note { margin: 30px 4px 0; padding: 14px; border: 1px solid var(--border); border-radius: 12px; color: var(--muted); font-size: 12px; }
  .sr-side-note strong { color: #e7e0ff; display: block; margin-bottom: 5px; }
  .sr-main { min-width: 0; padding: 30px; }
  .sr-eyebrow { color: #b4a2ff; font-size: 11px; font-weight: 850; letter-spacing: 1.8px; text-transform: uppercase; }
  .sr-heading { font-size: clamp(25px, 3vw, 34px); line-height: 1.2; letter-spacing: -1.2px; margin: 7px 0 8px; }
  .sr-subtitle { color: var(--muted); margin: 0; }
  .sr-hero { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 26px; }
  .sr-primary { border: 0; border-radius: 9px; background: #a78bfa; color: #171126; padding: 12px 16px; font: inherit; font-weight: 850; cursor: pointer; white-space: nowrap; }
  .sr-primary:hover { background: #c0adff; }
  .sr-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-bottom: 30px; }
  .sr-stat { padding: 17px; border: 1px solid var(--border); background: var(--panel); border-radius: 13px; min-width: 0; }
  .sr-stat-label { color: var(--muted); font-size: 12px; }
  .sr-stat-value { font-size: 27px; font-weight: 850; letter-spacing: -1px; margin: 6px 0 2px; }
  .sr-stat-foot { color: #8994a8; font-size: 11px; }
  .sr-section-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 15px; }
  .sr-section-title { font-size: 18px; font-weight: 800; letter-spacing: -.4px; margin: 0; }
  .sr-section-link { color: #c0adff; font-size: 12px; background: none; border: 0; cursor: pointer; }
  .sr-content-grid { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(260px, .9fr); gap: 22px; align-items: start; }
  .sr-tournament-list { display: grid; gap: 11px; }
  .sr-tournament { display: flex; align-items: center; gap: 13px; padding: 14px; background: var(--panel); border: 1px solid var(--border); border-radius: 12px; min-width: 0; }
  .sr-game-icon { flex: 0 0 47px; width: 47px; height: 47px; display: grid; place-items: center; border-radius: 12px; background: var(--panel2); font-size: 24px; }
  .sr-tournament-info { flex: 1; min-width: 0; }
  .sr-tournament-name { font-weight: 800; overflow-wrap: anywhere; }
  .sr-tournament-meta { color: var(--muted); font-size: 12px; margin-top: 4px; }
  .sr-tournament-bottom { color: #9aa3b5; font-size: 11px; margin-top: 8px; display: flex; flex-wrap: wrap; gap: 10px; }
  .sr-status { align-self: flex-start; padding: 4px 7px; border-radius: 6px; font-size: 9px; font-weight: 900; letter-spacing: .6px; white-space: nowrap; }
  .sr-live { color: #67e8ad; background: #163427; }
  .sr-upcoming { color: #c1b0ff; background: #29213e; }
  .sr-completed { color: #a1a8b6; background: #262b35; }
  .sr-panel { border: 1px solid var(--border); background: var(--panel); border-radius: 13px; padding: 17px; min-width: 0; }
  .sr-leader-row { display: grid; grid-template-columns: 28px minmax(0, 1fr) auto; align-items: center; gap: 10px; padding: 13px 0; border-bottom: 1px solid #252a35; }
  .sr-leader-row:last-child { border-bottom: 0; }
  .sr-rank { width: 27px; height: 27px; display: grid; place-items: center; border-radius: 8px; background: #252a36; font-weight: 850; font-size: 12px; }
  .sr-rank.gold { background: #3a3020; color: #f5cf7e; }
  .sr-rank.silver { background: #2b303a; color: #d1d6e1; }
  .sr-player { font-weight: 750; overflow-wrap: anywhere; }
  .sr-player-sub { color: var(--muted); font-size: 11px; margin-top: 2px; }
  .sr-time { font-weight: 800; font-variant-numeric: tabular-nums; font-size: 12px; text-align: right; }
  .sr-points { color: #a78bfa; font-size: 11px; text-align: right; margin-top: 3px; }
  .sr-filterbar { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0; }
  .sr-filter { border: 1px solid var(--border); background: var(--panel); color: #a3aabd; border-radius: 8px; padding: 8px 12px; cursor: pointer; font: inherit; font-size: 12px; }
  .sr-filter.active { color: #e6deff; background: #28213e; border-color: #66519c; }
  .sr-empty { color: var(--muted); border: 1px dashed var(--border); padding: 28px 16px; text-align: center; border-radius: 12px; }
  .sr-footer { color: #697286; font-size: 11px; margin-top: 30px; text-align: center; }
  .sr-notice { margin: 0 0 20px; border: 1px solid #53437b; background: #1b1729; color: #d7cbff; padding: 12px 14px; border-radius: 10px; font-size: 12px; }
  @media (max-width: 1050px) {
    .sr-content-grid { grid-template-columns: 1fr; }
    .sr-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .sr-layout { grid-template-columns: 175px minmax(0, 1fr); }
    .sr-main { padding: 23px; }
  }
  @media (max-width: 760px) {
    .sr-settings-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 650px) {
    .sr-topbar { padding: 13px 16px; }
    .sr-layout { grid-template-columns: 1fr; }
    .sr-sidebar { padding: 9px 12px; border-right: 0; border-bottom: 1px solid var(--border); display: flex; gap: 5px; overflow-x: auto; }
    .sr-nav-label, .sr-side-note { display: none; }
    .sr-nav { width: auto; flex: 0 0 auto; margin: 0; padding: 9px 11px; font-size: 12px; }
    .sr-main { padding: 20px 14px; }
    .sr-hero { align-items: flex-start; flex-direction: column; }
    .sr-stats { gap: 9px; }
    .sr-stat { padding: 13px; }
    .sr-stat-value { font-size: 23px; }
    .sr-tournament { gap: 10px; padding: 11px; }
    .sr-game-icon { flex-basis: 40px; width: 40px; height: 40px; font-size: 20px; }
  }
`;

const statusLabels: Record<TournamentStatus, string> = {
  LIVE: "● EN DIRECT",
  UPCOMING: "À VENIR",
  COMPLETED: "TERMINÉ",
};

const SpeedrunApp: React.FC = () => {
  const [section, setSection] = useState("Dashboard");
  const [filter, setFilter] = useState<"ALL" | TournamentStatus>("ALL");
  const [notice, setNotice] = useState("");

  const visibleTournaments = useMemo(
    () =>
      tournaments.filter(
        (tournament) => filter === "ALL" || tournament.status === filter
      ),
    [filter]
  );

  const navItems = [
    { label: "Dashboard", icon: "◫" },
    { label: "Tournois", icon: "🏆" },
    { label: "Classement", icon: "☷" },
    { label: "Jeux", icon: "🎮" },
  ];

  const handleNavigation = (label: string) => {
    setSection(label);
    setNotice("");
    if (label === "Tournois") setFilter("ALL");
  };

  const handleCreateTournament = () => {
    setNotice(
      "La création de tournois sera ajoutée dans une prochaine étape. Les tournois affichés sont actuellement des données de démonstration."
    );
  };

  return (
    <div className="sr-app">
      <style>{styles}</style>
      <div className="sr-shell">
        <header className="sr-topbar">
          <div className="sr-brand">
            <div className="sr-logo">▶</div>
            <div>Speedrun<span>App</span></div>
          </div>
          <div className="sr-top-right">
            <span className="sr-demo">DEMO · DONNÉES FICTIVES</span>
            <div className="sr-avatar">D</div>
          </div>
        </header>

        <div className="sr-layout">
          <aside className="sr-sidebar">
            <div style={{ width: "100%" }}>
              <div className="sr-nav-label">ESPACE COMMUNAUTÉ</div>
              {navItems.map((item) => (
                <button
                  key={item.label}
                  className={`sr-nav ${section === item.label ? "active" : ""}`}
                  onClick={() => handleNavigation(item.label)}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </button>
              ))}
              <div className="sr-side-note">
                <strong>🏁 Prêt à speedrunner ?</strong>
                Organise tes compétitions et suis les performances de la communauté.
              </div>
            </div>
          </aside>

          <main className="sr-main">
            <div className="sr-hero">
              <div>
                <div className="sr-eyebrow">ROOT COMMUNITY · SPEEDRUN HUB</div>
                <h1 className="sr-heading">
                  {section === "Dashboard"
                    ? "Ton espace speedrun."
                    : section === "Tournois"
                    ? "Les tournois."
                    : section === "Classement"
                    ? "Hall of Fame."
                    : "Explore les jeux."}
                </h1>
                <p className="sr-subtitle">
                  {section === "Dashboard"
                    ? "Toute la compétition de ta communauté, au même endroit."
                    : section === "Tournois"
                    ? "Découvre les compétitions et leur statut."
                    : section === "Classement"
                    ? "Les meilleurs temps de la compétition."
                    : "Les jeux proposés dans les tournois de démonstration."}
                </p>
              </div>
              <button className="sr-primary" onClick={handleCreateTournament}>
                + Créer un tournoi
              </button>
            </div>

            {notice && <div className="sr-notice">{notice}</div>}

            {section === "Dashboard" && (
              <>
                <div className="sr-stats">
                  <div className="sr-stat">
                    <div className="sr-stat-label">Tournois</div>
                    <div className="sr-stat-value">04</div>
                    <div className="sr-stat-foot">Dans la démo</div>
                  </div>
                  <div className="sr-stat">
                    <div className="sr-stat-label">Participants</div>
                    <div className="sr-stat-value">84</div>
                    <div className="sr-stat-foot">Inscrits fictifs</div>
                  </div>
                  <div className="sr-stat">
                    <div className="sr-stat-label">En direct</div>
                    <div className="sr-stat-value" style={{ color: "#67e8ad" }}>01</div>
                    <div className="sr-stat-foot">Compétition active</div>
                  </div>
                  <div className="sr-stat">
                    <div className="sr-stat-label">Jeux</div>
                    <div className="sr-stat-value">04</div>
                    <div className="sr-stat-foot">Représentés dans la démo</div>
                  </div>
                </div>

                <div className="sr-content-grid">
                  <section>
                    <div className="sr-section-head">
                      <h2 className="sr-section-title">Tournois à découvrir</h2>
                      <button className="sr-section-link" onClick={() => handleNavigation("Tournois")}>Tous les tournois →</button>
                    </div>
                    <TournamentList items={tournaments.slice(0, 3)} />
                  </section>
                  <Leaderboard />
                </div>
              </>
            )}

            {section === "Tournois" && (
              <>
                <div className="sr-filterbar">
                  {[
                    ["ALL", "Tous"],
                    ["LIVE", "En direct"],
                    ["UPCOMING", "À venir"],
                    ["COMPLETED", "Terminés"],
                  ].map(([value, label]) => (
                    <button
                      key={value}
                      className={`sr-filter ${filter === value ? "active" : ""}`}
                      onClick={() => setFilter(value as "ALL" | TournamentStatus)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <TournamentList items={visibleTournaments} />
              </>
            )}

            {section === "Classement" && <Leaderboard />}

            {section === "Jeux" && (
              <div className="sr-tournament-list">
                {tournaments.map((tournament) => (
                  <div className="sr-tournament" key={tournament.id}>
                    <div
                      className="sr-game-icon"
                      style={{ border: `1px solid ${tournament.color}44` }}
                    >
                      {tournament.icon}
                    </div>
                    <div className="sr-tournament-info">
                      <div className="sr-tournament-name">{tournament.game}</div>
                      <div className="sr-tournament-meta">
                        Catégorie : {tournament.category}
                      </div>
                    </div>
                    <span className="sr-status sr-upcoming">DÉMO</span>
                  </div>
                ))}
              </div>
            )}


            <div className="sr-footer">
              SPEEDRUNAPP · PROTOTYPE DE PRÉSENTATION · NON CONNECTÉ À UNE BASE DE DONNÉES
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

function TournamentList({ items }: { items: Tournament[] }) {
  if (items.length === 0) {
    return <div className="sr-empty">Aucun tournoi dans cette catégorie.</div>;
  }

  return (
    <div className="sr-tournament-list">
      {items.map((tournament) => (
        <article className="sr-tournament" key={tournament.id}>
          <div
            className="sr-game-icon"
            style={{ border: `1px solid ${tournament.color}44` }}
          >
            {tournament.icon}
          </div>
          <div className="sr-tournament-info">
            <div className="sr-tournament-name">{tournament.name}</div>
            <div className="sr-tournament-meta">
              {tournament.game} · {tournament.category}
            </div>
            <div className="sr-tournament-bottom">
              <span>◷ {tournament.date}</span>
              <span>♙ {tournament.participants} joueurs</span>
              <span>Best : {tournament.record}</span>
            </div>
          </div>
          <span
            className={`sr-status ${
              tournament.status === "LIVE"
                ? "sr-live"
                : tournament.status === "UPCOMING"
                ? "sr-upcoming"
                : "sr-completed"
            }`}
          >
            {statusLabels[tournament.status]}
          </span>
        </article>
      ))}
    </div>
  );
}

function Leaderboard() {
  return (
    <section className="sr-panel">
      <div className="sr-section-head">
        <h2 className="sr-section-title">🏆 Classement</h2>
        <span className="sr-section-link">Minecraft · Any%</span>
      </div>
      {leaderboard.map((player) => (
        <div className="sr-leader-row" key={player.rank}>
          <div
            className={`sr-rank ${
              player.rank === 1 ? "gold" : player.rank === 2 ? "silver" : ""
            }`}
          >
            {String(player.rank).padStart(2, "0")}
          </div>
          <div>
            <div className="sr-player">{player.name}</div>
            <div className="sr-player-sub">{player.game}</div>
          </div>
          <div>
            <div className="sr-time">{player.time}</div>
            <div className="sr-points">{player.points} pts</div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default SpeedrunApp;
