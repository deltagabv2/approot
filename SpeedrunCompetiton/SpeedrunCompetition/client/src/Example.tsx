import { useEffect, useState, type ReactNode, type FormEvent } from "react";
import { rootClient } from "@rootsdk/client-app";
import {
  tournamentServiceClient,
  TournamentServiceClientEvent,
  catalogServiceClient,
  runServiceClient,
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
  gameId?: string;
  categoryId?: string;
  endsAt?: string;
  description?: string;
  rules?: string;
  authorizedAdminIds?: string[];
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

function runTimeToMilliseconds(value: string): number {
  const parts = value.split(":").map(Number);
  if (parts.some((part) => !Number.isFinite(part))) return Number.MAX_SAFE_INTEGER;
  const seconds = parts.pop() ?? 0;
  const minutes = parts.pop() ?? 0;
  const hours = parts.pop() ?? 0;
  return ((hours * 60 + minutes) * 60 + seconds) * 1000;
}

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
  { label: "Jeux", icon: "game" as const },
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
  const [isAdmin, setIsAdmin] = useState(false);
  const [joinedTournamentIds, setJoinedTournamentIds] = useState<string[]>([]);
  const [isJoined, setIsJoined] = useState(false);
  const [joinPromptOpen, setJoinPromptOpen] = useState(false);
  const [joinSaving, setJoinSaving] = useState(false);
  const [canModerate, setCanModerate] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [selectedTournament, setSelectedTournament] = useState<TournamentItem | null>(null);
  const [approvedRuns, setApprovedRuns] = useState<any[]>([]);
  const [pendingRuns, setPendingRuns] = useState<any[]>([]);
  const [runTime, setRunTime] = useState("");
  const [runVideoUrl, setRunVideoUrl] = useState("");
  const [runVideoUploadToken, setRunVideoUploadToken] = useState("");
  const [videoUploading, setVideoUploading] = useState(false);
  const [runMessage, setRunMessage] = useState("");
  const [runSaving, setRunSaving] = useState(false);
  const [moderatorIdsInput, setModeratorIdsInput] = useState("");
  const [endDateInput, setEndDateInput] = useState("");
  const [descriptionInput, setDescriptionInput] = useState("");
  const [rulesInput, setRulesInput] = useState("");
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [moderatorComment, setModeratorComment] = useState<Record<string, string>>({});

  const [title, setTitle] = useState("");
  const [game, setGame] = useState("");
  const [category, setCategory] = useState("");
  const [gameId, setGameId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [description, setDescription] = useState("");
  const [rules, setRules] = useState("");

  const [games, setGames] = useState<GameOption[]>([]);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [loadingGames, setLoadingGames] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [browseGame, setBrowseGame] = useState<GameOption | null>(null);
  const [browseCategories, setBrowseCategories] = useState<CategoryOption[]>([]);
  const [browseCategoryId, setBrowseCategoryId] = useState("");
  const [videoModalUrl, setVideoModalUrl] = useState("");

  async function loadTournaments() {
    try {
      setError("");
      const response = await tournamentServiceClient.list({});
      setTournaments(response.tournaments);
      setIsAdmin(response.isAdmin);
      setJoinedTournamentIds(response.joinedTournamentIds ?? []);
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

  async function openTournament(tournament: TournamentItem) {
    setSelectedTournament(tournament);
    setIsJoined(joinedTournamentIds.includes(tournament.id));
    setJoinPromptOpen(false);
    setSection("Détail tournoi");
    setRunMessage("");
    setModeratorIdsInput((tournament.authorizedAdminIds ?? []).join(", "));
    setEndDateInput(tournament.endsAt ? new Date(tournament.endsAt).toISOString().slice(0, 16) : "");
    setDescriptionInput(tournament.description ?? "");
    setRulesInput(tournament.rules ?? "");
    setCanModerate(false);
    try {
      const response = await runServiceClient.listByTournament({ tournamentId: tournament.id });
      setApprovedRuns(response.submissions);
    } catch (err) {
      console.error("Erreur de chargement du classement :", err);
      setApprovedRuns([]);
    }
    try {
      const response = await runServiceClient.listPending({ tournamentId: tournament.id });
      setPendingRuns(response.submissions);
      setCanModerate(true);
    } catch {
      setPendingRuns([]);
      setCanModerate(false);
    }
  }

  async function chooseRunVideo() {
    try {
      setVideoUploading(true);
      setRunMessage("");
      const response = await rootClient.assets.fileUpload({ fileType: "all", multiple: false });
      const token = response.tokens?.[0];
      if (!token) {
        setRunMessage("Aucun fichier vidéo n’a été sélectionné.");
        return;
      }
      setRunVideoUploadToken(token);
      setRunVideoUrl("");
      setRunMessage("Fichier sélectionné. Il sera enregistré avec ta run.");
    } catch (err) {
      console.error("Erreur de sélection de la vidéo :", err);
      setRunMessage("Impossible de sélectionner le fichier. Vérifie les autorisations Root.");
    } finally {
      setVideoUploading(false);
    }
  }

  async function submitRun(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedTournament) return;
    if (!isJoined) { setJoinPromptOpen(true); return; }
    try {
      setRunSaving(true);
      setRunMessage("");
      await runServiceClient.submit({ tournamentId: selectedTournament.id, time: runTime.trim(), videoUrl: runVideoUrl.trim(), videoUploadToken: runVideoUploadToken, joinOnly: false });
      setRunTime("");
      setRunVideoUrl("");
      setRunVideoUploadToken("");
      setRunMessage("Run envoyée ! Elle apparaîtra dans le classement après validation.");
      const pendingResponse = await runServiceClient.listPending({ tournamentId: selectedTournament.id }).catch(() => ({ submissions: [] }));
      setPendingRuns(pendingResponse.submissions);
      await loadTournaments();
      const refreshed = await tournamentServiceClient.list({});
      const currentTournament = refreshed.tournaments.find((item) => item.id === selectedTournament.id);
      if (currentTournament) setSelectedTournament(currentTournament);
    } catch (err) {
      console.error("Erreur d'envoi de la run :", err);
      const details = err instanceof Error ? err.message : String(err);
      setRunMessage(`Impossible d'envoyer la run : ${details || "erreur inconnue côté serveur"}`);
    } finally {
      setRunSaving(false);
    }
  }

  async function joinTournamentAndSubmit() {
    if (!selectedTournament) return;
    try {
      setJoinSaving(true);
      await runServiceClient.submit({ tournamentId: selectedTournament.id, time: "", videoUrl: "", videoUploadToken: "", joinOnly: true });
      setIsJoined(true);
      setJoinedTournamentIds((ids) => ids.includes(selectedTournament.id) ? ids : [...ids, selectedTournament.id]);
      setTournaments((items) => items.map((item) => item.id === selectedTournament.id ? { ...item, entrants: item.entrants + 1 } : item));
      setSelectedTournament((item) => item ? { ...item, entrants: item.entrants + 1 } : item);
      setJoinPromptOpen(false);
      await runServiceClient.submit({ tournamentId: selectedTournament.id, time: runTime.trim(), videoUrl: runVideoUrl.trim(), videoUploadToken: runVideoUploadToken, joinOnly: false });
      setRunTime(""); setRunVideoUrl(""); setRunVideoUploadToken("");
      setRunMessage("Inscription confirmée et run envoyée ! Elle apparaîtra dans le classement après validation.");
      await loadTournaments();
    } catch (err) {
      console.error("Erreur d'inscription ou d'envoi :", err);
      setRunMessage(`Inscription effectuée, mais impossible d'envoyer la run : ${err instanceof Error ? err.message : String(err)}`);
      setJoinPromptOpen(false); await loadTournaments();
    } finally { setJoinSaving(false); }
  }

  async function reviewRun(submissionId: string, approved: boolean) {
    if (!selectedTournament) return;
    try {
      await runServiceClient.review({ submissionId, approved, moderatorComment: moderatorComment[submissionId] ?? "" });
      setPendingRuns((current) => current.filter((item) => item.id !== submissionId));
      if (approved) {
        const response = await runServiceClient.listByTournament({ tournamentId: selectedTournament.id });
        setApprovedRuns(response.submissions);
      }
    } catch (err) {
      console.error("Erreur de modération :", err);
      setRunMessage("Action refusée : vérifie que ton compte est administrateur ou modérateur de ce tournoi.");
    }
  }

  async function saveTournamentSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedTournament) return;
    try {
      setSettingsSaving(true);
      const updated = await tournamentServiceClient.update({
        id: selectedTournament.id,
        title: selectedTournament.title,
        game: selectedTournament.game,
        category: selectedTournament.category,
        startsAt: selectedTournament.startsAt,
        gameId: selectedTournament.gameId ?? "",
        categoryId: selectedTournament.categoryId ?? "",
        endsAt: endDateInput ? new Date(endDateInput).toISOString() : "",
        description: descriptionInput,
        rules: rulesInput,
        authorizedAdminIds: moderatorIdsInput.split(",").map((id) => id.trim()).filter(Boolean),
      });
      const updatedTournament = updated.tournament;

      if (!updatedTournament) {
        throw new Error("Le serveur n'a pas renvoyé le tournoi mis à jour.");
      }

      setSelectedTournament(updatedTournament);

      setTournaments((current) =>
        current.map((item) =>
          item.id === updatedTournament.id ? updatedTournament : item
        )
      );

setRunMessage("Paramètres du tournoi enregistrés.");
    } catch (err) {
      console.error("Erreur de mise à jour :", err);
      setRunMessage("Impossible d'enregistrer les paramètres. Cette action nécessite les droits administrateur.");
    } finally {
      setSettingsSaving(false);
    }
  }

  const visibleTournaments = tournaments.filter((t) =>
    `${t.title} ${t.game} ${t.category}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  async function openGameCategories(selectedGame: GameOption) {
    setBrowseGame(selectedGame);
    setBrowseCategoryId("");
    setBrowseCategories([]);
    setLoadingCategories(true);
    try {
      const response = await catalogServiceClient.listCategories({ gameId: selectedGame.id, search: "" });
      setBrowseCategories(response.categories);
    } catch (err) {
      console.error("Erreur de chargement des catégories :", err);
      setError("Impossible de charger les catégories de ce jeu.");
    } finally {
      setLoadingCategories(false);
    }
  }

  function getVideoEmbedUrl(value: string): string {
    try {
      const url = new URL(value);
      const host = url.hostname.toLowerCase().replace(/^www\./, "");
      let id = "";
      if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] ?? "";
      else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
        id = url.pathname === "/watch" ? url.searchParams.get("v") ?? "" : url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1] ?? "";
      }
      return /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1` : value;
    } catch {
      return value;
    }
  }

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
    setEndsAt("");
    setDescription("");
    setRules("");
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

    if (endsAt && new Date(endsAt).getTime() <= date.getTime()) {
      setError("La date de fin doit être postérieure à la date de début.");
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
        endsAt: endsAt ? new Date(endsAt).toISOString() : "",
        description: description.trim(),
        rules: rules.trim(),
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
        {isAdmin && (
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
        )}
        <div className="sidebar-bottom">
          <div className="online"><i/> Connexion au serveur</div>
          <div className="profile">
            <div className="profile-avatar">DG</div>
            <div><b>Deltagab</b><span>{isAdmin ? "Administrateur" : "Membre"}</span></div>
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
              {isAdmin && (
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
              )}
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
                        <button className="tournament tournament-open" key={t.id} onClick={() => void openTournament(t)}>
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
                          <Icon name="arrow" size={16}/>
                        </button>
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

            <footer className="page-footer">
              <span>SpeedrunApp <b>·</b> Communauté, compétition, records.</span>
              <span>Fait pour les chasseurs de PB <em>♥</em></span>
            </footer>
          </div>
        ) : section === "Jeux" ? (
          <div className="page games-page">
            <section className="welcome">
              <div>
                <div className="eyebrow"><i/> CATALOGUE COMMUNAUTAIRE</div>
                <h1>Explore les <em>jeux</em></h1>
                <p>Choisis un jeu, puis une catégorie pour retrouver les tournois correspondants.</p>
              </div>
              {browseGame && <button className="secondary-action" onClick={() => { setBrowseGame(null); setBrowseCategoryId(""); }}>Tous les jeux</button>}
            </section>
            {!browseGame ? (
              loadingGames ? <p className="empty">Chargement des jeux…</p> : (
                <div className="game-card-grid">
                  {games.map((item) => {
                    const count = tournaments.filter((t) => t.gameId === item.id).length;
                    return (
                      <button className="game-card panel" key={item.id} onClick={() => void openGameCategories(item)}>
                        <span className="game-card-icon"><Icon name="game" size={25}/></span>
                        <span className="game-card-copy"><b>{item.name}</b><small>{count} tournoi{count > 1 ? "s" : ""}</small></span>
                        <Icon name="arrow"/>
                      </button>
                    );
                  })}
                  {!games.length && <p className="empty">Aucun jeu approuvé dans le catalogue pour le moment.</p>}
                </div>
              )
            ) : (
              <>
                <div className="games-breadcrumb"><button className="link-btn" onClick={() => { setBrowseGame(null); setBrowseCategoryId(""); }}>Jeux</button><span>/</span><b>{browseGame.name}</b></div>
                <section className="panel games-category-panel">
                  <div className="panel-head"><div><div className="kicker">CATÉGORIES</div><h2>{browseGame.name}</h2></div></div>
                  {loadingCategories ? <p className="empty">Chargement des catégories…</p> : (
                    <div className="category-choice-list">
                      <button className={`category-choice ${browseCategoryId === "" ? "selected" : ""}`} onClick={() => setBrowseCategoryId("")}>
                        <span className="category-choice-icon"><Icon name="grid"/></span><span><b>Toutes les catégories</b><small>Afficher tous les tournois de ce jeu</small></span><span className="category-choice-check">{browseCategoryId === "" ? "✓" : ""}</span>
                      </button>
                      {browseCategories.map((item) => (
                        <button className={`category-choice ${browseCategoryId === item.id ? "selected" : ""}`} key={item.id} onClick={() => setBrowseCategoryId(item.id)}>
                          <span className="category-choice-icon"><Icon name="trophy"/></span><span><b>{item.name}</b><small>{tournaments.filter((t) => t.gameId === browseGame.id && t.categoryId === item.id).length} tournoi(s)</small></span><span className="category-choice-check">{browseCategoryId === item.id ? "✓" : ""}</span>
                        </button>
                      ))}
                      {!browseCategories.length && <p className="empty">Aucune catégorie approuvée pour ce jeu.</p>}
                    </div>
                  )}
                </section>
                <section className="panel games-tournaments-panel">
                  <div className="panel-head"><div><div className="kicker">TOURNOIS DISPONIBLES</div><h2>{browseCategoryId ? browseCategories.find((c) => c.id === browseCategoryId)?.name : "Tous les tournois"}</h2></div></div>
                  <div className="tournament-list">
                    {tournaments.filter((t) => t.gameId === browseGame.id && (!browseCategoryId || t.categoryId === browseCategoryId)).map((t) => (
                      <button className="tournament tournament-open" key={t.id} onClick={() => void openTournament(t)}>
                        <div className="game-icon purple">{browseGame.name.split(/\s+/).map((part) => part[0] ?? "").join("").slice(0,2).toUpperCase()}</div>
                        <div className="tournament-info"><b>{t.title}</b><div className="meta">{t.category}</div><div className="tournament-foot"><span className="date"><Icon name="calendar" size={13}/>{formatTournamentDate(t.startsAt)}</span><span className="status"><i/>{t.status}</span></div></div>
                        <div className="entrants"><Icon name="users" size={15}/><b>{t.entrants}</b></div><Icon name="arrow" size={16}/>
                      </button>
                    ))}
                    {!tournaments.some((t) => t.gameId === browseGame.id && (!browseCategoryId || t.categoryId === browseCategoryId)) && <p className="empty">Aucun tournoi ne correspond à cette sélection pour le moment.</p>}
                  </div>
                </section>
              </>
            )}
          </div>
        ) : section === "Détail tournoi" && selectedTournament ? (
          <div className="page tournament-detail-page">
            <button className="link-btn" onClick={() => setSection("Tournois")}>← Retour aux tournois</button>
            <section className="tournament-hero panel">
              <div className="eyebrow"><i/> TOURNOI COMMUNAUTAIRE · {selectedTournament.status}</div>
              <h1>{selectedTournament.title}</h1>
              <p>{selectedTournament.game} <span>·</span> {selectedTournament.category}</p>
              {selectedTournament.description && <p>{selectedTournament.description}</p>}
              <div className="detail-dates">
                <span><Icon name="calendar" size={15}/> Début : {formatTournamentDate(selectedTournament.startsAt)}</span>
                <span><Icon name="clock" size={15}/> Fin : {selectedTournament.endsAt ? formatTournamentDate(selectedTournament.endsAt) : "Non définie"}</span>
                <span><Icon name="users" size={15}/> {selectedTournament.entrants} participant(s)</span>
              </div>
            </section>
            <section className="detail-grid">
              <article className="panel">
                <div className="panel-head"><div><div className="kicker">PARTICIPATION</div><h2>Soumettre une run</h2></div></div>
                <p className="detail-help">Entre ton meilleur temps et ajoute une preuve vidéo YouTube. La run sera vérifiée par un modérateur avant d'être classée.</p>
                <form className="detail-form" onSubmit={submitRun}>
                  <label>Temps réalisé<input value={runTime} onChange={(e) => setRunTime(e.target.value)} placeholder="12:34.567" required /></label>
                  <label>Lien vidéo YouTube (facultatif si tu ajoutes un fichier)<input type="url" value={runVideoUrl} onChange={(e) => { setRunVideoUrl(e.target.value); setRunVideoUploadToken(""); }} placeholder="https://youtu.be/ID ou youtube.com/watch?v=…" required={!runVideoUploadToken} /></label>
                  <div className="video-upload-row"><button className="secondary-action" type="button" disabled={videoUploading} onClick={() => void chooseRunVideo()}>{videoUploading ? "Sélection…" : "Choisir un fichier vidéo dans Root"}</button>{runVideoUploadToken && <span className="video-upload-success">✓ Fichier prêt à envoyer</span>}</div>
                  {runVideoUrl && <button className="video-preview-link" type="button" onClick={() => setVideoModalUrl(runVideoUrl)}>▶ Prévisualiser la vidéo</button>}
                  <button className="primary" type="submit" disabled={runSaving}>{runSaving ? "Envoi…" : "Envoyer ma run"} <Icon name="arrow" size={16}/></button>
                </form>
                {runMessage && <p className="detail-feedback" role="status">{runMessage}</p>}
                {isJoined && <p className="detail-feedback joined-feedback">✓ Tu participes à ce tournoi.</p>}
              </article>
              <article className="panel">
                <div className="panel-head"><div><div className="kicker">RÈGLEMENT</div><h2>Règles du tournoi</h2></div></div>
                <p className="rules-copy">{selectedTournament.rules || "Aucun règlement personnalisé n'a été ajouté. Les runs doivent respecter les règles de la catégorie sélectionnée."}</p>
                <div className="detail-info-row"><span>Catégorie</span><b>{selectedTournament.category}</b></div>
                <div className="detail-info-row"><span>Preuve requise</span><b>Vidéo YouTube</b></div>
                <div className="detail-info-row"><span>Validation</span><b>Modération humaine</b></div>
              </article>
            </section>
            <section className="panel leaderboard detail-leaderboard">
              <div className="panel-head"><div><div className="kicker">MEILLEURS TEMPS VALIDÉS</div><h2>Classement du tournoi</h2></div><span className="live"><i/> ACTUALISÉ</span></div>
              {approvedRuns.length ? (
                <div className="detail-run-list">
                  {[...approvedRuns].sort((a, b) => runTimeToMilliseconds(a.time) - runTimeToMilliseconds(b.time)).map((run, index) => (
                    <div className="detail-run-row" key={run.id}>
                      <b className="detail-rank">#{index + 1}</b><span className="detail-run-user">{run.userId}</span><strong>{run.time}</strong><button className="video-preview-link" type="button" onClick={() => setVideoModalUrl(run.videoUrl)}>▶ Voir la vidéo</button>
                    </div>
                  ))}
                </div>
              ) : <p className="empty">Aucune run validée pour le moment. Sois le premier à entrer dans le classement !</p>}
            </section>
            {canModerate && (
            <section className="panel">
              <div className="panel-head"><div><div className="kicker">MODÉRATION</div><h2>Soumissions en attente</h2></div><span className="panel-count">{pendingRuns.length}</span></div>
              {pendingRuns.length ? pendingRuns.map((run) => (
                <div className="pending-run" key={run.id}>
                  <div><b>{run.userId}</b><span>{run.time} · <button className="video-preview-link" type="button" onClick={() => setVideoModalUrl(run.videoUrl)}>▶ Ouvrir la vidéo</button></span></div>
                  <input aria-label="Commentaire de modération" value={moderatorComment[run.id] ?? ""} onChange={(e) => setModeratorComment((current) => ({ ...current, [run.id]: e.target.value }))} placeholder="Commentaire (facultatif)" />
                  <div className="pending-actions"><button className="secondary-action" onClick={() => void reviewRun(run.id, false)}>Refuser</button><button className="primary" onClick={() => void reviewRun(run.id, true)}>Valider</button></div>
                </div>
              )) : <p className="empty">Aucune soumission en attente.</p>}
            </section>
            )}
            {isAdmin && (
            <section className="panel">
              <div className="panel-head"><div><div className="kicker">ADMINISTRATION</div><h2>Paramètres du tournoi</h2></div></div>
              <p className="detail-help">Les identifiants ajoutés ici pourront modérer les runs de ce tournoi, même si ces personnes participent elles-mêmes à la compétition. Seul un administrateur de la communauté peut modifier cette liste et les dates.</p>
              <form className="detail-form settings-form" onSubmit={saveTournamentSettings}>
                <label>Date et heure de fin<input type="datetime-local" value={endDateInput} onChange={(e) => setEndDateInput(e.target.value)} /></label>
                <label>Description<textarea rows={2} value={descriptionInput} onChange={(e) => setDescriptionInput(e.target.value)} /></label>
                <label>Règlement<textarea rows={4} value={rulesInput} onChange={(e) => setRulesInput(e.target.value)} /></label>
                <label>Identifiants Root des modérateurs autorisés<textarea rows={3} value={moderatorIdsInput} onChange={(e) => setModeratorIdsInput(e.target.value)} placeholder="user-id-1, user-id-2" /></label>
                <button className="primary" type="submit" disabled={settingsSaving}>{settingsSaving ? "Enregistrement…" : "Enregistrer les paramètres"}</button>
              </form>
            </section>
            )}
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

      {videoModalUrl && <div className="modal-backdrop video-modal-backdrop" role="presentation" onClick={() => setVideoModalUrl("")}><section className="modal video-modal" role="dialog" aria-modal="true" aria-label="Lecture de la vidéo" onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" aria-label="Fermer" onClick={() => setVideoModalUrl("")}>×</button><div className="kicker">PREUVE VIDÉO</div><h2>Vidéo de la run</h2><div className="video-frame">{getVideoEmbedUrl(videoModalUrl).includes("youtube-nocookie.com/embed/") ? <iframe src={getVideoEmbedUrl(videoModalUrl)} title="Vidéo de la run" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /> : <video src={videoModalUrl} controls autoPlay />}</div><a className="video-fallback-link" href={videoModalUrl} target="_blank" rel="noreferrer">Ouvrir la source dans un nouvel onglet ↗</a></section></div>}
      {joinPromptOpen && selectedTournament && <div className="modal-backdrop" role="presentation"><section className="modal join-modal" role="dialog" aria-modal="true" aria-labelledby="join-title"><button className="modal-close" type="button" aria-label="Fermer" onClick={() => setJoinPromptOpen(false)}>×</button><div className="modal-symbol"><Icon name="users" size={24}/></div><div className="kicker">PARTICIPATION</div><h2 id="join-title">Rejoindre le tournoi ?</h2><p>Tu ne participes pas encore à « {selectedTournament.title} ». Rejoins le tournoi pour enregistrer ta participation et envoyer ta run.</p><button className="primary modal-action" type="button" disabled={joinSaving} onClick={() => void joinTournamentAndSubmit()}>{joinSaving ? "Inscription…" : "Rejoindre et envoyer ma run"} <Icon name="arrow" size={16}/></button><button className="secondary-action modal-cancel" type="button" disabled={joinSaving} onClick={() => setJoinPromptOpen(false)}>Pas maintenant</button></section></div>}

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
                  <label>Date et heure de fin (facultatif)<input type="datetime-local" value={endsAt} onChange={(event) => setEndsAt(event.target.value)} /></label>
                  <label>Description<textarea rows={2} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Présente le défi aux participants…" /></label>
                  <label>Règlement<textarea rows={3} value={rules} onChange={(event) => setRules(event.target.value)} placeholder="Règles, glitches autorisés, paramètres…" /></label>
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
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
