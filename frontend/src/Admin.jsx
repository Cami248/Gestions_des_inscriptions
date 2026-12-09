
import { useState, useEffect } from "react";
import "./Admin.css";

/* =========================
   DONNÉES DE DÉMONSTRATION
========================= */

const initialDossiers = [
  {
    id: "UG-2026-001",
    nom: "Aline Mbarga",
    email: "aline@exemple.cm",
    filiere: "Génie logiciel",
    niveau: "Niveau IV",
    date: "08/12/2026",
    statut: "En attente",
  },
  {
    id: "UG-2026-002",
    nom: "Yvan Mbog",
    email: "yvan@exemple.cm",
    filiere: "Informatique",
    niveau: "Licence 3",
    date: "07/12/2026",
    statut: "Validé",
  },
  {
    id: "UG-2026-003",
    nom: "Hilda Dibongue",
    email: "hilda@exemple.cm",
    filiere: "Réseaux",
    niveau: "Licence 2",
    date: "06/12/2026",
    statut: "À compléter",
  },
  {
    id: "UG-2026-004",
    nom: "Paul Tchana",
    email: "paul@exemple.cm",
    filiere: "Génie logiciel",
    niveau: "Master 1",
    date: "05/12/2026",
    statut: "Rejeté",
  },
  {
    id: "UG-2026-005",
    nom: "Mireille Nguemo",
    email: "mireille@exemple.cm",
    filiere: "Informatique",
    niveau: "Licence 1",
    date: "04/12/2026",
    statut: "En attente",
  },
];

/* =========================
   MENU ADMINISTRATEUR
========================= */

const adminMenu = [
  ["dashboard", "Tableau de bord", "dashboard"],
  ["dossiers", "Gestion des dossiers", "folder_open"],
  ["etudiants", "Étudiants", "school"],
  ["notifications", "Notifications", "notifications"],
  ["parametres", "Paramètres", "settings"],
];

/* =========================
   ICÔNES GOOGLE FONTS
========================= */

function GoogleIcon({ name }) {
  return (
    <span className="material-symbols-rounded admin-google-icon">
      {name}
    </span>
  );
}

/* =========================
   LOGO UNI GEST
========================= */

function AdminLogo() {
  return (
    <div className="admin-brand">
      <div className="admin-brand-symbol">
        <span>UG</span>
      </div>

      <div className="admin-brand-text">
        <strong>UNI GEST</strong>
        <small>GESTION DES INSCRIPTIONS</small>
      </div>
    </div>
  );
}

/* =========================
   STATUT DES DOSSIERS
========================= */

function AdminStatus({ statut }) {
  const classes = {
    "En attente": "pending",
    "Validé": "validated",
    "Rejeté": "rejected",
    "À compléter": "complement",
    "En examen": "review",
  };

  return (
    <span className={`admin-status ${classes[statut] || ""}`}>
      {statut}
    </span>
  );
}

/* =========================
   CARTE STATISTIQUE
========================= */

