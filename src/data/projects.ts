import type { Localized, Project, ProjectCategory } from './types'

export const projectCategories: { id: 'all' | ProjectCategory; label: Localized }[] = [
  { id: 'all', label: { fr: 'Tous', en: 'All work' } },
  { id: 'devsecops', label: { fr: 'DevSecOps', en: 'DevSecOps' } },
  { id: 'development', label: { fr: 'Développement & données', en: 'Development & data' } },
  { id: 'cryptography', label: { fr: 'Cryptographie', en: 'Cryptography' } },
  { id: 'network', label: { fr: 'Sécurité réseau', en: 'Network security' } },
  { id: 'grc', label: { fr: 'Risques & crise', en: 'Risk & crisis' } },
  { id: 'lab', label: { fr: 'Laboratoires', en: 'Labs' } },
]

// Un projet « listed » est attesté par le CV, mais ses résultats restent à détailler.
// Les résultats du PFA proviennent du rapport fourni : les scans n’ont pas été réexécutés.
const cvProject = (entry: Pick<Project, 'id' | 'title' | 'summary' | 'category' | 'technologies'> & Partial<Project>): Project => ({
  kind: 'academic', status: 'listed', github: null, screenshots: [],
  objectives: [entry.summary],
  methodology: [{ fr: 'Démarche, environnement et contribution personnelle à compléter à partir du rapport ou du dépôt.', en: 'Approach, environment and individual contribution to expand using the report or repository.' }],
  results: { fr: 'Projet mentionné dans le CV. Aucun résultat chiffré ni protocole de validation n’a été fourni pour cette fiche.', en: 'Project listed in the CV. No measured outcomes or validation protocol have been provided for this entry.' },
  evidence: { fr: 'Source : CV fourni', en: 'Source: supplied CV' },
  ...entry,
})

