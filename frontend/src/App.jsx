
import { useState } from "react";
import "./App.css";
import Admin from "./Admin";

/* ---------- Icônes ---------- */
const PATHS = {
  home: "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 9a8 8 0 0 1 16 0",
  edit: "M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  file: "M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6",
  track: "M4 12h4l3-7 3 14 3-7h3",
  bell: "M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4",
  help: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.5",
  out: "M9 4H5v16h4M16 8l4 4-4 4M20 12H9",
};

const Icon = ({ name }) => (
  <svg
    className="icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={PATHS[name]} />
  </svg>
);

/* ---------- Nouveau logo UNI GEST ---------- */
function Logo({ light = false, onClick }) {
  return (
    <button
      type="button"
      className={`unigest-logo ${light ? "unigest-logo-light" : ""}`}
      onClick={onClick}
      aria-label="UNI GEST - Accueil"
    >
      <span className="unigest-logo-symbol">
        <span>UG</span>
      </span>

      <span className="unigest-logo-text">
        <strong>UNI GEST</strong>
        <small>GESTION DES INSCRIPTIONS</small>
      </span>
    </button>
  );
}

/* ---------- Pages publiques ---------- */
function PublicHeader({ go }) {
  return (
    <header className="public-header">
      <Logo onClick={() => go("home")} />

      <nav>
        <a href="#home" className="active">Accueil</a>
        <a href="#how">Comment ça marche</a>
        <a href="#help">Assistance</a>
      </nav>

      <div className="header-actions">
        <button className="btn btn-light" onClick={() => go("login")}>
          Se connecter
        </button>
        <button className="btn btn-dark" onClick={() => go("register")}>
          Créer un compte
        </button>
      </div>
    </header>
  );
}

