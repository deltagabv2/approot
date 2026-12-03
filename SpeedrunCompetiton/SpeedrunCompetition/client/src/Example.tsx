import { useEffect, useState, type ReactNode, type FormEvent } from "react";
import {
  tournamentServiceClient,
  TournamentServiceClientEvent,
  catalogServiceClient,
} from "@speedruncompetition/gen-client";
import "./App.css";

type TournamentItem = {
  id: string;
  title: string;
  game: string;
  category: string;
  startsAt: string;
  entrants: number;
  status: string;
};

type GameOption = {
  id: string;
  name: string;
};

type CategoryOption = {
  id: string;
  gameId: string;
  name: string;
};

type IconName =
  | "grid" | "trophy" | "chart" | "game" | "bell" | "search"
  | "plus" | "arrow" | "clock" | "users" | "zap" | "calendar" | "more";

function formatTournamentDate(value: string): string {
  if (!value) return "Date à confirmer";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
    trophy: <><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/></>,
    chart: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-6"/></>,
    game: <><path d="M6 10h12a4 4 0 0 1 3.8 5.2l-.7 2.3a2 2 0 0 1-3.3.9L15 15H9l-2.8 3.4a2 2 0 0 1-3.3-.9l-.7-2.3A4 4 0 0 1 6 10Z"/><path d="M7 12v4M5 14h4M16 13h.01M18 15h.01"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
    zap: <path d="m13 2-3 8h7l-6 12 2-9H6l7-11Z"/>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const nav = [
  { label: "Dashboard", icon: "grid" as const },
  { label: "Tournois", icon: "trophy" as const },
  { label: "Classement", icon: "chart" as const },
  { label: "Jeux", icon: "game" as const },
];

const runners = [
  { rank: "01", name: "Nexu", game: "Celeste", time: "28:41.52", initials: "NX", tone: "violet", trend: "+2" },
  { rank: "02", name: "Kiro", game: "Minecraft", time: "12:08.319", initials: "KI", tone: "cyan", trend: "—" },
  { rank: "03", name: "Luma", game: "Hollow Knight", time: "34:52.10", initials: "LU", tone: "orange", trend: "+1" },
];

function Stat({
  icon,
  label,
  value,
  change,
  tone,
}: {
  icon: IconName;
  label: string;
  value: string;
  change: string;
  tone: string;
}) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon name={icon} size={19}/></div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-change">↗ {change}</div>
      <div className={`spark ${tone}`}>
        <i/><i/><i/><i/><i/><i/><i/><i/>
      </div>
    </article>
  );
}