function AdminStat({ label, value, detail, icon }) {
  return (
    <article className="admin-stat-card">
      <div className="admin-stat-top">
        <span>{label}</span>

        <span className="admin-stat-icon">
          <GoogleIcon name={icon} />
        </span>
      </div>

      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

/* =========================
   ESPACE ADMINISTRATEUR
========================= */

export default function Admin({ onLogout }) {
  const [activePage, setActivePage] = useState("dashboard");
  const [dossiers, setDossiers] = useState(initialDossiers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tous");
  const [selectedDossier, setSelectedDossier] = useState(null);
  const [message, setMessage] = useState("");

  /* EFFACEMENT AUTOMATIQUE DU MESSAGE */

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  /* =========================
     STATISTIQUES
  ========================= */

  const total = dossiers.length;

  const attente = dossiers.filter(
    d => d.statut === "En attente"
  ).length;

  const valides = dossiers.filter(
    d => d.statut === "Validé"
  ).length;

  const rejetes = dossiers.filter(
    d => d.statut === "Rejeté"
  ).length;

  const recus = dossiers.filter(
    d => !["Brouillon", "Non soumis"].includes(d.statut)
  ).length;

  const complements = dossiers.filter(
    d => d.statut === "À compléter"
  ).length;

  /* =========================
     RECHERCHE ET FILTRAGE
  ========================= */

  const filteredDossiers = dossiers.filter(d => {
    const matchesSearch =
      `${d.nom} ${d.id} ${d.email} ${d.filiere}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "Tous" || d.statut === filter;

    return matchesSearch && matchesFilter;
  });

  /* =========================
     MODIFICATION DU STATUT
  ========================= */

  const updateStatus = (id, statut) => {
    setDossiers(previous =>
      previous.map(d =>
        d.id === id ? { ...d, statut } : d
      )
    );

    setSelectedDossier(null);
    setMessage(`Le dossier a été marqué : ${statut}.`);
  };

  /* =========================
     OUVERTURE D'UN DOSSIER
  ========================= */

  const openDossier = dossier => {
    setSelectedDossier(dossier);
    setActivePage("dossiers");
  };

  /* =========================
     TABLEAU DE BORD
  ========================= */

  const renderDashboard = () => {
    const statuts = [
      { label: "En attente", color: "#D6A15D" },
      { label: "Validé", color: "#64845C" },
      { label: "Rejeté", color: "#B96D61" },
      { label: "À compléter", color: "#8A7868" },
    ];

    const repartition = statuts.map(s => ({
      ...s,
      nombre: dossiers.filter(d => d.statut === s.label).length,
    }));

    const filieres = [
      ...new Set(dossiers.map(d => d.filiere)),
    ].map(filiere => ({
      nom: filiere,
      nombre: dossiers.filter(d => d.filiere === filiere).length,
    }));

    const totalStatuts = repartition.reduce(
      (sum, s) => sum + s.nombre,
      0
    );

    const trierParDate = (a, b) => {
      const dateA = a.date.split("/").reverse().join("");
      const dateB = b.date.split("/").reverse().join("");
      return dateB.localeCompare(dateA);
    };

    const dernieresAttentes = dossiers
      .filter(d => d.statut === "En attente")
      .sort(trierParDate)
      .slice(0, 5);

    const derniersRejets = dossiers
      .filter(d => d.statut === "Rejeté")
      .sort(trierParDate)
      .slice(0, 5);

    let angle = 0;

    const donutGradient = repartition.map(s => {
      const debut = angle;

      angle += totalStatuts
        ? (s.nombre / totalStatuts) * 360
        : 0;

      return `${s.color} ${debut}deg ${angle}deg`;
    }).join(", ");

    const maxFiliere = Math.max(
      1,
      ...filieres.map(f => f.nombre)
    );

    return (
      <>
        <div className="admin-page-heading">
          <div>
            <span className="admin-eyebrow">
              ESPACE ADMINISTRATEUR
            </span>

            <h1>Tableau de bord</h1>

            <p>
              Bienvenue dans votre espace de gestion des inscriptions.
            </p>
          </div>

          <span className="admin-date">
            {new Date().toLocaleDateString("fr-FR", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        {/* STATISTIQUES */}

        <div className="admin-stats-grid">
          <AdminStat
            label="Total des inscriptions"
            value={total}
            detail="Tous les dossiers enregistrés"
            icon="folder"
          />

          <AdminStat
            label="Inscriptions reçues"
            value={recus}
            detail="Demandes soumises"
            icon="inbox"
          />

          <AdminStat
            label="En attente"
            value={attente}
            detail="À examiner"
            icon="hourglass_top"
          />

          <AdminStat
            label="Inscriptions validées"
            value={valides}
            detail="Demandes acceptées"
            icon="check_circle"
          />
        </div>

        {/* GRAPHIQUES */}

        <div className="admin-charts-grid">

          <section className="admin-panel admin-chart-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Répartition des inscriptions</h2>
                <p>État actuel des dossiers par statut.</p>
              </div>
            </div>

            <div className="admin-donut-content">
              <div
                className="admin-donut"
                style={{
                  background: totalStatuts
                    ? `conic-gradient(${donutGradient})`
                    : "#E8DED0",
                }}
              >
                <div className="admin-donut-center">
                  <strong>{totalStatuts}</strong>
                  <span>Dossiers</span>
                </div>
              </div>

              <div className="admin-chart-legend">
                {repartition.map(s => (
                  <div
                    className="admin-legend-item"
                    key={s.label}
                  >
                    <span
                      className="admin-legend-dot"
                      style={{ background: s.color }}
                    />

                    <span>{s.label}</span>
                    <strong>{s.nombre}</strong>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="admin-panel admin-chart-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Inscriptions par filière</h2>
                <p>Nombre de dossiers enregistrés.</p>
              </div>
            </div>

            <div className="admin-bar-chart">
              {filieres.map(f => (
                <div
                  className="admin-bar-item"
                  key={f.nom}
                >
                  <div className="admin-bar-label">
                    <span>{f.nom}</span>
                    <strong>{f.nombre}</strong>
                  </div>

                  <div className="admin-bar-track">
                    <div
                      className="admin-bar-fill"
                      style={{
                        width: `${(f.nombre / maxFiliere) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}

              {filieres.length === 0 && (
                <p className="admin-empty">
                  Aucune donnée disponible.
                </p>
              )}
            </div>
          </section>
        </div>

        {/* DERNIERS DOSSIERS EN ATTENTE */}

        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Derniers dossiers en attente</h2>
              <p>
                Les demandes qui nécessitent votre examen.
              </p>
            </div>

            <button
              className="admin-text-button"
              onClick={() => {
                setFilter("En attente");
                setSearch("");
                setActivePage("dossiers");
              }}
            >
              Voir tous les dossiers →
            </button>
          </div>

          {dernieresAttentes.length > 0 ? (
            <DossierTable
              dossiers={dernieresAttentes}
              onOpen={openDossier}
            />
          ) : (
            <p className="admin-empty">
              Aucun dossier en attente pour le moment.
            </p>
          )}
        </section>

        {/* DERNIERS DOSSIERS REJETÉS */}

        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Derniers dossiers rejetés</h2>
              <p>
                Consultez les demandes qui ont été refusées.
              </p>
            </div>

            <button
              className="admin-text-button"
              onClick={() => {
                setFilter("Rejeté");
                setSearch("");
                setActivePage("dossiers");
              }}
            >
              Voir tous les dossiers →
            </button>
          </div>

          {derniersRejets.length > 0 ? (
            <DossierTable
              dossiers={derniersRejets}
              onOpen={openDossier}
            />
          ) : (
            <p className="admin-empty">
              Aucun dossier rejeté pour le moment.
            </p>
          )}
        </section>

        {/* ACTIONS RAPIDES */}

        <section className="admin-panel admin-quick-panel">
          <h2>Actions rapides</h2>

          <div className="admin-quick-actions">
            <button onClick={() => setActivePage("dossiers")}>
              <GoogleIcon name="fact_check" />
              Examiner les dossiers
            </button>

            <button onClick={() => setActivePage("etudiants")}>
              <GoogleIcon name="groups" />
              Consulter les étudiants
            </button>
          </div>
        </section>
      </>
    );
  };

  /* =========================
     GESTION DES DOSSIERS
  ========================= */

  const renderDossiers = () => (
    <>
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">INSCRIPTIONS</span>
          <h1>Gestion des dossiers</h1>
          <p>
            Recherchez, consultez et traitez les dossiers d'inscription.
          </p>
        </div>
      </div>

      <section className="admin-panel">
        <div className="admin-filters">
          <div className="admin-search-box">
            <GoogleIcon name="search" />

            <input
              type="search"
              placeholder="Rechercher un étudiant, un matricule..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="Tous">Tous les statuts</option>
            <option value="En attente">En attente</option>
            <option value="Validé">Validé</option>
            <option value="Rejeté">Rejeté</option>
            <option value="À compléter">À compléter</option>
          </select>
        </div>

        <DossierTable
          dossiers={filteredDossiers}
          onOpen={openDossier}
        />

        {filteredDossiers.length === 0 && (
          <p className="admin-empty">
            Aucun dossier ne correspond à votre recherche.
          </p>
        )}
      </section>

      {/* DÉTAIL DU DOSSIER */}

      {selectedDossier && (
        <section className="admin-panel admin-detail-panel">
          <div className="admin-panel-heading">
            <div>
              <span className="admin-eyebrow">
                DOSSIER SÉLECTIONNÉ
              </span>

              <h2>{selectedDossier.nom}</h2>
              <p>{selectedDossier.id}</p>
            </div>

            <button
              className="admin-close-button"
              onClick={() => setSelectedDossier(null)}
              aria-label="Fermer le détail"
            >
              <GoogleIcon name="close" />
            </button>
          </div>

          <div className="admin-detail-grid">
            <div>
              <span>Adresse e-mail</span>
              <strong>{selectedDossier.email}</strong>
            </div>

            <div>
              <span>Filière</span>
              <strong>{selectedDossier.filiere}</strong>
            </div>

            <div>
              <span>Niveau</span>
              <strong>{selectedDossier.niveau}</strong>
            </div>

            <div>
              <span>Date de soumission</span>
              <strong>{selectedDossier.date}</strong>
            </div>

            <div>
              <span>Statut actuel</span>
              <AdminStatus statut={selectedDossier.statut} />
            </div>
          </div>

          <div className="admin-documents-preview">
            <h3>Pièces justificatives</h3>

            <p>
              Les fichiers réels seront affichés ici après connexion au backend.
            </p>

            {[
              "Acte de naissance",
              "Relevé de notes",
              "Diplôme ou attestation",
              "Photo d'identité",
            ].map(doc => (
              <div key={doc}>
                <span>
                  <GoogleIcon name="description" />
                  {doc}
                </span>

                <span className="admin-document-pending">
                  En attente de connexion
                </span>
              </div>
            ))}
          </div>

          <div className="admin-review-actions">
            <button
              onClick={() => updateStatus(selectedDossier.id, "Validé")}
              className="admin-approve"
            >
              <GoogleIcon name="check_circle" />
              Valider le dossier
            </button>

            <button
              onClick={() => updateStatus(selectedDossier.id, "À compléter")}
              className="admin-complete"
            >
              <GoogleIcon name="edit_document" />
              Demander un complément
            </button>

            <button
              onClick={() => updateStatus(selectedDossier.id, "Rejeté")}
              className="admin-reject"
            >
              <GoogleIcon name="cancel" />
              Rejeter le dossier
            </button>
          </div>
        </section>
      )}
    </>
  );

  /* =========================
     GESTION DES ÉTUDIANTS
  ========================= */

  const renderStudents = () => (
    <>
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">ÉTUDIANTS</span>
          <h1>Gestion des étudiants</h1>
          <p>
            Consultez les étudiants ayant effectué une demande d'inscription.
          </p>
        </div>
      </div>

      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Liste des étudiants</h2>
            <p>
              {dossiers.length} étudiant(s) enregistré(s) dans cette démonstration.
            </p>
          </div>
        </div>

        <DossierTable
          dossiers={dossiers}
          onOpen={openDossier}
        />
      </section>
    </>
  );

  /* =========================
     NOTIFICATIONS
  ========================= */

  const renderNotifications = () => (
    <>
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">ACTUALITÉS</span>
          <h1>Notifications</h1>
          <p>
            Retrouvez les événements liés aux inscriptions.
          </p>
        </div>
      </div>

      <section className="admin-panel admin-notifications">
        <div>
          <span className="admin-notification-icon">
            <GoogleIcon name="inbox" />
          </span>

          <div>
            <strong>Nouveaux dossiers reçus</strong>
            <p>
              {attente} dossier(s) sont actuellement en attente d'examen.
            </p>
          </div>
        </div>

        <div>
          <span className="admin-notification-icon">
            <GoogleIcon name="check_circle" />
          </span>

          <div>
            <strong>Suivi des validations</strong>
            <p>
              {valides} dossier(s) ont été validés.
            </p>
          </div>
        </div>

        <div>
          <span className="admin-notification-icon">
            <GoogleIcon name="edit_document" />
          </span>

          <div>
            <strong>Dossiers nécessitant un complément</strong>
            <p>
              {complements} dossier(s) nécessitent une action de l'étudiant.
            </p>
          </div>
        </div>

        <div>
          <span className="admin-notification-icon">
            <GoogleIcon name="cancel" />
          </span>

          <div>
            <strong>Dossiers rejetés</strong>
            <p>
              {rejetes} dossier(s) ont été rejetés.
            </p>
          </div>
        </div>
      </section>
    </>
  );

  /* =========================
     PARAMÈTRES
  ========================= */

  const renderSettings = () => (
    <>
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">CONFIGURATION</span>
          <h1>Paramètres</h1>
          <p>
            Informations de votre compte administrateur.
          </p>
        </div>
      </div>

      <section className="admin-panel admin-settings">
        <div className="admin-panel-heading">
          <div>
            <h2>Profil administrateur</h2>
            <p>Informations de démonstration du compte.</p>
          </div>
        </div>

        <label>
          Nom complet
          <input
            value="Administrateur UNI GEST"
            readOnly
          />
        </label>

        <label>
          Adresse e-mail
          <input
            value="admin@unigest.cm"
            readOnly
          />
        </label>

        <label>
          Établissement géré
          <input
            value="ENSPD"
            readOnly
          />
        </label>

        <p className="admin-settings-note">
          Ces informations seront personnalisables lorsque
          l'authentification sera connectée au backend.
        </p>
      </section>
    </>
  );

  /* =========================
     NAVIGATION
  ========================= */

  const pages = {
    dashboard: renderDashboard,
    dossiers: renderDossiers,
    etudiants: renderStudents,
    notifications: renderNotifications,
    parametres: renderSettings,
  };

  /* =========================
     AFFICHAGE PRINCIPAL
  ========================= */

  return (
    <div className="admin-layout">

      {/* MENU LATÉRAL */}

      <aside className="admin-sidebar">
        <AdminLogo />

        <div className="admin-user">
          <div className="admin-avatar">AD</div>

          <div>
            <strong>Administrateur</strong>
            <small>Gestionnaire</small>
          </div>
        </div>

        <span className="admin-menu-label">
          MENU PRINCIPAL
        </span>

        <nav>
          {adminMenu.map(([key, label, icon]) => (
            <button
              key={key}
              className={activePage === key ? "active" : ""}
              onClick={() => {
                setActivePage(key);
                setSelectedDossier(null);
              }}
            >
              <span className="admin-menu-icon">
                <GoogleIcon name={icon} />
              </span>

              <span className="admin-menu-text">{label}</span>

              {key === "dossiers" && attente > 0 && (
                <small>{attente}</small>
              )}
            </button>
          ))}
        </nav>

        <button
          className="admin-logout"
          onClick={onLogout}
        >
          <GoogleIcon name="logout" />
          Se déconnecter
        </button>
      </aside>

      {/* CONTENU PRINCIPAL */}

      <main className="admin-main">
        <header className="admin-topbar">
          <span>
            Administration /{" "}
            {adminMenu.find(item => item[0] === activePage)?.[1]}
          </span>

          <div className="admin-top-user">
            <span className="admin-top-avatar">AD</span>
            <strong>Administrateur</strong>
          </div>
        </header>

        {message && (
          <div className="admin-feedback">
            <GoogleIcon name="check_circle" />
            {message}
          </div>
        )}

        <div className="admin-content">
          {pages[activePage]()}
        </div>
      </main>
    </div>
  );
}

/* =========================
   TABLEAU DES DOSSIERS
========================= */

function DossierTable({ dossiers, onOpen }) {
  return (
    <div className="admin-table-wrapper">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Étudiant</th>
            <th>Filière</th>
            <th>Niveau</th>
            <th>Date de dépôt</th>
            <th>Statut</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {dossiers.map(d => (
            <tr key={d.id}>
              <td>
                <strong>{d.nom}</strong>
                <small>{d.id}</small>
              </td>

              <td>{d.filiere}</td>
              <td>{d.niveau}</td>
              <td>{d.date}</td>

              <td>
                <AdminStatus statut={d.statut} />
              </td>

              <td>
                <button
                  className="admin-view-button"
                  onClick={() => onOpen(d)}
                >
                  <GoogleIcon name="visibility" />
                  Consulter
                </button>
              </td>
            </tr>
          ))}

          {dossiers.length === 0 && (
            <tr>
              <td colSpan="6" className="admin-table-empty">
                Aucun dossier à afficher.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