function Home({ go }) {
  const features = [
    ["Déposez sans vous déplacer", "Un formulaire guidé et vos pièces jointes réunies dans un dossier complet."],
    ["Suivez vos demandes", "Consultez vos inscriptions et leur statut en temps réel depuis votre espace."],
    ["Gardez le contrôle", "Retrouvez vos informations personnelles et vos documents au même endroit."],
  ];

  const steps = [
    ["Créez votre compte", "Quelques minutes suffisent."],
    ["Remplissez votre dossier", "Formulaire guidé et pièces jointes."],
    ["Suivez la validation", "Chaque étape est visible dans votre espace."],
  ];

  return (
    <div className="page public">
      <PublicHeader go={go} />

      <main id="home">
        <section className="hero">
          <h1>Vos inscriptions, simplement.</h1>
          <p>
            Déposez vos dossiers, joignez vos documents et suivez chaque étape.
            Tout est réuni dans un seul espace.
          </p>

          <div className="hero-actions">
            <button className="btn btn-dark btn-lg" onClick={() => go("register")}>
              Commencer mon inscription
            </button>
            <a className="btn btn-light btn-lg" href="#how">
              Découvrir Unigest
            </a>
          </div>
        </section>

        <section className="cards-3">
          {features.map(([t, d]) => (
            <article className="card" key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </section>

        <section id="how" className="steps">
          <h2>De l’idée au dossier validé.</h2>
          <p className="muted">Trois étapes pour avancer sereinement.</p>

          <ol>
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="step-num">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="help" className="banner">
          <strong>Une question avant de vous lancer ?</strong>
          <span>Consultez l’aide ou échangez avec notre équipe.</span>
          <a href="mailto:assistance@unigest.cm">Contacter l’assistance</a>
        </section>
      </main>

      <footer className="public-footer">
        <span>© 2026 Unigest. Tous droits réservés.</span>
        <span>Confidentialité · Conditions d’utilisation · Aide</span>
      </footer>
    </div>
  );
}

/* ---------- Pages de formulaire ---------- */
function FormPage({ title, subtitle, onBack, backLabel, children }) {
  return (
    <div className="page form-page">
      <span className="bubble b1" />
      <span className="bubble b2" />
      <span className="bubble b3" />

      <div className="form-logo">
        <Logo light onClick={onBack} />
      </div>

      <section className="form-card">
        <button className="close" onClick={onBack} aria-label={backLabel} title={backLabel}>
          ×
        </button>

        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>

        {children}
      </section>
    </div>
  );
}

function Field({ label, type = "text", ...p }) {
  const [show, setShow] = useState(false);
  const isPwd = type === "password";

  return (
    <label className="field">
      <span>{label}</span>

      <div className="input-wrap">
        <input type={isPwd && show ? "text" : type} {...p} />

        {isPwd && (
          <button
            type="button"
            className="eye"
            onClick={() => setShow(!show)}
            aria-label={show ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          >
            {show ? "Masquer" : "Voir"}
          </button>
        )}
      </div>
    </label>
  );
}

/* ---------- Connexion ---------- */
function Login({ go, onLogin }) {
  const [role, setRole] = useState("student");

  return (
    <FormPage
      title="Se connecter"
      subtitle="Accédez à votre espace UNI GEST."
      onBack={() => go("home")}
      backLabel="Retour à l’accueil"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onLogin(role);
        }}
      >
        <label className="field">
          <span>Type de compte</span>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Étudiant</option>
            <option value="admin">Administrateur</option>
          </select>
        </label>

        <Field label="Adresse e-mail" type="email" required />
        <Field label="Mot de passe" type="password" required />

        <button className="btn btn-dark btn-block">
          Se connecter
        </button>
      </form>

      <p className="alt">
        Pas encore de compte ?
        <button type="button" className="link" onClick={() => go("register")}>
          Créer un compte
        </button>
      </p>
    </FormPage>
  );
}

/* ---------- Inscription au compte ---------- */
function Register({ go, onLogin }) {
  return (
    <FormPage
      title="Créer un compte"
      subtitle="Quelques informations suffisent pour commencer."
      onBack={() => go("home")}
      backLabel="Retour à l’accueil"
    >
      <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
        <div className="row">
          <Field label="Nom" required />
          <Field label="Prénom" required />
        </div>

        <Field label="Adresse e-mail" type="email" required />
        <Field label="Téléphone" type="tel" />
        <Field label="Mot de passe" type="password" required minLength={8} />

        <label className="check">
          <input type="checkbox" required />
          <span>
            J’accepte les conditions d’utilisation et la politique de confidentialité.
          </span>
        </label>

        <button className="btn btn-dark btn-block">Créer mon compte</button>
      </form>

      <p className="alt">
        Déjà inscrit ?
        <button type="button" className="link" onClick={() => go("login")}>
          Se connecter
        </button>
      </p>
    </FormPage>
  );
}

/* ---------- Inscription étudiant ---------- */
function Enrollment({ go }) {
  const [started, setStarted] = useState(false);

  const etapes = [
    "Informations personnelles",
    "Établissement et formation",
    "Documents à fournir",
    "Récapitulatif",
    "Confirmation",
  ];

  const initialData = {
    nom: "",
    prenom: "",
    dateNaissance: "",
    lieuNaissance: "",
    telephone: "",
    email: "",
    etablissement: "",
    filiere: "",
    niveau: "",
    acteNaissance: "",
    releveNotes: "",
    diplome: "",
    photo: "",
  };

  const [step, setStep] = useState(() => {
    try {
      const draft = JSON.parse(localStorage.getItem("unigest-draft"));
      return draft?.step || 1;
    } catch {
      return 1;
    }
  });

  const [formData, setFormData] = useState(() => {
    try {
      const draft = JSON.parse(localStorage.getItem("unigest-draft"));
      return draft?.formData || initialData;
    } catch {
      return initialData;
    }
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setFormData({
        ...formData,
        [e.target.name]: file.name,
      });
    }
  };

  const saveDraft = () => {
    localStorage.setItem("unigest-draft", JSON.stringify({ formData, step }));
    alert("Votre inscription a été enregistrée comme brouillon.");
  };

  const nextStep = () => {
    if (step === 1) {
      const required = [
        "nom", "prenom", "dateNaissance",
        "lieuNaissance", "telephone", "email"
      ];

      if (required.some((key) => !formData[key].trim())) {
        alert("Veuillez remplir toutes les informations personnelles.");
        return;
      }
    }

    if (step === 2) {
      if (!formData.etablissement || !formData.filiere || !formData.niveau) {
        alert("Veuillez choisir votre établissement, votre filière et votre niveau.");
        return;
      }
    }

    if (step < 5) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.removeItem("unigest-draft");
    alert("Votre dossier a été envoyé avec succès !");
    go("tracking");
  };

  const recap = [
    ["Nom", formData.nom],
    ["Prénom", formData.prenom],
    ["Date de naissance", formData.dateNaissance],
    ["Lieu de naissance", formData.lieuNaissance],
    ["Téléphone", formData.telephone],
    ["Adresse e-mail", formData.email],
    ["Établissement", formData.etablissement],
    ["Filière", formData.filiere],
    ["Niveau", formData.niveau],
    ["Acte de naissance", formData.acteNaissance],
    ["Relevé de notes", formData.releveNotes],
    ["Diplôme", formData.diplome],
    ["Photo d'identité", formData.photo],
  ];

  if (!started) {
    return (
      <div className="page form-page preparation-wrapper">
        <span className="bubble b1" />
        <span className="bubble b2" />
        <span className="bubble b3" />

        <div className="form-logo">
          <Logo light onClick={() => go("dashboard")} />
        </div>

        <section className="preparation-container">
          <button
            className="close"
            onClick={() => go("dashboard")}
            aria-label="Retour à mon espace"
          >
            ×
          </button>

          <p className="eyebrow">UNI GEST · ESPACE ÉTUDIANT</p>
          <h1>Préparez votre inscription</h1>

          <p className="preparation-description">
            Bienvenue dans votre espace d'inscription. Avant de commencer,
            prenez connaissance des informations et des documents nécessaires
            pour constituer votre dossier.
          </p>

          <div className="preparation-card">
            <h2>Informations à préparer</h2>
            <ul>
              <li>Votre nom et votre prénom.</li>
              <li>Votre date et votre lieu de naissance.</li>
              <li>Votre numéro de téléphone et votre adresse e-mail.</li>
              <li>Le choix de votre établissement, de votre filière et de votre niveau.</li>
            </ul>
          </div>

          <div className="preparation-card">
            <h2>Documents nécessaires</h2>
            <ul>
              <li>Acte de naissance.</li>
              <li>Relevé de notes.</li>
              <li>Diplôme ou attestation.</li>
              <li>Photo d'identité.</li>
            </ul>
          </div>

          <div className="preparation-note">
            <strong>Bon à savoir</strong>
            <p>
              Le formulaire comporte cinq étapes. Vous pourrez enregistrer
              votre progression comme brouillon et reprendre votre inscription
              ultérieurement.
            </p>
          </div>

          <button className="btn btn-dark btn-block" onClick={() => setStarted(true)}>
            Commencer mon inscription
          </button>

          <button
            className="link preparation-back"
            onClick={() => go("dashboard")}
          >
            Retour à mon espace étudiant
          </button>
        </section>
      </div>
    );
  }

  return (
    <FormPage
      title={`Étape ${step} : ${etapes[step - 1]}`}
      subtitle="Complétez les informations demandées pour constituer votre dossier."
      onBack={() => setStarted(false)}
      backLabel="Retour à la présentation"
    >
      <div className="enrollment-container">
        <div className="enrollment-progress">
          <div className="enrollment-progress-heading">
            <strong>Étape {step} sur 5</strong>
            <span>{Math.round((step / 5) * 100)} %</span>
          </div>

          <div className="progress-track">
            <span style={{ width: `${(step / 5) * 100}%` }} />
          </div>

          <div className="enrollment-step-labels">
            {etapes.map((etape, index) => (
              <div key={etape} className={step >= index + 1 ? "step-active" : ""}>
                <span>{index + 1}</span>
                <small>{etape}</small>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <section className="enrollment-section">
              <h2>1. Informations personnelles</h2>
              <p className="muted">Renseignez vos informations personnelles.</p>

              <div className="enrollment-fields">
                <Field label="Nom" name="nom" value={formData.nom} onChange={handleChange} required />
                <Field label="Prénom" name="prenom" value={formData.prenom} onChange={handleChange} required />
                <Field label="Date de naissance" type="date" name="dateNaissance" value={formData.dateNaissance} onChange={handleChange} required />
                <Field label="Lieu de naissance" name="lieuNaissance" value={formData.lieuNaissance} onChange={handleChange} required />
                <Field label="Téléphone" type="tel" name="telephone" value={formData.telephone} onChange={handleChange} required />
                <Field label="Adresse e-mail" type="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
            </section>
          )}

          {step === 2 && (
            <section className="enrollment-section">
              <h2>2. Établissement et formation</h2>
              <p className="muted">Choisissez l'établissement et la formation souhaités.</p>

              <div className="enrollment-fields">
                <label className="field">
                  <span>Établissement</span>
                  <select name="etablissement" value={formData.etablissement} onChange={handleChange} required>
                    <option value="">Choisir un établissement</option>
                    <option value="ENSPD">ENSPD</option>
                    <option value="Université de Douala">Université de Douala</option>
                    <option value="Université de Yaoundé I">Université de Yaoundé I</option>
                    <option value="Autre établissement">Autre établissement</option>
                  </select>
                </label>

                <label className="field">
                  <span>Filière souhaitée</span>
                  <select name="filiere" value={formData.filiere} onChange={handleChange} required>
                    <option value="">Choisir une filière</option>
                    <option value="Informatique">Informatique</option>
                    <option value="Génie logiciel">Génie logiciel</option>
                    <option value="Gestion">Gestion</option>
                    <option value="Droit">Droit</option>
                    <option value="Sciences">Sciences</option>
                  </select>
                </label>

                <label className="field">
                  <span>Niveau d'étude</span>
                  <select name="niveau" value={formData.niveau} onChange={handleChange} required>
                    <option value="">Choisir un niveau</option>
                    <option value="L1">Licence 1</option>
                    <option value="L2">Licence 2</option>
                    <option value="L3">Licence 3</option>
                    <option value="M1">Master 1</option>
                    <option value="M2">Master 2</option>
                  </select>
                </label>
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="enrollment-section">
              <h2>3. Documents à fournir</h2>
              <p className="muted">Ajoutez les pièces justificatives nécessaires à votre dossier.</p>

              <div className="enrollment-fields">
                {[
                  ["acteNaissance", "Acte de naissance"],
                  ["releveNotes", "Relevé de notes"],
                  ["diplome", "Diplôme ou attestation"],
                  ["photo", "Photo d'identité"],
                ].map(([name, label]) => (
                  <label className="field file-field" key={name}>
                    <span>{label}</span>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      name={name}
                    />
                    {formData[name] && <small>Fichier sélectionné : {formData[name]}</small>}
                  </label>
                ))}
              </div>
            </section>
          )}

          {step === 4 && (
            <section className="enrollment-section">
              <h2>4. Récapitulatif de votre inscription</h2>
              <p className="muted">Vérifiez les informations avant de poursuivre.</p>

              <div className="recap-table-wrapper">
                <table className="recap-table">
                  <tbody>
                    {recap.map(([label, value]) => (
                      <tr key={label}>
                        <th>{label}</th>
                        <td>{value || "Non renseigné"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {step === 5 && (
            <section className="enrollment-section confirmation-section">
              <h2>5. Confirmation de votre inscription</h2>

              <div className="confirmation-message">
                <h3>Votre dossier est presque prêt !</h3>
                <p>
                  Vérifiez une dernière fois vos informations avant de transmettre votre dossier.
                </p>
              </div>

              <label className="check">
                <input type="checkbox" required />
                <span>Je certifie que les informations fournies sont exactes.</span>
              </label>
            </section>
          )}

          <div className="enrollment-actions">
            <button type="button" className="btn btn-light" onClick={previousStep} disabled={step === 1}>
              Précédent
            </button>

            <button type="button" className="btn btn-outline" onClick={saveDraft}>
              Enregistrer comme brouillon
            </button>

            {step < 5 ? (
              <button type="button" className="btn btn-dark" onClick={nextStep}>
                Suivant
              </button>
            ) : (
              <button type="submit" className="btn btn-dark">
                Envoyer mon inscription
              </button>
            )}
          </div>
        </form>
      </div>
    </FormPage>
  );
}

/* ---------- Modification du profil ---------- */
function ProfileEdit({ go }) {
  return (
    <FormPage
      title="Modifier mon profil"
      subtitle="Vos informations restent privées."
      onBack={() => go("profile")}
      backLabel="Retour au profil"
    >
      <form onSubmit={(e) => { e.preventDefault(); go("profile"); }}>
        <div className="row">
          <Field label="Nom" defaultValue="Mbarga" />
          <Field label="Prénom" defaultValue="Aline" />
        </div>

        <Field label="Adresse e-mail" type="email" defaultValue="aline@exemple.cm" />
        <Field label="Téléphone" type="tel" defaultValue="+237 6 00 00 00 00" />

        <button className="btn btn-dark btn-block">
          Enregistrer les modifications
        </button>
      </form>
    </FormPage>
  );
}

/* ---------- Menu étudiant ---------- */
const MENU = [
  ["dashboard", "Tableau de bord", "home"],
  ["profile", "Mon profil", "user"],
  ["enroll", "Inscription", "edit"],
  ["documents", "Documents", "file"],
  ["tracking", "Suivi du dossier", "track"],
  ["notifications", "Notifications", "bell"],
  ["support", "Aide et assistance", "help"],
];

/* ---------- Tableau de bord étudiant ---------- */
function Dashboard({ go, profile, dossier }) {
  const documents = dossier
    ? [
        dossier.acteNaissance,
        dossier.releveNotes,
        dossier.diplome,
        dossier.photo,
      ]
    : [];

  const deposés = documents.filter(Boolean).length;
  const manquants = 4 - deposés;
  const statut = dossier ? "Envoyé" : "Brouillon";

  const etapes = [
    {
      titre: "Création du compte",
      description: "Votre compte étudiant est créé.",
      done: true,
    },
    {
      titre: "Informations personnelles",
      description: "Renseignez vos informations personnelles.",
      done: !!dossier?.nom,
    },
    {
      titre: "Choix de l'établissement",
      description: "Sélectionnez votre établissement, votre filière et votre niveau.",
      done: !!dossier?.etablissement,
    },
    {
      titre: "Dépôt des documents",
      description: `${deposés} document(s) déposé(s) sur 4.`,
      done: deposés === 4,
    },
    {
      titre: "Envoi du dossier",
      description: dossier
        ? "Votre dossier a été enregistré."
        : "Votre dossier n'a pas encore été envoyé.",
      done: !!dossier,
    },
    {
      titre: "Examen par l'administration",
      description: dossier
        ? "Votre dossier est en attente de traitement."
        : "Cette étape sera disponible après l'envoi.",
      done: ["Validé", "Rejeté", "À compléter"].includes(dossier?.statut),
    },
  ];

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">ESPACE ÉTUDIANT</p>
          <h1>Bonjour {profile.prenom || "Étudiant"} !</h1>
          <p className="muted">Bienvenue dans votre espace personnel UNI GEST.</p>
        </div>
      </div>

      <div className="dashboard-status card">
        <div>
          <p className="eyebrow">STATUT DE MON INSCRIPTION</p>
          <h2>{statut}</h2>
          <p className="muted">
            {dossier
              ? "Votre dossier a été envoyé et attend son traitement."
              : "Vous n'avez pas encore envoyé votre dossier d'inscription."}
          </p>
        </div>

        <span className={`status-pill ${dossier ? "status-valid" : "status-pending"}`}>
          {statut}
        </span>
      </div>

      <div className="stats">
        <div className="card dashboard-stat">
          <span className="stat">{deposés}</span>
          <p>Documents déposés</p>
          <small>Sur 4 documents demandés</small>
        </div>

        <div className="card dashboard-stat">
          <span className="stat">{manquants}</span>
          <p>Documents manquants</p>
          <small>Pièces justificatives restantes</small>
        </div>

        <div className="card dashboard-stat">
          <span className="stat">{dossier ? "1" : "0"}</span>
          <p>Dossier envoyé</p>
          <small>{dossier ? "Inscription enregistrée" : "Aucun envoi effectué"}</small>
        </div>
      </div>

      <div className="card cta dashboard-resume">
        <div>
          <h3>{dossier ? "Reprendre mon inscription" : "Commencer mon inscription"}</h3>
          <p>
            {dossier
              ? "Consultez et complétez les informations de votre dossier."
              : "Complétez votre formulaire et ajoutez vos pièces justificatives."}
          </p>
        </div>

        <button className="btn btn-dark" onClick={() => go("enroll")}>
          {dossier ? "Reprendre mon inscription" : "Commencer mon inscription"}
        </button>
      </div>

      {dossier && (
        <div className="card dossier-summary">
          <div>
            <h3>Mon inscription</h3>
            <p>{dossier.etablissement} · {dossier.filiere} · {dossier.niveau}</p>
          </div>
          <StatusPill status={dossier.statut} />
        </div>
      )}

      <section className="card dashboard-steps">
        <div className="dashboard-steps-heading">
          <div>
            <p className="eyebrow">PROGRESSION</p>
            <h2>Votre dossier étape par étape</h2>
            <p className="muted">Suivez les différentes étapes de votre inscription.</p>
          </div>

          <span className="steps-count">
            {etapes.filter(e => e.done).length}/{etapes.length}
          </span>
        </div>

        <div className="timeline dashboard-timeline">
          {etapes.map((etape, index) => (
            <div className={`timeline-item ${etape.done ? "done" : ""}`} key={etape.titre}>
              <span className="timeline-dot">
                {etape.done ? "✓" : index + 1}
              </span>

              <div>
                <strong>{etape.titre}</strong>
                <p>{etape.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ---------- Profil étudiant ---------- */
function Profile() {
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    matricule: "UG-2026-0142",
    nom: "Mbarga",
    prenom: "Aline",
    telephone: "+237 6 00 00 00 00",
    email: "aline@exemple.cm",
  });

  const [form, setForm] = useState(profile);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCancel = () => {
    setForm(profile);
    setEditing(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(form);
    setEditing(false);
  };

  return (
    <div className="profile-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ESPACE ÉTUDIANT</p>
          <h1>Mon profil</h1>
          <p className="muted">Consultez et gérez vos informations personnelles.</p>
        </div>

        {!editing && (
          <button className="btn btn-dark" onClick={() => {
            setForm(profile);
            setEditing(true);
          }}>
            Modifier mon profil
          </button>
        )}
      </div>

      <section className="card profile-information">
        <div className="profile-information-heading">
          <div>
            <h2>Informations personnelles</h2>
            <p className="muted">Vos informations d'identification et de contact.</p>
          </div>

          <span className="avatar xl">
            {profile.prenom.charAt(0)}{profile.nom.charAt(0)}
          </span>
        </div>

        {editing ? (
          <form onSubmit={handleSave}>
            <div className="profile-form-grid">
              <label className="field">
                <span>Matricule</span>
                <input type="text" value={form.matricule} readOnly />
              </label>

              <label className="field">
                <span>Nom</span>
                <input type="text" name="nom" value={form.nom} onChange={handleChange} required />
              </label>

              <label className="field">
                <span>Prénom</span>
                <input type="text" name="prenom" value={form.prenom} onChange={handleChange} required />
              </label>

              <label className="field">
                <span>Téléphone</span>
                <input type="tel" name="telephone" value={form.telephone} onChange={handleChange} required />
              </label>

              <label className="field profile-email">
                <span>Adresse e-mail</span>
                <input type="email" name="email" value={form.email} onChange={handleChange} required />
              </label>
            </div>

            <div className="profile-actions">
              <button type="button" className="btn btn-light" onClick={handleCancel}>
                Annuler
              </button>

              <button type="submit" className="btn btn-dark">
                Enregistrer les modifications
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="profile-details">
              {[
                ["Matricule", profile.matricule],
                ["Nom", profile.nom],
                ["Prénom", profile.prenom],
                ["Téléphone", profile.telephone],
                ["Adresse e-mail", profile.email],
              ].map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <div className="profile-actions">
              <button className="btn btn-dark" onClick={() => {
                setForm(profile);
                setEditing(true);
              }}>
                Modifier mon profil
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

/* ---------- Documents étudiant ---------- */
function Documents({ go }) {
  const typesDocuments = [
    "Acte de naissance",
    "Relevé de notes",
    "Diplôme ou attestation",
    "Photo d'identité",
  ];

  const [selectedType, setSelectedType] = useState(typesDocuments[0]);
  const [selectedFile, setSelectedFile] = useState(null);

  const [documents, setDocuments] = useState(
    typesDocuments.map((type, index) => ({
      id: index + 1,
      type,
      fichier: null,
      statut: "Non déposé",
      date: "—",
    }))
  );

  const handleAddDocument = (e) => {
    e.preventDefault();

    if (!selectedFile) {
      alert("Veuillez sélectionner un document.");
      return;
    }

    const date = new Date().toLocaleDateString("fr-FR");

    setDocuments((previous) =>
      previous.map((doc) =>
        doc.type === selectedType
          ? { ...doc, fichier: selectedFile, statut: "Déposé", date }
          : doc
      )
    );

    setSelectedFile(null);
    e.target.reset();
    alert("Votre document a été ajouté avec succès.");
  };

  const handleReplaceDocument = (e, docId) => {
    const file = e.target.files[0];
    if (!file) return;

    setDocuments((previous) =>
      previous.map((doc) =>
        doc.id === docId
          ? {
              ...doc,
              fichier: file,
              statut: "Déposé",
              date: new Date().toLocaleDateString("fr-FR"),
            }
          : doc
      )
    );

    e.target.value = "";
  };

  return (
    <div className="documents-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ESPACE ÉTUDIANT</p>
          <h1>Mes documents</h1>
          <p className="muted">
            Déposez et gérez les pièces justificatives de votre inscription.
          </p>
        </div>
      </div>

      <section className="card add-documents-section">
        <div className="documents-section-heading">
          <div>
            <h2>Ajouter des pièces justificatives</h2>
            <p className="muted">
              Importez les documents nécessaires à la constitution de votre dossier.
            </p>
          </div>
          <span className="documents-icon">+</span>
        </div>

        <form onSubmit={handleAddDocument}>
          <div className="add-document-fields">
            <label className="field">
              <span>Type de document</span>
              <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                {typesDocuments.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Sélectionner un fichier</span>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setSelectedFile(e.target.files[0] || null)}
              />
            </label>
          </div>

          {selectedFile && (
            <p className="selected-file">Fichier sélectionné : {selectedFile.name}</p>
          )}

          <button type="submit" className="btn btn-dark">
            + Ajouter le document
          </button>
        </form>
      </section>

      <section className="card dossier-documents-section">
        <div className="documents-section-heading">
          <div>
            <h2>Pièces de votre dossier</h2>
            <p className="muted">
              Retrouvez ici l'ensemble des documents de votre inscription.
            </p>
          </div>

          <span className="documents-counter">
            {documents.filter((doc) => doc.fichier).length}/4 déposés
          </span>
        </div>

        <div className="documents-table-wrapper">
          <table className="documents-table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Type</th>
                <th>Statut</th>
                <th>Date de dépôt</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id}>
                  <td>
                    <div className="document-name">
                      <span className="document-file-icon">PDF</span>
                      <span>
                        <strong>{doc.fichier ? doc.fichier.name : doc.type}</strong>
                        <small>{doc.fichier ? "Fichier ajouté" : "Aucun fichier"}</small>
                      </span>
                    </div>
                  </td>

                  <td>{doc.type}</td>

                  <td>
                    <span className={`document-status ${doc.fichier ? "document-deposited" : "document-missing"}`}>
                      {doc.statut}
                    </span>
                  </td>

                  <td>{doc.date}</td>

                  <td>
                    <div className="document-actions">
                      <label className={`document-action ${doc.fichier ? "replace-action" : "deposit-action"}`}>
                        {doc.fichier ? "Remplacer le fichier" : "Déposer le fichier"}
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          hidden
                          onChange={(e) => handleReplaceDocument(e, doc.id)}
                        />
                      </label>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="documents-footer">
          <p className="muted">
            {documents.filter((doc) => doc.fichier).length} document(s) sur 4 ajouté(s).
          </p>

          <button className="btn btn-dark" onClick={() => go("tracking")}>
            Consulter mon dossier
          </button>
        </div>
      </section>
    </div>
  );
}

/* ---------- Pages simples ---------- */
function Simple({ title, text, action }) {
  return (
    <>
      <h1>{title}</h1>
      <p className="muted">{text}</p>
      <div className="card empty">{action}</div>
    </>
  );
}

/* ---------- Espace étudiant ---------- */
function Student({ page, go, onLogout }) {
  const view = {
    dashboard: (
      <Dashboard
        go={go}
        profile={{ prenom: "Aline" }}
        dossier={null}
      />
    ),

    profile: <Profile />,
    documents: <Documents go={go} />,

    tracking: (
      <Simple
        title="Suivi du dossier"
        text="L’état et l’historique de vos demandes."
        action={<p>Votre dossier est en attente de validation.</p>}
      />
    ),

    notifications: (
      <Simple
        title="Notifications"
        text="Messages de l’administration."
        action={<p>Bienvenue sur Unigest.</p>}
      />
    ),

    support: (
      <Simple
        title="Aide et assistance"
        text="Une question ? Écrivez-nous."
        action={
          <a className="btn btn-dark" href="mailto:assistance@unigest.cm">
            Contacter l’assistance
          </a>
        }
      />
    ),
  }[page];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <Logo light onClick={() => go("dashboard")} />

        <div className="me">
          <span className="avatar">AM</span>
          <div>
            <strong>Aline Mbarga</strong>
            <small>Étudiante</small>
          </div>
        </div>

        <nav>
          {MENU.map(([key, label, icon]) => (
            <button
              key={key}
              className={page === key ? "on" : ""}
              onClick={() => go(key)}
            >
              <Icon name={icon} />
              {label}
            </button>
          ))}
        </nav>

        <button className="logout" onClick={onLogout}>
          <Icon name="out" />
          Se déconnecter
        </button>
      </aside>

      <main className="main-content">{view}</main>
    </div>
  );
}

/* ---------- Application principale ---------- */
export default function App() {
  const [page, setPage] = useState("home");
  const [auth, setAuth] = useState(false);
  const [role, setRole] = useState("student");

  const go = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  const login = (selectedRole = "student") => {
    setRole(selectedRole);
    setAuth(true);
    go(selectedRole === "admin" ? "admin-dashboard" : "dashboard");
  };

  const logout = () => {
    setAuth(false);
    setRole("student");
    go("home");
  };

  if (page === "home") return <Home go={go} />;
  if (page === "login") return <Login go={go} onLogin={login} />;
  if (page === "register") return <Register go={go} onLogin={() => login("student")} />;

  if (!auth) return <Login go={go} onLogin={login} />;

  if (role === "admin") {
    return <Admin onLogout={logout} />;
  }

  if (page === "enroll") return <Enrollment go={go} />;
  if (page === "profile-edit") return <ProfileEdit go={go} />;

  return <Student page={page} go={go} onLogout={logout} />;
}