function Activity({
  initials,
  tone,
  time,
  children,
}: {
  initials: string;
  tone: string;
  time: string;
  children: ReactNode;
}) {
  return (
    <div className="activity-item">
      <div className={`avatar ${tone}`}>{initials}</div>
      <div className="activity-copy">
        <p>{children}</p>
        <span>{time}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [section, setSection] = useState("Dashboard");
  const [query, setQuery] = useState("");
  const [notifications, setNotifications] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [createStep, setCreateStep] = useState(1);

  const [tournaments, setTournaments] = useState<TournamentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [game, setGame] = useState("");
  const [category, setCategory] = useState("");
  const [gameId, setGameId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [startsAt, setStartsAt] = useState("");

  const [games, setGames] = useState<GameOption[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [loadingGames, setLoadingGames] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(false);

  async function loadTournaments() {
    try {
      setError("");
      const response = await tournamentServiceClient.list({});
      setTournaments(response.tournaments);
    } catch (err) {
      console.error("Erreur de chargement des tournois :", err);
      setError("Impossible de charger les tournois. Vérifie que le serveur est démarré.");
    } finally {
      setLoading(false);
    }
  }

  // Charge les jeux disponibles dans le catalogue.
  useEffect(() => {
    let cancelled = false;

    async function loadGames() {
      try {
        setLoadingGames(true);

        const response = await catalogServiceClient.listGames({
          search: "",
        });

        if (!cancelled) {
          setGames(response.games);
        }
      } catch (err) {
        console.error("Erreur de chargement du catalogue :", err);

        if (!cancelled) {
          setError("Impossible de charger les jeux du catalogue.");
        }
      } finally {
        if (!cancelled) {
          setLoadingGames(false);
        }
      }
    }

    void loadGames();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    void loadTournaments();
  }, []);

  // Écoute les nouveaux tournois envoyés par le serveur.
  useEffect(() => {
    const handleTournamentCreated = (event: {
      tournament?: TournamentItem;
    }) => {
      const tournament = event.tournament;

      if (!tournament) return;

      setTournaments((current) => {
        if (current.some((item) => item.id === tournament.id)) {
          return current;
        }

        return [tournament, ...current];
      });
    };

    tournamentServiceClient.on(
      TournamentServiceClientEvent.Created,
      handleTournamentCreated
    );

    return () => {
      tournamentServiceClient.off(
        TournamentServiceClientEvent.Created,
        handleTournamentCreated
      );
    };
  }, []);

  const visibleTournaments = tournaments.filter((t) =>
    `${t.title} ${t.game} ${t.category}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  async function handleGameChange(selectedGameId: string) {
    const selectedGame = games.find((item) => item.id === selectedGameId);

    setGameId(selectedGameId);
    setGame(selectedGame?.name ?? "");
    setCategoryId("");
    setCategory("");
    setCategories([]);
    setError("");

    if (!selectedGameId) return;

    try {
      setLoadingCategories(true);

      const response = await catalogServiceClient.listCategories({
        gameId: selectedGameId,
        search: "",
      });

      // Ne conserve les catégories que pour le jeu actuellement sélectionné.
      setCategories(response.categories);
    } catch (err) {
      console.error("Erreur de chargement des catégories :", err);
      setError("Impossible de charger les catégories de ce jeu.");
    } finally {
      setLoadingCategories(false);
    }
  }

  function handleCategoryChange(selectedCategoryId: string) {
    const selectedCategory = categories.find(
      (item) => item.id === selectedCategoryId
    );

    setCategoryId(selectedCategoryId);
    setCategory(selectedCategory?.name ?? "");
  }

  function resetCreateForm() {
    setTitle("");
    setGame("");
    setCategory("");
    setGameId("");
    setCategoryId("");
    setStartsAt("");
    setCategories([]);
    setCreateStep(1);
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!gameId || !categoryId) {
      setError("Sélectionne un jeu et une catégorie du catalogue.");
      return;
    }

    if (!title.trim() || !game.trim() || !category.trim() || !startsAt) {
      setError("Remplis tous les champs avant de créer le tournoi.");
      return;
    }

    const selectedCategory = categories.find(
      (item) => item.id === categoryId
    );

    if (!selectedCategory || selectedCategory.gameId !== gameId) {
      setError("La catégorie sélectionnée ne correspond pas au jeu choisi.");
      return;
    }

    const date = new Date(startsAt);

    if (Number.isNaN(date.getTime())) {
      setError("La date du tournoi est invalide.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await tournamentServiceClient.create({
        title: title.trim(),
        game: game.trim(),
        category: category.trim(),
        startsAt: date.toISOString(),
        gameId,
        categoryId,
      });

      resetCreateForm();
      setCreateOpen(false);

      await loadTournaments();
    } catch (err) {
      console.error("Erreur de création du tournoi :", err);
      setError("La création a échoué. Vérifie la connexion au serveur et le catalogue.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="speedrun-app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Icon name="zap" size={22}/></div>
          <div>
            <div className="brand-name">speedrun<span>app</span></div>
            <div className="brand-caption">COMMUNITY HUB</div>
          </div>
        </div>

        <div className="community">
          <div className="community-mark">S</div>
          <div className="community-name">
            <b>Speedrun France</b>
            <span>Communauté</span>
          </div>
          <span className="community-chevron">⌄</span>
        </div>

        <div className="nav-label">ESPACE COMMUNAUTÉ</div>
        <nav>
          {nav.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${section === item.label ? "active" : ""}`}
              onClick={() => setSection(item.label)}
            >
              <Icon name={item.icon}/>
              <span>{item.label}</span>
              {item.label === "Tournois" && <small>{tournaments.length}</small>}
            </button>
          ))}
        </nav>

        <div className="side-separator"/>
        <div className="nav-label">RACCOURCIS</div>
        <button
          className="nav-item"
          onClick={() => {
            setError("");
            setCreateStep(1);
            setCreateOpen(true);
          }}
        >
          <span className="mini-plus"><Icon name="plus" size={15}/></span>
          <span>Créer un tournoi</span>
        </button>
        <button className="nav-item" onClick={() => setSection("Classement")}>
          <Icon name="chart"/><span>Records récents</span>
        </button>

        <div className="sidebar-bottom">
          <div className="online"><i/> Connexion au serveur</div>
          <div className="profile">
            <div className="profile-avatar">DG</div>
            <div><b>Deltagab</b><span>Administrateur</span></div>
            <button aria-label="Options"><Icon name="more"/></button>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="crumb">Speedrun France <span>/</span> <b>{section}</b></div>
          <div className="top-actions">
            <label className="search">
              <Icon name="search" size={17}/>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un tournoi…"
              />
              <kbd>⌘ K</kbd>
            </label>
            <div className="notification-wrap">
              <button
                className="icon-btn"
                aria-label="Notifications"
                onClick={() => setNotifications(!notifications)}
              >
                <Icon name="bell"/><i/>
              </button>
              {notifications && (
                <div className="notification-pop">
                  <b>Notifications</b>
                  <p>Tu es à jour ! Les inscriptions et nouveaux records apparaîtront ici.</p>
                </div>
              )}
            </div>
          </div>
        </header>

        {section === "Dashboard" || section === "Tournois" ? (
          <div className="page">
            <section className="welcome">
              <div>
                <div className="eyebrow"><i/> TON ESPACE SPEEDRUN</div>
                <h1>
                  {section === "Dashboard"
                    ? <>Prêt à battre des <em>records</em> ?</>
                    : <>Tous les <em>tournois</em></>}
                </h1>
                <p>
                  {section === "Dashboard"
                    ? "Retrouve l’activité de ta communauté et les prochains défis."
                    : "Retrouve les tournois enregistrés pour ta communauté."}
                </p>
              </div>
              <button
                className="primary"
                onClick={() => {
                  setError("");
                  setCreateStep(1);
                  setCreateOpen(true);
                }}
              >
                <Icon name="plus"/> Créer un tournoi
              </button>
            </section>

            {section === "Dashboard" && (
              <section className="stats">
                <Stat icon="trophy" label="Tournois enregistrés" value={String(tournaments.length).padStart(2, "0")} change="Données du serveur" tone="purple"/>
                <Stat icon="users" label="Speedrunners" value="248" change="Données de démonstration" tone="blue"/>
                <Stat icon="zap" label="Records validés" value="1 392" change="Données de démonstration" tone="orange"/>
                <Stat icon="clock" label="Heures jouées" value="864 h" change="Données de démonstration" tone="green"/>
              </section>
            )}

            <section className="main-grid">
              <article className="panel">
                <div className="panel-head">
                  <div>
                    <div className="kicker">
                      {section === "Dashboard" ? "À NE PAS MANQUER" : "COMMUNAUTÉ"}
                    </div>
                    <h2>
                      {section === "Dashboard" ? "Prochains tournois" : "Tournois"}
                      {" "}<small>{String(tournaments.length).padStart(2, "0")}</small>
                    </h2>
                  </div>
                  <button className="link-btn" onClick={() => setSection("Tournois")}>
                    Tout voir <Icon name="arrow" size={15}/>
                  </button>
                </div>

                <div className="tournament-list">
                  {loading ? (
                    <p className="empty">Chargement des tournois…</p>
                  ) : error && tournaments.length === 0 ? (
                    <div className="empty">
                      <p>{error}</p>
                      <button className="link-btn" onClick={() => void loadTournaments()}>
                        Réessayer <Icon name="arrow" size={15}/>
                      </button>
                    </div>
                  ) : visibleTournaments.length ? (
                    visibleTournaments.map((t) => {
                      const code = t.game
                        .split(/\s+/)
                        .map((part) => part[0] ?? "")
                        .join("")
                        .slice(0, 2)
                        .toUpperCase();

                      return (
                        <div className="tournament" key={t.id}>
                          <div className="game-icon purple">{code}</div>
                          <div className="tournament-info">
                            <b>{t.title}</b>
                            <div className="meta">{t.game} <span>·</span> {t.category}</div>
                            <div className="tournament-foot">
                              <span className="date">
                                <Icon name="calendar" size={13}/>
                                {formatTournamentDate(t.startsAt)}
                              </span>
                              <span className="status"><i/>{t.status}</span>
                            </div>
                          </div>
                          <div className="entrants">
                            <Icon name="users" size={15}/><b>{t.entrants}</b>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="empty">
                      {query
                        ? `Aucun tournoi ne correspond à « ${query} ».`
                        : "Aucun tournoi pour le moment. Crée le premier !"}
                    </p>
                  )}
                </div>

                <button className="panel-footer" onClick={() => setSection("Tournois")}>
                  Explorer tous les tournois <Icon name="arrow" size={15}/>
                </button>
              </article>

              {section === "Dashboard" && (
                <article className="panel activity">
                  <div className="panel-head">
                    <div>
                      <div className="kicker">EN DIRECT</div>
                      <h2>Activité récente <span className="live"><i/> DEMO</span></h2>
                    </div>
                    <button className="more" aria-label="Plus d'options">
                      <Icon name="more"/>
                    </button>
                  </div>
                  <div className="activity-list">
                    <Activity initials="NX" tone="violet" time="Il y a 12 min">
                      <b>Nexu</b> a soumis un nouveau record sur <b>Celeste Any%</b>
                    </Activity>
                    <Activity initials="KI" tone="cyan" time="Il y a 34 min">
                      <b>Kiro</b> s’est inscrit à <b>Minecraft RSG Challenge</b>
                    </Activity>
                    <Activity initials="LU" tone="orange" time="Il y a 1 h">
                      <b>Luma</b> a rejoint la communauté
                    </Activity>
                  </div>
                  <div className="activity-note">
                    <Icon name="zap" size={15}/> Les événements seront connectés ensuite.
                  </div>
                </article>
              )}
            </section>

            {section === "Dashboard" && (
              <section className="panel leaderboard">
                <div className="panel-head">
                  <div>
                    <div className="kicker">LES PLUS RAPIDES</div>
                    <h2>Top speedrunners</h2>
                  </div>
                  <button className="link-btn" onClick={() => setSection("Classement")}>
                    Classement complet <Icon name="arrow" size={15}/>
                  </button>
                </div>
                <div className="table-wrap">
                  <div className="table-head">
                    <span>RANG</span>
                    <span>SPEEDRUNNER</span>
                    <span>JEU PRINCIPAL</span>
                    <span>MEILLEUR TEMPS</span>
                    <span>TENDANCE</span>
                  </div>
                  {runners.map((r) => (
                    <div className="runner-row" key={r.name}>
                      <span className={`rank ${r.rank === "01" ? "gold" : ""}`}>{r.rank}</span>
                      <div className="runner-name">
                        <div className={`avatar ${r.tone}`}>{r.initials}</div>
                        <b>{r.name}</b>
                      </div>
                      <span className="runner-game">{r.game}</span>
                      <strong className="runner-time">{r.time}</strong>
                      <span className={`trend ${r.trend.startsWith("+") ? "up" : ""}`}>
                        {r.trend.startsWith("+") ? "↗ " : ""}{r.trend}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="table-footer">
                  <span><i/> Classement de démonstration — pas encore connecté</span>
                  <button className="link-btn" onClick={() => setSection("Classement")}>
                    Voir tous les records <Icon name="arrow" size={15}/>
                  </button>
                </div>
              </section>
            )}

            <footer className="page-footer">
              <span>SpeedrunApp <b>·</b> Communauté, compétition, records.</span>
              <span>Fait pour les chasseurs de PB <em>♥</em></span>
            </footer>
          </div>
        ) : (
          <div className="page placeholder-page">
            <div className="eyebrow"><i/> ESPACE COMMUNAUTÉ</div>
            <h1>{section}</h1>
            <p>Cette section sera construite après le Dashboard.</p>
            <div className="panel placeholder">
              <div className="placeholder-icon">
                <Icon name={nav.find((n) => n.label === section)?.icon ?? "grid"} size={25}/>
              </div>
              <h2>On prépare la suite</h2>
              <p>Le Dashboard et la liste des tournois sont en place.</p>
              <button className="primary" onClick={() => setSection("Dashboard")}>
                Retour au Dashboard <Icon name="arrow" size={16}/>
              </button>
            </div>
          </div>
        )}
      </main>

      {createOpen && (
        <div
          className="modal-backdrop"
          onClick={() => !saving && setCreateOpen(false)}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setCreateOpen(false)}
              disabled={saving}
              aria-label="Fermer"
            >
              ×
            </button>

            <div className="modal-symbol"><Icon name="trophy" size={24}/></div>
            <div className="kicker">NOUVEL ÉVÉNEMENT</div>
            <h2 id="modal-title">Créer un tournoi</h2>

            <form onSubmit={handleCreate} className="tournament-form">
              <div className="create-progress" aria-label={`Étape ${createStep} sur 3`}>
                {[1, 2, 3].map((step) => (
                  <div className={`create-progress-step ${createStep >= step ? "active" : ""}`} key={step}>
                    <span>{step}</span>
                    <small>{step === 1 ? "Jeu" : step === 2 ? "Catégorie" : "Détails"}</small>
                  </div>
                ))}
              </div>

              {createStep === 1 && (
                <div className="create-step">
                  <div className="create-step-heading">
                    <span>ÉTAPE 01</span>
                    <h3>Quel jeu veux-tu mettre à l’honneur ?</h3>
                    <p>Choisis d’abord le jeu. Nous afficherons uniquement ses catégories compatibles.</p>
                  </div>
                  <label>
                    Jeu
                    <select
                      value={gameId}
                      onChange={(event) => void handleGameChange(event.target.value)}
                      required
                      disabled={loadingGames || saving}
                    >
                      <option value="">{loadingGames ? "Chargement des jeux…" : "Sélectionner un jeu"}</option>
                      {games.map((item) => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                      ))}
                    </select>
                  </label>
                  {gameId && <div className="selection-summary"><Icon name="game" size={16}/><span><b>{game}</b><small>Jeu sélectionné</small></span></div>}
                  <button className="primary modal-action" type="button" disabled={!gameId || loadingCategories} onClick={() => setCreateStep(2)}>
                    Continuer vers les catégories <Icon name="arrow" size={16}/>
                  </button>
                </div>
              )}

              {createStep === 2 && (
                <div className="create-step">
                  <div className="create-step-heading">
                    <span>ÉTAPE 02 · {game.toUpperCase()}</span>
                    <h3>Quelle catégorie ?</h3>
                    <p>Les catégories proposées correspondent au jeu sélectionné.</p>
                  </div>
                  {loadingCategories ? <p className="empty">Chargement des catégories…</p> : (
                    <div className="category-choice-list">
                      {categories.map((item) => (
                        <button
                          className={`category-choice ${categoryId === item.id ? "selected" : ""}`}
                          type="button"
                          key={item.id}
                          onClick={() => handleCategoryChange(item.id)}
                        >
                          <span className="category-choice-icon"><Icon name="trophy" size={17}/></span>
                          <span><b>{item.name}</b><small>Catégorie officielle du catalogue</small></span>
                          <span className="category-choice-check">{categoryId === item.id ? "✓" : ""}</span>
                        </button>
                      ))}
                      {!categories.length && <p className="empty">Aucune catégorie approuvée pour ce jeu pour le moment.</p>}
                    </div>
                  )}
                  <div className="create-step-actions">
                    <button className="secondary-action" type="button" onClick={() => setCreateStep(1)}>Retour</button>
                    <button className="primary" type="button" disabled={!categoryId} onClick={() => setCreateStep(3)}>
                      Continuer <Icon name="arrow" size={16}/>
                    </button>
                  </div>
                </div>
              )}

              {createStep === 3 && (
                <div className="create-step">
                  <div className="create-step-heading">
                    <span>ÉTAPE 03 · FINALISATION</span>
                    <h3>Configure ton tournoi</h3>
                    <p>Donne-lui un nom et définis sa date de lancement.</p>
                  </div>
                  <div className="selected-game-line"><Icon name="game" size={16}/><b>{game}</b><span>·</span>{category}<button type="button" onClick={() => setCreateStep(2)}>Modifier</button></div>
                  <label>
                    Nom du tournoi
                    <input
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      placeholder={`${game} — ${category} Weekly`}
                      maxLength={80}
                      required
                    />
                  </label>
                  <label>
                    Date et heure de début
                    <input
                      type="datetime-local"
                      value={startsAt}
                      onChange={(event) => setStartsAt(event.target.value)}
                      required
                    />
                  </label>
                  {error && <p className="form-error" role="alert">{error}</p>}
                  <div className="create-step-actions">
                    <button className="secondary-action" type="button" onClick={() => setCreateStep(2)} disabled={saving}>Retour</button>
                    <button className="primary" type="submit" disabled={saving}>
                      {saving ? "Création…" : "Créer le tournoi"} <Icon name="trophy" size={16}/>
                    </button>
                  </div>
                </div>
              )}
              {error && createStep !== 3 && <p className="form-error" role="alert">{error}</p>}
            </form>     </form>
          </section>
        </div>
      )}
    </div>
  );
}