export const projects: Project[] = [
  {
    "id": "cybersentinel-ai",
    "category": "network",
    "kind": "academic",
    "status": "documented",
    "repositoryVisibility": "confidential",
    "title": {
      "fr": "CyberSentinel-AI — SOC augmenté par l'IA",
      "en": "CyberSentinel-AI — AI-powered SOC"
    },
    "summary": {
      "fr": "Laboratoire Red Team / Blue Team : détection de trafic malveillant par apprentissage automatique, triage SOC et réponse simulée avec validation humaine.",
      "en": "Red Team / Blue Team lab: machine-learning network intrusion detection, SOC triage and simulated response with human approval."
    },
    "period": {
      "fr": "2026–2027 · 5e année · EMSI Rabat",
      "en": "2026–2027 · Fifth year · EMSI Rabat"
    },
    "role": {
      "fr": "Responsable Blue Team en binôme : préparation des données, entraînement et évaluation des modèles, intégration SOC/SOAR, dashboard et tests.",
      "en": "Blue Team lead within a two-person team: data preparation, model training and evaluation, SOC/SOAR integration, dashboard and testing."
    },
    "evidence": {
      "fr": "Évaluation sur les traces réservées de la Red Team (900 flux).",
      "en": "Evaluation on 900 reserved Red Team network flows."
    },
    "objectives": [
      {
        "fr": "Comparer quatre détecteurs sur UNSW-NB15 et sélectionner le modèle sur validation.",
        "en": "Compare four detectors on UNSW-NB15 and select the model using validation data."
      },
      {
        "fr": "Relier les alertes à un processus de triage, de validation et de traçabilité.",
        "en": "Connect alerts to a traceable triage and approval workflow."
      }
    ],
    "technologies": [
      "Python",
      "scikit-learn",
      "PyTorch",
      "Random Forest",
      "Streamlit",
      "SQLite",
      "SOAR",
      "UNSW-NB15"
    ],
    "methodology": [
      {
        "fr": "Prétraitement de 39 variables et séparation des données, avec contrôles des doublons et des recouvrements.",
        "en": "Preprocess 39 features and split the data, checking for duplicates and overlaps."
      },
      {
        "fr": "Comparer régression logistique, Random Forest, Isolation Forest et MLP, puis sélectionner Random Forest sur validation.",
        "en": "Compare logistic regression, Random Forest, Isolation Forest and MLP, then select Random Forest on validation."
      },
      {
        "fr": "Intégrer le contrôle des entrées, les alertes, les playbooks simulés et la validation analyste dans un dashboard SOC.",
        "en": "Integrate input checks, alerts, simulated playbooks and analyst approval in a SOC dashboard."
      }
    ],
    "results": {
      "fr": "Random Forest : rappel de 97,33 %, précision de 76,44 % et F1 de 85,63 % sur 900 flux réservés, avec 100 % de couverture automatique. Ces résultats sont propres à ce scénario académique.",
      "en": "Random Forest: 97.33% recall, 76.44% precision and 85.63% F1 on 900 reserved flows, with 100% automatic coverage. These results are specific to this academic scenario."
    },
    "limitations": [
      {
        "fr": "Prototype local ; les faux positifs et la généralisation doivent être évalués avant tout déploiement réel. Les réponses SOAR restent simulées.",
        "en": "Local prototype; false positives and generalization need further evaluation before deployment. SOAR responses remain simulated."
      }
    ],
    "screenshots": [
      {
        "src": "/assets/cybersentinel-model-comparison.png",
        "alt": {
          "fr": "Comparaison provisoire des quatre modèles sur les flux officiels uniques : précision, rappel, F1, FPR et FNR ; protocole distinct des 900 flux réservés.",
          "en": "Provisional comparison of four models on unique official flows: precision, recall, F1, FPR and FNR; separate protocol from the 900 reserved flows."
        }
      }
    ],
    "github": null
  },
  {
    "id": "soc-audit-360",
    "category": "network",
    "kind": "academic",
    "status": "documented",
    "title": {
      "fr": "SOC Audit 360 — Audit SIEM avec Wazuh",
      "en": "SOC Audit 360 — SIEM effectiveness audit with Wazuh"
    },
    "summary": {
      "fr": "Audit de l'efficacité d'un SOC dans un laboratoire Wazuh : collecte, corrélation d'événements, règles de détection et vérification de la chaîne d'alerte.",
      "en": "Assessment of SOC effectiveness in a Wazuh lab: collection, event correlation, detection rules and end-to-end alert verification."
    },
    "period": {
      "fr": "2026–2027 · 5e année · EMSI Rabat",
      "en": "2026–2027 · Fifth year · EMSI Rabat"
    },
    "role": {
      "fr": "Projet académique en binôme, soutenu le 22 décembre 2026. Mise en place du laboratoire et validation de scénarios de détection.",
      "en": "Team academic project presented on December 22, 2026. Lab setup and detection scenario validation."
    },
    "evidence": {
      "fr": "Validation fonctionnelle en laboratoire Wazuh.",
      "en": "Functional validation in a Wazuh lab."
    },
    "objectives": [
      {
        "fr": "Évaluer la visibilité et la capacité de détection du SIEM.",
        "en": "Evaluate SIEM visibility and detection capability."
      },
      {
        "fr": "Vérifier la corrélation et la disponibilité des alertes indexées.",
        "en": "Verify event correlation and indexed alert availability."
      }
    ],
    "technologies": [
      "Wazuh",
      "SIEM",
      "Docker",
      "Ubuntu",
      "VirtualBox",
      "OTRF",
      "Log analysis"
    ],
    "methodology": [
      {
        "fr": "Déployer Wazuh et configurer des règles locales pour des événements Web et d'authentification simulés.",
        "en": "Deploy Wazuh and configure local rules for simulated web and authentication events."
      },
      {
        "fr": "Tester les règles, contrôler la corrélation et vérifier l'indexation des alertes.",
        "en": "Test rules, check correlation and verify alert indexing."
      }
    ],
    "results": {
      "fr": "Chaîne de détection validée de bout en bout sur des scénarios de laboratoire, notamment injection SQL, XSS et tentatives répétées d'authentification. Soutenance effectuée le 22 décembre 2026.",
      "en": "End-to-end detection validated on lab scenarios, including SQL injection, XSS and repeated authentication attempts. Presented on December 22, 2026."
    },
    "limitations": [
      {
        "fr": "Résultats limités au périmètre du laboratoire ; ils ne constituent pas un audit exhaustif d'un SOC en production.",
        "en": "Results are limited to the lab scope and do not constitute an exhaustive production SOC audit."
      }
    ],
    "screenshots": [],
    "github": null
  },
  {
    "id": "linuxsec-lab",
    "category": "lab",
    "kind": "lab",
    "status": "documented",
    "title": {
      "fr": "LinuxSec-Lab — Ethical Hacking & durcissement Linux",
      "en": "LinuxSec-Lab — Ethical Hacking & Linux hardening"
    },
    "summary": {
      "fr": "Évaluation de sécurité Linux dans un laboratoire virtualisé autorisé : analyse des risques, contrôle des accès, supervision et remédiation.",
      "en": "Linux security assessment in an authorized virtual lab: risk analysis, access control, monitoring and remediation."
    },
    "period": {
      "fr": "2026–2027 · 5e année · EMSI Rabat",
      "en": "2026–2027 · Fifth year · EMSI Rabat"
    },
    "role": {
      "fr": "Projet 7 du module Ethical Hacking and Pentesting ; réalisation et documentation d'un laboratoire de sécurité Linux.",
      "en": "Project 7 for the Ethical Hacking and Pentesting module; implementation and documentation of a Linux security lab."
    },
    "evidence": {
      "fr": "Laboratoire académique et documentation technique ; recette finale à confirmer.",
      "en": "Academic lab and technical documentation; final acceptance pending confirmation."
    },
    "objectives": [
      {
        "fr": "Évaluer les contrôles de sécurité de systèmes Linux dans un environnement isolé.",
        "en": "Assess Linux security controls in an isolated environment."
      },
      {
        "fr": "Mettre en relation constats, risques, détection et mesures correctives.",
        "en": "Connect findings, risks, detection and remediation."
      }
    ],
    "technologies": [
      "Linux",
      "Kali Linux",
      "Ubuntu Server",
      "Metasploitable 2",
      "VirtualBox",
      "SSH",
      "UFW"
    ],
    "methodology": [
      {
        "fr": "Préparer des machines virtuelles isolées et documenter leur configuration de référence.",
        "en": "Prepare isolated virtual machines and document baseline configuration."
      },
      {
        "fr": "Évaluer les vulnérabilités, les accès et les permissions ; documenter les constats et les mesures de durcissement.",
        "en": "Assess vulnerabilities, access and permissions; document findings and hardening measures."
      }
    ],
    "results": {
      "fr": "Laboratoire documenté et phases d'évaluation technique réalisées ; le bilan consolidé et la recette finale restent à confirmer.",
      "en": "Documented lab and technical assessment phases completed; consolidated results and final acceptance remain to be confirmed."
    },
    "limitations": [
      {
        "fr": "Travaux réalisés dans un cadre académique autorisé ; aucun résultat de pentest sur une infrastructure tierce n'est revendiqué.",
        "en": "Work carried out in an authorized academic lab; no third-party infrastructure penetration test is claimed."
      }
    ],
    "screenshots": [],
    "github": null
  },
  {
    "id": "pfa-cloud-security",
    "category": "devsecops",
    "kind": "academic",
    "status": "draft",
    "title": {
      "fr": "PFA — Sécurisation d'une infrastructure Cloud conteneurisée",
      "en": "PFA — Containerized Cloud Infrastructure Security"
    },
    "summary": {
      "fr": "Conception et sécurisation d'une infrastructure cloud conteneurisée : architecture, segmentation réseau et contrôle des accès.",
      "en": "Design and security of a containerized cloud infrastructure: architecture, network segmentation and access control."
    },
    "period": {
      "fr": "2026–2027 · 5e année · EMSI Rabat",
      "en": "2026–2027 · Fifth year · EMSI Rabat"
    },
    "role": {
      "fr": "PFA de cinquième année réalisé en binôme ; projet en cours.",
      "en": "Fifth-year engineering project developed in a two-person team; work in progress."
    },
    "evidence": {
      "fr": "Architecture et environnement de travail en cours de validation.",
      "en": "Architecture and working environment under validation."
    },
    "objectives": [
      {
        "fr": "Concevoir une infrastructure segmentée et définir les contrôles de sécurité adaptés.",
        "en": "Design a segmented infrastructure and define appropriate security controls."
      },
      {
        "fr": "Valider les communications autorisées et les règles de filtrage.",
        "en": "Validate permitted communications and filtering rules."
      }
    ],
    "technologies": [
      "Cloud security",
      "Containers",
      "Network segmentation",
      "Firewall",
      "ACL"
    ],
    "methodology": [
      {
        "fr": "Concevoir l'architecture et préparer les machines de l'environnement.",
        "en": "Design the architecture and prepare the environment's machines."
      },
      {
        "fr": "Configurer et valider les politiques de filtrage et de contrôle des accès.",
        "en": "Configure and validate filtering and access-control policies."
      }
    ],
    "results": {
      "fr": "Architecture conçue et machines fonctionnelles selon l'état d'avancement communiqué ; validation finale et résultats mesurés en attente.",
      "en": "Architecture designed and machines operational according to the reported progress; final validation and measured outcomes pending."
    },
    "limitations": [
      {
        "fr": "Projet en cours : la recette et les preuves de sécurité définitives restent à établir.",
        "en": "Work in progress: final acceptance and security evidence remain to be established."
      }
    ],
    "screenshots": [],
    "github": null
  },
  {
    id: 'pfa-devsecops', category: 'devsecops', kind: 'academic', status: 'documented',
    title: { fr: 'PFA DevSecOps · Club Billard Elite', en: 'DevSecOps PFA · Club Billard Elite' },
    summary: { fr: 'Sécurisation de la chaîne de conteneurisation d’une application Django existante : code, dépendances, image Docker, registre et configuration.', en: 'Securing the containerization chain of an existing Django application: code, dependencies, Docker image, registry and configuration.' },
    period: { fr: 'Année universitaire 2025–2026 · EMSI Rabat', en: '2025–2026 academic year · EMSI Rabat' },
    role: { fr: 'PFA réalisé en binôme. La contribution individuelle à chaque étape reste à détailler.', en: 'Two-person PFA project. Individual contributions at each stage still need to be detailed.' },
    evidence: { fr: 'Source : rapport PFA · Année 2025–2026', en: 'Source: year-end project report · 2025–2026' },
    objectives: [
      { fr: 'Transformer une application Django existante en démonstrateur DevSecOps, en conservant ses fonctionnalités.', en: 'Turn an existing Django application into a DevSecOps demonstrator while preserving its functionality.' },
      { fr: 'Réduire la surface d’attaque et rendre les contrôles de sécurité reproductibles et présentables.', en: 'Reduce the attack surface and make security checks reproducible and demonstrable.' },
    ],
    technologies: ['Python', 'Django', 'Docker / Compose', 'PostgreSQL', 'Trivy', 'Bandit', 'Gitleaks', 'pip-audit'],
    methodology: [
      { fr: 'Analyse de l’état initial, puis Dockerfile et Compose : Python 3.12-slim, Gunicorn, PostgreSQL séparé et volumes persistants.', en: 'Initial assessment followed by Dockerfile and Compose setup: Python 3.12-slim, Gunicorn, a separate PostgreSQL service and persistent volumes.' },
      { fr: 'Configuration Django par variables d’environnement, image allégée, utilisateur non-root et collecte des fichiers statiques au build.', en: 'Environment-based Django configuration, a leaner image, non-root execution and static file collection during the build.' },
      { fr: 'Contrôles locaux avec pip-audit, Bandit, Gitleaks et Trivy, puis vérification des services, migrations et pages applicatives.', en: 'Local checks with pip-audit, Bandit, Gitleaks and Trivy, followed by service, migration and application page validation.' },
      { fr: 'Publication des tags latest et v1 dans Docker Hub, selon les preuves incluses dans le rapport.', en: 'Publication of latest and v1 tags to Docker Hub, according to the evidence included in the report.' },
    ],
    results: { fr: 'Le rapport (pages 6 et 9) consigne une baisse des vulnérabilités Trivy HIGH/CRITICAL de 66 à 10. Il rapporte aussi 0 vulnérabilité connue sur requirements.txt avec pip-audit, 0 finding Bandit, 0 secret détecté par Gitleaks et 0 avertissement Django check --deploy en mode durci simulé. Ces observations correspondent au périmètre et à la date des scans du PFA ; elles ne signifient pas une absence totale de vulnérabilités.', en: 'The report (pages 6 and 9) records a reduction in Trivy HIGH/CRITICAL vulnerabilities from 66 to 10. It also reports 0 known vulnerabilities in requirements.txt with pip-audit, 0 Bandit findings, 0 secrets detected by Gitleaks and 0 Django check --deploy warnings in a simulated hardened configuration. These observations apply to the scope and date of the PFA scans; they do not establish that the application is free of vulnerabilities.' },
    limitations: [
      { fr: 'Chaîne principalement locale : GitHub Actions/GitLab CI n’étaient pas intégrés au moment du rapport, malgré la mention de GitHub Actions dans le CV.', en: 'Primarily local workflow: GitHub Actions/GitLab CI were not integrated at the time of the report, despite GitHub Actions being mentioned in the CV.' },
      { fr: '10 vulnérabilités HIGH/CRITICAL subsistaient ; tests applicatifs incomplets, Django 4.2, pas de Kubernetes ni de supervision avancée.', en: '10 HIGH/CRITICAL vulnerabilities remained; incomplete application tests, Django 4.2, no Kubernetes or advanced monitoring.' },
      { fr: 'Durcissement de démonstration, sans validation d’un déploiement public de production. Le CI/CD complet, le staging et le monitoring restent des perspectives.', en: 'Demonstration hardening, without validation of a public production deployment. Full CI/CD, staging and monitoring remain future work.' },
    ],
    screenshots: [
      { src: '/assets/pfa-trivy-comparison.png', alt: { fr: 'Figure du rapport PFA : vulnérabilités Trivy HIGH/CRITICAL, 66 avant et 10 après durcissement.', en: 'Figure from the PFA report: Trivy HIGH/CRITICAL vulnerabilities, 66 before and 10 after hardening.' } },
      { src: '/assets/pfa-dockerhub-v1.png', alt: { fr: 'Capture du rapport PFA : image club-billard-devsecops et tag v1 dans Docker Hub.', en: 'Screenshot from the PFA report: club-billard-devsecops image and v1 tag in Docker Hub.' } },
    ],
    github: null,
  },
  cvProject({
    id: 'app33', category: 'devsecops', kind: 'internship', repositoryVisibility: 'confidential',
    title: { fr: 'Sécurité d’une application aéronautique', en: 'Security of an aviation application' },
    summary: { fr: 'Stage SEPRET : audit et durcissement d’une application React, authentification Firebase et contrôle d’accès Admin/Pilote. Dépôt confidentiel.', en: 'SEPRET internship: assessment and hardening of a React application, Firebase authentication and Admin/Pilot access control. Confidential repository.' },
    period: { fr: 'Été 2026 · 8 semaines · Rabat', en: 'Summer 2026 · 8 weeks · Rabat' },
    role: { fr: 'Stagiaire cybersécurité / DevSecOps, selon le CV fourni.', en: 'Cybersecurity / DevSecOps intern, as described in the supplied CV.' },
    technologies: ['React', 'Firebase Authentication', 'Firestore', 'RBAC', 'Docker', 'Nginx', 'Trivy'],
    methodology: [
      { fr: 'Missions déclarées au CV : audit applicatif, durcissement, authentification et règles d’accès Firestore.', en: 'Assignments listed in the CV: application assessment, hardening, authentication and Firestore access rules.' },
      { fr: 'Conteneurisation et analyse de sécurité avec Docker, Nginx et Trivy. Aucun code ni capture interne n’est publié ici.', en: 'Containerization and security analysis with Docker, Nginx and Trivy. No internal source code or screenshots are published here.' },
    ],
    results: { fr: 'Le CV décrit les missions et les outils utilisés, sans mesure avant/après. Le dépôt est confidentiel : la présentation reste limitée aux missions du CV, sans accès au code ni aux documents internes.', en: 'The CV describes the assignments and tools used, without before/after measurements. The repository is confidential: this entry is limited to the CV assignments, without access to source code or internal documents.' },
  }),
  {
    id: 'dentaltech', category: 'development', kind: 'academic', status: 'documented', repositoryVisibility: 'public',
    title: { fr: 'DentalTech · gestion d’un cabinet dentaire', en: 'DentalTech · dental practice management' },
    summary: { fr: 'Projet pédagogique collectif Java : gestion d’un cabinet dentaire, architecture en couches et persistance MySQL.', en: 'A team-based educational Java project: dental practice management, layered architecture and MySQL persistence.' },
    role: { fr: 'Projet collectif du module Java avancé. Contribution individuelle à préciser.', en: 'Team project for an advanced Java module. Individual contribution to be specified.' },
    evidence: { fr: 'Source : dépôt GitHub public · Projet collectif', en: 'Source: public GitHub repository · Team project' },
    objectives: [{ fr: 'Structurer une application de gestion métier avec des couches distinctes pour les entités, la persistance, les services et l’interface.', en: 'Structure a business application with distinct layers for entities, persistence, services and the interface.' }],
    technologies: ['Java', 'Swing', 'Maven', 'JDBC / MySQL', 'BCrypt'],
    methodology: [{ fr: 'Organisation entities/repository/service/mvc, interface Swing et stockage MySQL. Le dépôt comporte une implémentation de hachage BCrypt et une configuration de tests.', en: 'Entities/repository/service/mvc organization, a Swing interface and MySQL storage. The repository contains a BCrypt password hashing implementation and test configuration.' }],
    results: { fr: 'Le dépôt public contient les couches métier et de persistance ainsi qu’un service de hachage des mots de passe. Les résultats de tests et de validation fonctionnelle restent à documenter.', en: 'The public repository contains business and persistence layers and a password hashing service. Test results and functional validation still need supporting documentation.' },
    limitations: [{ fr: 'Le service d’autorisation comporte encore des méthodes de rôles/privilèges à compléter. Le RBAC ne doit pas être présenté comme finalisé.', en: 'The authorization service still contains role/privilege methods to complete. RBAC must not be presented as finished.' }],
    screenshots: [], github: 'https://github.com/adamelouardi000-dot/beau_sourir',
  },
  cvProject({
    id: 'network-monitoring', category: 'network',
    title: { fr: 'Supervision réseau & simulation de pannes', en: 'Network monitoring & failure simulation' },
    summary: { fr: 'Suivi de la latence, des pertes de paquets et de la disponibilité, avec simulation de perturbations réseau.', en: 'Monitoring latency, packet loss and availability, with simulated network disruptions.' },
    technologies: ['Python', 'Flask', 'Linux tc/netem'],
  }),
  cvProject({
    id: 'zabbix', category: 'network',
    title: { fr: 'Infrastructure virtualisée & Zabbix', en: 'Virtualized infrastructure & Zabbix' },
    summary: { fr: 'Projet de supervision d’une infrastructure virtualisée, mentionné dans le CV.', en: 'A virtualized infrastructure monitoring project, listed in the CV.' },
    technologies: ['Zabbix', 'Virtualization'],
  }),
  cvProject({
    id: 'linux-server', category: 'lab', kind: 'lab',
    title: { fr: 'Administration serveur Linux', en: 'Linux server administration' },
    summary: { fr: 'Administration de stockage RAID 5/LVM, des utilisateurs et des services réseau.', en: 'Administration of RAID 5/LVM storage, users and network services.' },
    technologies: ['Linux', 'RAID 5', 'LVM'],
  }),
  cvProject({
    id: 'site-to-site-vpn', category: 'network', kind: 'lab',
    title: { fr: 'VPN site-à-site', en: 'Site-to-site VPN' },
    summary: { fr: 'Configuration d’une liaison réseau sécurisée. Topologie, produit VPN et validation à préciser.', en: 'Configuration of a secure network link. Topology, VPN product and validation to be specified.' },
    technologies: ['SSL / VPN', 'Network security'],
  }),
  cvProject({
    id: 'web-security', category: 'lab', kind: 'lab',
    title: { fr: 'Analyse de vulnérabilités Web', en: 'Web vulnerability analysis' },
    summary: { fr: 'Laboratoire de scan, analyse de vulnérabilités et durcissement dans un environnement Metasploitable.', en: 'A lab for scanning, vulnerability analysis and hardening in a Metasploitable environment.' },
    technologies: ['Metasploitable', 'Web security'],
  }),
  cvProject({
    id: 'restaurant', category: 'development',
    title: { fr: 'Gestion Web d’un restaurant', en: 'Restaurant web management' },
    summary: { fr: 'Projet de gestion des commandes, du menu et des clients. Technologies et périmètre personnel à préciser.', en: 'A project for managing orders, menus and customers. Technologies and individual scope to be specified.' },
    technologies: [],
  }),
  {
    id: 'energy-ml', category: 'development', kind: 'repository', status: 'documented', repositoryVisibility: 'public',
    title: { fr: 'Classification énergétique des bâtiments', en: 'Building energy classification' },
    summary: { fr: 'Projet de données complémentaire : préparation des variables et comparaison de modèles de classification dans un notebook Python.', en: 'A complementary data project: feature preparation and comparison of classification models in a Python notebook.' },
    evidence: { fr: 'Source : notebook du dépôt GitHub public', en: 'Source: notebook in the public GitHub repository' },
    objectives: [{ fr: 'Étudier la classification énergétique des bâtiments avec plusieurs modèles d’apprentissage supervisé.', en: 'Explore building energy classification using several supervised learning models.' }],
    technologies: ['Python', 'Jupyter', 'pandas', 'NumPy', 'scikit-learn'],
    methodology: [{ fr: 'Le notebook contient une préparation des variables, une séparation entraînement/test et des modèles de régression logistique, k-NN, arbre de décision et forêt aléatoire.', en: 'The notebook contains feature preparation, a train/test split and logistic regression, k-NN, decision tree and random forest models.' }],
    results: { fr: 'Le code prévoit accuracy, précision, rappel, F1 et matrice de confusion. Aucun score n’est repris ici : le jeu de données n’est pas inclus dans le dépôt et le notebook n’a pas été réexécuté.', en: 'The code includes accuracy, precision, recall, F1 and a confusion matrix. No scores are reported here: the dataset is not included in the repository and the notebook has not been rerun.' },
    limitations: [{ fr: 'Chemin de données local à Colab : reproductibilité à compléter. Ce projet concerne l’analyse de données, sans objectif cybersécurité revendiqué.', en: 'A Colab-local data path means reproducibility needs further work. This is a data analysis project, with no cybersecurity objective claimed.' }],
    screenshots: [], github: 'https://github.com/adamelouardi000-dot/energy-classification-ml',
  },
  {
    id: 'rsa', category: 'cryptography', kind: 'academic', status: 'draft',
    title: { fr: 'Explorer les limites de RSA', en: 'Exploring the limits of RSA' },
    summary: { fr: 'Cryptanalyse RSA : factorisation de Fermat et Pollard Rho. Une fiche académique à documenter.', en: 'RSA cryptanalysis through Fermat factorization and Pollard Rho. An academic study to document.' },
    objectives: [{ fr: 'À confirmer : étudier les conditions d’efficacité des deux méthodes et les limites des paramètres RSA.', en: 'To confirm: study when each method is effective and the limits of RSA parameters.' }],
    technologies: ['RSA', 'Fermat', 'Pollard Rho'],
    methodology: [{ fr: 'À renseigner : environnement, jeux de nombres, implémentation et protocole de comparaison.', en: 'To add: environment, input numbers, implementation and comparison protocol.' }],
    results: { fr: 'Résultats non fournis. Ajouter les mesures réellement obtenues, leurs limites et les enseignements.', en: 'Results not provided. Add actual measurements, limitations and lessons learned.' },
    screenshots: [], github: null,
  },
  {
    id: 'tls', category: 'network', kind: 'lab', status: 'draft',
    title: { fr: 'Au cœur des échanges sécurisés', en: 'Inside secure communications' },
    summary: { fr: 'HTTPS, TLS et analyse HTTP avec Wireshark : un laboratoire pour rendre les échanges réseau lisibles.', en: 'HTTPS, TLS and HTTP analysis with Wireshark: a lab for understanding network exchanges.' },
    objectives: [{ fr: 'À confirmer : observer les différences entre HTTP et HTTPS et analyser une négociation TLS.', en: 'To confirm: observe the differences between HTTP and HTTPS and analyze a TLS handshake.' }],
    technologies: ['Wireshark', 'HTTPS', 'TLS', 'HTTP'],
    methodology: [{ fr: 'À renseigner : cadre du laboratoire autorisé, scénarios de capture et observations des paquets.', en: 'To add: authorized lab setup, capture scenarios and packet observations.' }],
    results: { fr: 'Captures et conclusions à fournir. Aucun résultat de laboratoire n’est encore publié.', en: 'Packet captures and conclusions to be supplied. No lab results are published yet.' },
    screenshots: [], github: null,
  },
  {
    id: 'kasbah', category: 'grc', kind: 'simulation', status: 'listed',
    title: { fr: 'Kasbah de Crise', en: 'Kasbah de Crise' },
    summary: { fr: 'Simulation de crise cybersécurité mentionnée au CV : analyse des risques, impacts et réponse aux incidents. Rôle et date à préciser.', en: 'Cyber crisis simulation listed in the CV: risk analysis, impact assessment and incident response. Role and date to be specified.' },
    evidence: { fr: 'Source : CV · EMSI et CyberSup Paris', en: 'Source: CV · EMSI and CyberSup Paris' },
    objectives: [{ fr: 'À préciser : scénario, objectifs de la simulation et rôle personnel.', en: 'To specify: scenario, simulation goals and personal role.' }],
    technologies: ['Risk analysis', 'Incident response', 'Crisis management'],
    methodology: [{ fr: 'À documenter : chronologie, décisions, coordination et retour d’expérience. Cette fiche décrit une simulation, pas un logiciel.', en: 'To document: timeline, decisions, coordination and debrief. This entry describes a simulation, not a software product.' }],
    results: { fr: 'Le CV mentionne la simulation et la formation. Les enseignements personnels, le rôle, la date et le justificatif restent à fournir.', en: 'The CV lists the simulation and training. Personal lessons, role, date and supporting material remain to be supplied.' },
    screenshots: [], github: null,
  },
]
