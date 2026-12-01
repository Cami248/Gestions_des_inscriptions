
import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("Accueil");
  const [connecte, setConnecte] = useState(false);
  const [mode, setMode] = useState("connexion");

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [telephone, setTelephone] = useState("");
  const [filiere, setFiliere] = useState("");
  const [dateNaissance, setDateNaissance] = useState("");
  const [lieuNaissance, setLieuNaissance] = useState("");
  const [sexe, setSexe] = useState("");
  const [nationalite, setNationalite] = useState("Camerounaise");
  const [adresse, setAdresse] = useState(""); 
  const [niveau, setNiveau] = useState("");
  const [documents, setDocuments] = useState([]);

  const menu = [
    "Accueil",
    "Nouvelle inscription",
    "Mes documents",
    "Suivi de mon dossier",
    "Mon profil",
  ];

  function connexion(e) {
    e.preventDefault();

    if (!email || !motDePasse) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    if (mode === "inscription") {
      if (motDePasse !== confirmation) {
        alert("Les mots de passe ne correspondent pas.");
        return;
      }

      if (!nom.trim()) {
        alert("Veuillez saisir votre nom.");
        return;
      }

      alert("Compte créé en démonstration !");
    }

    setConnecte(true);
    setPage("Accueil");
  }

  function ajouterDocument(e) {
    const fichiers = Array.from(e.target.files);
    setDocuments((anciens) => [...anciens, ...fichiers]);
  }

  function contenu() {

if (page === "Nouvelle inscription") {
  return (
    <section className="panel">
      <h2>Formulaire d'inscription administrative</h2>
      <p>Année académique 2026 - 2027. Veuillez renseigner vos informations.</p>

      <form onSubmit={(e) => {
        e.preventDefault();
        alert("Votre demande d'inscription a été enregistrée en démonstration.");
      }}>

        <h3 className="form-section-title">1. Informations personnelles</h3>

        <div className="form-grid">
          <label>Nom et prénom
            <input required value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Nom complet" />
          </label>

          <label>Adresse e-mail
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="exemple@email.com" />
          </label>

          <label>Date de naissance
            <input required type="date" value={dateNaissance} onChange={(e) => setDateNaissance(e.target.value)} />
          </label>

          <label>Lieu de naissance
            <input required value={lieuNaissance} onChange={(e) => setLieuNaissance(e.target.value)} placeholder="Ville de naissance" />
          </label>

          <label>Sexe
            <select required value={sexe} onChange={(e) => setSexe(e.target.value)}>
              <option value="">Sélectionner</option>
              <option value="Masculin">Masculin</option>
              <option value="Féminin">Féminin</option>
            </select>
          </label>

          <label>Nationalité
            <input required value={nationalite} onChange={(e) => setNationalite(e.target.value)} />
          </label>

          <label>Téléphone
            <input required value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="Votre numéro" />
          </label>

          <label>Adresse de résidence
            <input required value={adresse} onChange={(e) => setAdresse(e.target.value)} placeholder="Votre adresse" />
          </label>
        </div>

        <h3 className="form-section-title">2. Informations académiques</h3>

        <div className="form-grid">
          <label>Filière
            <select required value={filiere} onChange={(e) => setFiliere(e.target.value)}>
              <option value="">Choisir une filière</option>
              <option>Génie Informatique</option>
              <option>Génie Télécommunications</option>
              <option>Génie Civil</option>
              <option>Génie Électrique</option>
              <option>Génie Mécanique</option>
            </select>
          </label>

          <label>Niveau
            <select required value={niveau} onChange={(e) => setNiveau(e.target.value)}>
              <option value="">Choisir un niveau</option>
              <option>Niveau I</option>
              <option>Niveau II</option>
              <option>Niveau III</option>
              <option>Niveau IV</option>
              <option>Niveau V</option>
            </select>
          </label>

          <label>Année académique
            <input value="2026 - 2027" readOnly />
          </label>
        </div>

        <button className="primary-btn" type="submit">
          Soumettre mon inscription
        </button>
      </form>
    </section>
  );
}

if (page === "Mes documents") {
  const documentsObligatoires = [
    "Acte de naissance",
    "Relevé de notes",
    "Diplôme ou attestation de réussite",
    "Photo d'identité"
  ];

  return (
    <section className="panel">
      <h2>Pièces justificatives</h2>
      <p>Ajoutez les documents nécessaires à votre inscription administrative.</p>

      <div className="required-documents">
        {documentsObligatoires.map((document) => {
          const ajoute = documents.some((fichier) =>
            fichier.name.toLowerCase().includes(
              document === "Acte de naissance" ? "naissance" :
              document === "Relevé de notes" ? "releve" :
              document === "Diplôme ou attestation de réussite" ? "diplome" :
              "photo"
            )
          );

          return (
            <div className="required-document" key={document}>
              <div>
                <strong>{document}</strong>
                <small>{ajoute ? "Document sélectionné" : "Document non ajouté"}</small>
              </div>
              <span className={ajoute ? "doc-status uploaded" : "doc-status"}>
                {ajoute ? "Ajouté ✓" : "En attente"}
              </span>
            </div>
          );
        })}
      </div>

      <div className="upload-box">
        <span className="upload-icon">↑</span>
        <h3>Importer vos documents</h3>
        <p>Formats acceptés : PDF, JPG et PNG.</p>
        <input
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={ajouterDocument}
        />
      </div>

      <h3>Fichiers sélectionnés ({documents.length})</h3>

      {documents.length === 0 ? (
        <p className="muted">Aucun document ajouté.</p>
      ) : (
        documents.map((doc, index) => (
          <div className="document-item" key={index}>
            <span>📄 {doc.name}</span>
            <button
              className="delete-btn"
              onClick={() => setDocuments(documents.filter((_, i) => i !== index))}
            >
              Supprimer
            </button>
          </div>
        ))
      )}
    </section>
  );
}


    if (page === "Suivi de mon dossier") {
      return (
        <section className="panel">
          <h2>Suivi de mon dossier</h2>
          <p>Consultez l'évolution de votre demande d'inscription.</p>

          <div className="status-card">
            <span>Statut actuel</span>
            <strong>En attente</strong>
            <p>Votre dossier est en attente de vérification par l'administration.</p>
          </div>

          <div className="timeline">
            <div className="timeline-item done">
              <strong>Création du compte</strong>
              <p>Compte étudiant créé</p>
            </div>
            <div className="timeline-item done">
              <strong>Préparation du dossier</strong>
              <p>Informations à compléter</p>
            </div>
            <div className="timeline-item">
              <strong>Examen administratif</strong>
              <p>En attente de traitement</p>
            </div>
            <div className="timeline-item">
              <strong>Validation</strong>
              <p>Décision de l'administration</p>
            </div>
          </div>
        </section>
      );
    }

    if (page === "Mon profil") {
      return (
        <section className="panel">
          <h2>Mon profil étudiant</h2>
          <p>Consultez et complétez vos informations personnelles.</p>

          <form onSubmit={(e) => {
            e.preventDefault();
            alert("Profil enregistré en démonstration.");
          }}>
            <div className="form-grid">
              <label>Nom complet
                <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Nom et prénom" />
              </label>
              <label>Adresse e-mail
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Votre e-mail" />
              </label>
              <label>Téléphone
                <input value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="Votre numéro" />
              </label>
              <label>Filière
                <input value={filiere} onChange={(e) => setFiliere(e.target.value)} placeholder="Votre filière" />
              </label>
            </div>
            <button className="primary-btn">Enregistrer les modifications</button>
          </form>
        </section>
      );
    }

    return (
      <>
        <section className="welcome">
          <div>
            <span className="eyebrow">ESPACE ÉTUDIANT</span>
            <h2>Bienvenue sur UNI GEST 👋</h2>
            <p>Gérez facilement votre inscription administrative annuelle.</p>
            <button className="light-btn" onClick={() => setPage("Nouvelle inscription")}>Commencer mon inscription →</button>
          </div>
          <div className="welcome-icon">🎓</div>
        </section>

        <div className="stats-grid">
          <div className="stat-card">
            <span>Année académique</span>
            <strong>2026 - 2027</strong>
            <small>Année en cours</small>
          </div>
          <div className="stat-card">
            <span>État du dossier</span>
            <strong className="orange">En attente</strong>
            <small>Suivi administratif</small>
          </div>
          <div className="stat-card">
            <span>Documents ajoutés</span>
            <strong>{documents.length}</strong>
            <small>Pièces sélectionnées</small>
          </div>
        </div>

        <section className="panel">
          <h2>Accès rapide</h2>
          <div className="quick-grid">
            <button onClick={() => setPage("Nouvelle inscription")}>＋<span>Nouvelle inscription</span></button>
            <button onClick={() => setPage("Mes documents")}>▤<span>Mes documents</span></button>
            <button onClick={() => setPage("Suivi de mon dossier")}>◷<span>Suivre mon dossier</span></button>
            <button onClick={() => setPage("Mon profil")}>♙<span>Mon profil</span></button>
          </div>
        </section>
      </>
    );
  }

  if (!connecte) {
    return (
      <main className="auth-container">
        <div className="auth-card">
          <div className="auth-logo">UG</div>
          <h1>UNI GEST</h1>
          <p className="auth-description">Plateforme de gestion des inscriptions étudiantes</p>

          <div className="auth-tabs">
            <button className={mode === "connexion" ? "active-tab" : ""} onClick={() => setMode("connexion")}>Connexion</button>
            <button className={mode === "inscription" ? "active-tab" : ""} onClick={() => setMode("inscription")}>Inscription</button>
          </div>

          <form onSubmit={connexion}>
            {mode === "inscription" && (
              <label>Nom complet
                <input required value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Votre nom complet" />
              </label>
            )}

            <label>Adresse e-mail
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="exemple@email.com" />
            </label>

            <label>Mot de passe
              <input required type="password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} placeholder="Votre mot de passe" />
            </label>

            {mode === "inscription" && (
              <label>Confirmer le mot de passe
                <input required type="password" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} placeholder="Confirmez le mot de passe" />
              </label>
            )}

            <button className="primary-btn auth-submit" type="submit">
              {mode === "connexion" ? "Se connecter" : "Créer mon compte"}
            </button>
          </form>

          <p className="auth-footer">© 2026 UNI GEST - Tous droits réservés</p>
        </div>
      </main>
    );
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand"><span>UG</span> UNI GEST</div>
        <p className="menu-label">MENU PRINCIPAL</p>
        <nav>
          {menu.map((item) => (
            <button key={item} className={page === item ? "menu-item selected" : "menu-item"} onClick={() => setPage(item)}>
              <span>{item === "Accueil" ? "⌂" : item === "Nouvelle inscription" ? "＋" : item === "Mes documents" ? "▤" : item === "Suivi de mon dossier" ? "◷" : "♙"}</span>
              {item}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span>Année académique</span>
          <strong>2026 - 2027</strong>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="top-label">ESPACE ÉTUDIANT</span>
            <h3>{page}</h3>
          </div>
          <div className="user-info">
            <div className="avatar">É</div>
            <div><strong>{nom || "Étudiant"}</strong><small>Compte étudiant</small></div>
          </div>
          <button className="logout-btn" onClick={() => { setConnecte(false); setMode("connexion"); }}>Déconnexion</button>
        </header>

        <div className="content">{contenu()}</div>
        <footer>© 2026 UNI GEST - Plateforme de gestion des inscriptions</footer>
      </main>
    </div>
  );
}

export default App;
