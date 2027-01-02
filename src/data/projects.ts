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
    "id": "ethical-hacking-project-10",
    "category": "lab",
    "kind": "academic",
    "status": "documented",
    "repositoryVisibility": "public",
    "title": {
      "fr": "Cloud-Pentest — Audit IAM, S3 et EC2",
      "en": "Cloud-Pentest — IAM, S3 and EC2 security audit"
    },
    "summary": {
      "fr": "Audit de sécurité cloud simulé sous LocalStack : contrôle des privilèges IAM, protection S3, restauration et persistance des données, durcissement EC2.",
      "en": "Simulated cloud security audit with LocalStack: IAM privilege validation, S3 protection, data recovery and persistence, EC2 hardening."
    },
    "period": {
      "fr": "2026–2027 · 5e année · EMSI Rabat",
      "en": "2026–2027 · Fifth year · EMSI Rabat"
    },
    "role": {
      "fr": "Projet en binôme : Adam ELOUARDI et Zakaria BOUKHRIS, encadré par la Pr Zineb MACHROUH.",
      "en": "Team project by Adam ELOUARDI and Zakaria BOUKHRIS, supervised by Prof. Zineb MACHROUH."
    },
    "evidence": {
      "fr": "Rapport final de 25 pages et soutenance de 16 diapositives ; captures et matrice d’audit du laboratoire.",
      "en": "25-page final report and 16-slide presentation; lab screenshots and audit matrix."
    },
    "objectives": [
      {
        "fr": "Vérifier le moindre privilège en confrontant les permissions prévues aux réponses réelles de LocalStack.",
        "en": "Validate least privilege by comparing expected permissions with actual LocalStack responses."
      },
      {
        "fr": "Contrôler la confidentialité, la récupération et la configuration réseau du laboratoire.",
        "en": "Assess confidentiality, recovery and network configuration in the lab."
      }
    ],
    "technologies": [
      "Python",
      "AWS CLI",
      "Docker",
      "LocalStack",
      "IAM",
      "S3",
      "EC2",
      "PowerShell",
      "SHA-256"
    ],
    "methodology": [
      {
        "fr": "Définir trois identités IAM (Admin, Developer, Auditor) et trois préfixes S3 ; vérifier les politiques hors ligne.",
        "en": "Define three IAM identities (Admin, Developer, Auditor) and three S3 prefixes; inspect policies offline."
      },
      {
        "fr": "Contrôler le blocage public, le chiffrement déclaré AES256 et le versioning ; restaurer un document fictif.",
        "en": "Check public access blocking, declared AES256 encryption and versioning; restore a fictional document."
      },
      {
        "fr": "Activer Enforce IAM, tester 27 opérations sur les objets et comparer les résultats attendus et observés ; retirer une règle de sortie générale d’un groupe EC2 isolé.",
        "en": "Enable Enforce IAM, test 27 object operations and compare expected and observed results; remove a broad outbound rule from an isolated EC2 group."
      }
    ],
    "results": {
      "fr": "27/27 décisions IAM conformes (11 autorisations, 16 refus attendus) ; 4/4 protections S3 actives ; restauration de 1 500 MAD fictifs en V3 ; 6 versions S3 et 3 politiques conservées après reconstruction et second redémarrage ; règles du groupe EC2 dédié : 0 entrée et 0 sortie.",
      "en": "27/27 matching IAM decisions (11 allows, 16 expected denies); 4/4 S3 public access protections enabled; restoration of fictional MAD 1,500 in V3; 6 S3 versions and 3 policies retained after reconstruction and second restart; dedicated EC2 group: zero inbound and outbound rules."
    },
    "limitations": [
      {
        "fr": "Émulation locale uniquement, aucune validation AWS en production. Persistance vérifiée sur le même conteneur après reconstruction, pas après disparition du volume. Configuration EC2 vérifiée sans mesure du trafic.",
        "en": "Local emulation only, no production AWS validation. Persistence verified on the same container after reconstruction, not after volume loss. EC2 configuration checked without measuring traffic."
      }
    ],
    "screenshots": [
      {
        "src": "https://raw.githubusercontent.com/adamelouardi000-dot/Cloud-Pentest/main/iam-matrix.png",
        "alt": {
          "fr": "Matrice réelle des 27 décisions IAM",
          "en": "Actual matrix of 27 IAM decisions"
        }
      },
      {
        "src": "https://raw.githubusercontent.com/adamelouardi000-dot/Cloud-Pentest/main/app-inspector.png",
        "alt": {
          "fr": "App Inspector : neuf lectures, cinq refus attendus",
          "en": "App Inspector: nine reads, five expected denials"
        }
      },
      {
        "src": "https://raw.githubusercontent.com/adamelouardi000-dot/Cloud-Pentest/main/s3-versioning.png",
        "alt": {
          "fr": "Restauration de la version initiale",
          "en": "Restoration of the initial version"
        }
      },
      {
        "src": "https://raw.githubusercontent.com/adamelouardi000-dot/Cloud-Pentest/main/persistence.png",
        "alt": {
          "fr": "Contrôle de persistance avant et après redémarrage",
          "en": "Persistence check before and after restart"
        }
      },
      {
        "src": "https://raw.githubusercontent.com/adamelouardi000-dot/Cloud-Pentest/main/ec2-hardening.png",
        "alt": {
          "fr": "Durcissement du groupe de sécurité EC2",
          "en": "EC2 security group hardening"
        }
      },
      {
        "src": "https://raw.githubusercontent.com/adamelouardi000-dot/Cloud-Pentest/main/s3-public-access.png",
        "alt": {
          "fr": "Quatre protections d’accès public S3",
          "en": "Four S3 public access protections"
        }
      }
    ],
    "github": "https://github.com/adamelouardi000-dot/Cloud-Pentest"
  },
  {
    "id": "pfa-cloud-security",
    "category": "devsecops",
    "kind": "academic",
    "status": "documented",
    "title": {
      "fr": "PFA Cloud Security — Audit & durcissement Docker/Kubernetes",
      "en": "Cloud Security PFA — Docker & Kubernetes audit and hardening"
    },
    "summary": {
      "fr": "PFA terminé : sécurisation d’une application Django/Nginx/PostgreSQL sur un cluster Kubernetes à trois nœuds, avec audit CIS, analyse des images, contrôle d’admission, segmentation, supervision et réponse aux incidents.",
      "en": "Completed year-end project securing a Django/Nginx/PostgreSQL application on a three-node Kubernetes cluster, with CIS auditing, image scanning, admission control, network segmentation, monitoring and incident response."
    },
    "period": {
      "fr": "2026–2027 · 5e année · EMSI Rabat",
      "en": "2026–2027 · Fifth year · EMSI Rabat"
    },
    "role": {
      "fr": "Projet de fin d’année réalisé en binôme par Adam ELOUARDI et Zakaria BOUKHRIS, encadré par le Pr Hatim Jaadouni.",
      "en": "Year-end engineering project completed by Adam ELOUARDI and Zakaria BOUKHRIS, supervised by Prof. Hatim Jaadouni."
    },
    "evidence": {
      "fr": "Rapport final du PFA, décembre 2026 — mesures documentées sur le laboratoire académique (25–28 décembre).",
      "en": "Final PFA report, December 2026 — documented academic lab measurements (December 25–28)."
    },
    "objectives": [
      {
        "fr": "Réduire les risques liés à l’hôte, aux images, aux identités, aux flux réseau et au runtime sans interrompre volontairement le service.",
        "en": "Reduce host, image, identity, network and runtime risks while preserving service availability."
      },
      {
        "fr": "Évaluer les protections et la détection à l’aide de scénarios contrôlés, puis documenter les risques résiduels.",
        "en": "Evaluate protections and detection using controlled scenarios, then document residual risks."
      }
    ],
    "technologies": [
      "Docker",
      "Kubernetes / Kind",
      "Ubuntu Server",
      "kube-bench",
      "OpenSCAP",
      "Docker Bench",
      "Trivy",
      "CycloneDX SBOM",
      "Falco",
      "Wazuh",
      "Nginx",
      "Django",
      "PostgreSQL"
    ],
    "methodology": [
      {
        "fr": "Concevoir un cluster Kind à trois nœuds et un SOC sur deux VM distinctes ; modéliser 11 risques avec STRIDE.",
        "en": "Design a three-node Kind cluster and SOC across two VMs; model 11 risks with STRIDE."
      },
      {
        "fr": "Auditer Ubuntu, Docker et Kubernetes avec les profils CIS ; analyser les images et les SBOM avec Trivy.",
        "en": "Audit Ubuntu, Docker and Kubernetes against CIS profiles; scan images and SBOMs with Trivy."
      },
      {
        "fr": "Appliquer le moindre privilège, la segmentation par NetworkPolicy, les règles d’admission, la protection des secrets et les contrôles d’attestations d’images.",
        "en": "Apply least privilege, NetworkPolicy segmentation, admission controls, secret protection and image-attestation checks."
      },
      {
        "fr": "Tester la détection Falco/Wazuh, les exercices de confinement, la restauration isolée de PostgreSQL et la disponibilité applicative.",
        "en": "Test Falco/Wazuh detection, containment exercises, isolated PostgreSQL recovery and application availability."
      }
    ],
    "results": {
      "fr": "Audit Kubernetes complet (181 contrôles) : 16 → 10 échecs ; audit ciblé comparable (147 contrôles) : 10 → 5 échecs. Trivy : 9 → 4 CVE critiques distinctes (−55,6 %). Blocage préventif : 5/6 conditions simulées (83,3 %). Disponibilité observée : 131/131 contrôles ont retrouvé les 25 plats et 8 tables attendus. Deux exercices de confinement : 8,38 s et 8,31 s.",
      "en": "Full Kubernetes audit (181 checks): 16 → 10 failures; comparable targeted audit (147 checks): 10 → 5 failures. Trivy: 9 → 4 distinct critical CVEs (−55.6%). Preventive blocking: 5/6 simulated conditions (83.3%). Observed availability: all 131 checks returned the expected 25 menu items and 8 tables. Two containment exercises: 8.38 s and 8.31 s."
    },
    "limitations": [
      {
        "fr": "La conformité CIS globale à 85 % n’est pas démontrée ; les périmètres complet et ciblé sont distincts.",
        "en": "Overall 85% CIS compliance was not demonstrated; the full and targeted audit scopes differ."
      },
      {
        "fr": "La collecte Wazuh doit être fiabilisée : aucun événement retrouvé lors du premier lot de cinq, contre cinq sur cinq au second.",
        "en": "Wazuh collection needs improvement: zero of five events found in the first batch versus five of five in the second."
      },
      {
        "fr": "La variante corrigée de PostgreSQL a été validée en isolation, mais n’a pas remplacé l’image en service. Les risques résiduels et la haute disponibilité restent à traiter.",
        "en": "The corrected PostgreSQL variant was validated in isolation but has not replaced the running image. Residual risks and high availability remain open."
      }
    ],
    "screenshots": [],
    "github": null
  },
  {
    id: 'geffe-cryptanalysis', category: 'cryptography', kind: 'academic', status: 'documented',
    title: { fr: 'Cryptanalyse du générateur de Geffe', en: 'Geffe generator cryptanalysis' },
    summary: { fr: 'Implémentation Python du générateur à trois LFSR et cryptanalyse statistique : recherche exhaustive, guidée par corrélation et décision avec seuil.', en: 'Python implementation of the three-LFSR generator and statistical cryptanalysis: exhaustive, correlation-guided and threshold-based methods.' },
    period: { fr: '2026–2027 · 5e année · EMSI Rabat', en: '2026–2027 · Fifth year · EMSI Rabat' },
    role: { fr: 'Projet réalisé par Adam ELOUARDI et Zakaria BOUKHRIS.', en: 'Project completed by Adam ELOUARDI and Zakaria BOUKHRIS.' },
    evidence: { fr: 'Rapport final : 48 825 cas expérimentaux.', en: 'Final report: 48,825 experimental cases.' },
    objectives: [{ fr: 'Étudier les dépendances statistiques et les limites de ce chiffrement à flot pédagogique.', en: 'Study statistical dependencies and the limitations of this educational stream cipher.' }],
    technologies: ['Python', 'LFSR', 'Geffe', 'Statistical correlation', 'Cryptanalysis'],
    methodology: [{ fr: 'Comparer trois approches sur 15 longueurs de flot et 3 255 combinaisons d’états ; développer une interface de démonstration.', en: 'Compare three approaches across 15 keystream lengths and 3,255 state combinations; build a demonstration interface.' }],
    results: { fr: '23 bits suffisent à identifier de manière unique les 3 255 combinaisons dans ce modèle. À 192 bits, récupération exacte de 100 % des cas testés, sans erreur ni abstention pour la méthode à seuil.', en: '23 bits uniquely identify all 3,255 combinations in this model. At 192 bits, the threshold-based method recovers 100% of tested cases with no errors or abstentions.' },
    limitations: [{ fr: 'Modèle pédagogique de petite taille, flot exact et aligné ; aucun résultat généralisé aux chiffrements modernes.', en: 'Small educational model with exact aligned keystream; results do not generalize to modern ciphers.' }],
    screenshots: [
      { src: '/assets/geffe-interface.jpg', alt: { fr: 'Interface réelle de chiffrement et récupération des états — rapport', en: 'Actual encryption and state recovery interface — report' } },
      { src: '/assets/geffe-recovery.jpg', alt: { fr: 'Interface réelle de récupération à l’aveugle — rapport', en: 'Actual blind recovery interface — report' } },
      { src: '/assets/geffe-threshold.png', alt: { fr: 'Graphique expérimental de récupération et abstention — rapport', en: 'Experimental recovery and abstention plot — report' } }
    ], github: null,
  },
  cvProject({
    id: 'smartcity-audit', category: 'network', status: 'listed',
    title: { fr: 'SMARTCITY — Audit de cybersécurité', en: 'SMARTCITY — Cybersecurity audit' },
    summary: { fr: 'Audit d’une infrastructure Smart City, évaluation des vulnérabilités et recommandations de sécurisation.', en: 'Smart City infrastructure audit, vulnerability assessment and security recommendations.' },
    technologies: ['Cybersecurity audit', 'IoT', 'Risk assessment', 'Remediation'],
    period: { fr: '2026–2027 · 5e année · EMSI Rabat', en: '2026–2027 · Fifth year · EMSI Rabat' },
  }),
  cvProject({
    id: 'kawkab-grc', category: 'grc', status: 'listed',
    title: { fr: 'Kawkab Assurance — GRC', en: 'Kawkab Assurance — GRC' },
    summary: { fr: 'Gouvernance SSI, analyse des risques cyber et conformité dans le secteur des assurances.', en: 'Information security governance, cyber risk assessment and compliance in the insurance sector.' },
    technologies: ['GRC', 'ISO 27001', 'ISO 27005', 'Risk management'],
    period: { fr: '2026–2027 · 5e année · EMSI Rabat', en: '2026–2027 · Fifth year · EMSI Rabat' },
  }),
  {
    id: 'linuxsec-lab', category: 'lab', kind: 'lab', status: 'draft',
    title: { fr: 'LinuxSec-Lab — Sécurité et durcissement Linux', en: 'LinuxSec-Lab — Linux security and hardening' },
    summary: { fr: 'Laboratoire de sécurité Linux : administration, contrôle des accès, surveillance et durcissement.', en: 'Linux security lab: administration, access control, monitoring and hardening.' },
    technologies: ['Linux', 'SSH', 'Hardening', 'Log analysis'],
    objectives: [{ fr: 'Évaluer puis améliorer les contrôles de sécurité système.', en: 'Assess and improve system security controls.' }],
    methodology: [{ fr: 'Audit des configurations, collecte de traces, supervision et remédiation.', en: 'Configuration audit, log collection, monitoring and remediation.' }],
    results: { fr: 'Travaux de laboratoire à documenter avec les captures et résultats de validation.', en: 'Lab work to be documented with screenshots and validation results.' },
    evidence: { fr: 'Projet personnel ; justificatifs détaillés à ajouter.', en: 'Personal project; detailed evidence to follow.' },
    screenshots: [], github: null,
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
