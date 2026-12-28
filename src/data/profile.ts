import type { Certification, SkillCategory, TimelineItem, Training } from './types.ts'

/**
 * Source unique des informations personnelles.
 * Remplacer les valeurs null uniquement par des liens et fichiers réels.
 * Les centres d'intérêt ci-dessous ne constituent pas des niveaux de maîtrise.
 */
export const profile = {
  name: 'Adam ELOUARDI',
  firstName: 'Adam',
  lastName: 'ELOUARDI',
  internshipYear: '2027',
  schoolShort: 'EMSI',
  educationLevel: { fr: '5e année', en: 'Year 5' },
  campus: 'Rabat',
  educationLabel: { fr: 'Cycle ingénieur', en: 'Engineering' },
  discipline: { fr: 'Cybersécurité & infrastructures réseaux', en: 'Cybersecurity & network infrastructure' },
  heroDescription: {
    fr: 'Étudiant ingénieur en 5e année à l\'EMSI Rabat, spécialisé en cybersécurité et infrastructures réseaux. Je développe des laboratoires SOC, de détection par IA, de sécurité Linux et de durcissement Cloud. Disponible pour un PFE dès février 2027 (4 à 6 mois).',
    en: 'Fifth-year cybersecurity and network infrastructure engineering student at EMSI Rabat. I build practical SOC, AI-based detection, Linux security and cloud hardening labs. Seeking a 4–6 month final-year internship from February 2027.',
  },
  role: {
    fr: 'Étudiant ingénieur en cybersécurité',
    en: 'Cybersecurity Engineering Student',
  },
  availability: {
    fr: 'À la recherche d’un stage PFE 2027',
    en: 'Available for PFE from February 2027 · 4–6 months',
  },
  bio: {
    fr: 'Étudiant en 5e année à l\'EMSI Rabat, mes stages chez SEPRET et DXC Technology m\'ont permis de travailler sur le durcissement applicatif, le contrôle d\'accès et Linux.\n\nEn cinquième année, je développe CyberSentinel-AI (détection et réponse SOC simulée), SOC Audit 360 (Wazuh), Advanced Cloud Penetration Testing (projet individuel n°10) et mon PFA finalisé d’audit et de durcissement Docker/Kubernetes. Je travaille aussi sur la cryptanalyse du générateur de Geffe, l’audit SMARTCITY et la GRC Kawkab Assurance. Mon PFA précédent portait sur le DevSecOps et le durcissement d\'une application Django. Je recherche un PFE dès février 2027 (4 à 6 mois) en cybersécurité, SOC / Blue Team, sécurité des infrastructures ou DevSecOps.',
    en: 'As a fifth-year engineering student at EMSI Rabat, my internships at SEPRET and DXC Technology involved application hardening, access control and Linux.\n\nMy fifth-year projects include CyberSentinel-AI (detection and simulated SOC response), SOC Audit 360 (Wazuh), Advanced Cloud Penetration Testing (individual project no. 10) and my completed Docker/Kubernetes security PFA. My work also covers Geffe generator cryptanalysis, SMARTCITY auditing and Kawkab Assurance GRC. My previous year-end project focused on DevSecOps and hardening a Django application. I am seeking a 4–6 month final-year internship from February 2027 in cybersecurity, SOC / Blue Team, infrastructure security or DevSecOps.',
  },
  contactLead: {
    fr: 'Un PFE pour contribuer à la sécurité de vos applications et infrastructures.',
    en: 'A final-year internship contributing to the security of your applications and infrastructure.',
  },
  contactDescription: {
    fr: 'Je recherche un stage PFE en cybersécurité dès février 2027 (4 à 6 mois). Échangeons sur vos besoins en sécurité applicative, SOC, défense réseau ou DevSecOps, et sur la manière dont mes expériences et projets peuvent y contribuer.',
    en: 'I am seeking a 4–6 month cybersecurity final-year internship from February 2027. Let’s discuss your needs in application security, SOC, network defense or DevSecOps, and how my experience and projects could contribute.',
  },
  email: 'adamelouardi000@gmail.com' as string | null,
  github: 'https://github.com/adamelouardi000-dot' as string | null,
  linkedin: 'https://www.linkedin.com/in/adam-elouardi-007936375/' as string | null,
  cv: '/assets/adam-elouardi-cv.pdf' as string | null,
  photo: '/assets/adam-elouardi-portrait.jpg' as string | null,
  siteUrl: 'https://adamelouardi000-dot.github.io/portfolio/',
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'offensive',
    title: { fr: 'Offensive Security', en: 'Offensive Security' },
    description: {
      fr: 'Comprendre les vulnérabilités et les approches d’audit autorisé.',
      en: 'Understanding vulnerabilities and approaches to authorized security assessments.',
    },
    topics: ['Cloud Pentesting', 'AWS IAM', 'Prowler', 'ScoutSuite', 'CloudGoat', 'Nmap', 'Burp Suite', 'Metasploit', 'SQLi / XSS', 'API security'],
    basis: 'cv',
    evidence: { fr: 'CV : tests d’intrusion, SQLi, XSS et sécurité des API ; pratique à détailler.', en: 'CV: penetration testing, SQLi, XSS and API security; practical evidence to expand.' },
  },
  {
    id: 'defensive',
    title: { fr: 'Defensive Security', en: 'Defensive Security' },
    description: {
      fr: 'Explorer la détection, la surveillance et la réponse aux incidents.',
      en: 'Exploring detection, monitoring, and incident response.',
    },
    topics: ['Wazuh', 'SIEM', 'SOC / Blue Team', 'SOAR', 'MITRE ATT&CK', 'Incident triage', 'Hardening', 'RBAC'],
    basis: 'project',
    evidence: { fr: 'Projets CyberSentinel-AI et SOC Audit 360 : détection, corrélation, triage et réponse simulée.', en: 'CyberSentinel-AI and SOC Audit 360: detection, correlation, triage and simulated response.' },
  },
  {
    id: 'grc',
    title: { fr: 'Risk Management & GRC', en: 'Risk Management & GRC' },
    description: {
      fr: 'Relier les enjeux techniques à la gouvernance et à l’analyse des risques.',
      en: 'Connecting technical challenges with governance and risk analysis.',
    },
    topics: ['GRC', 'ISO 27001', 'ISO 27005', 'Risk Analysis', 'Governance', 'Compliance'],
    basis: 'cv',
    evidence: { fr: 'CV : simulation Kasbah de Crise, analyse des risques et gestion de crise.', en: 'CV: Kasbah de Crise simulation, risk analysis and crisis management.' },
  },
  {
    id: 'network',
    title: { fr: 'Network Security', en: 'Network Security' },
    description: {
      fr: 'S’intéresser aux protocoles et à la protection des échanges réseau.',
      en: 'Investigating protocols and the protection of network communications.',
    },
    topics: ['TCP/IP', 'SSL / TLS', 'VPN', 'Linux / SSH'],
    basis: 'cv',
    evidence: { fr: 'CV : projets de VPN, supervision et administration Linux ; stage DXC Technology.', en: 'CV: VPN, monitoring and Linux administration projects; DXC Technology internship.' },
  },
  {
    id: 'cryptography',
    title: { fr: 'Cryptography', en: 'Cryptography' },
    description: {
      fr: 'Comprendre les mécanismes cryptographiques et leurs limites.',
      en: 'Understanding cryptographic mechanisms and their limitations.',
    },
    topics: ['LFSR', 'Geffe', 'AES', 'RSA', 'Correlation analysis', 'Exhaustive search'],
    basis: 'project',
    evidence: { fr: 'Rapport Geffe : 48 825 cas expérimentaux, recherche exhaustive et corrélation.', en: 'Geffe report: 48,825 experimental cases, exhaustive search and correlation.' },
  },
  {
    id: 'cloud',
    title: { fr: 'Cloud & DevSecOps', en: 'Cloud & DevSecOps' },
    description: {
      fr: 'Sécuriser progressivement une chaîne de conteneurisation et ses contrôles.',
      en: 'Incrementally securing a containerization chain and its security checks.',
    },
    topics: ['AWS', 'IAM', 'Docker', 'Kubernetes', 'Kind', 'RBAC', 'NetworkPolicy', 'Trivy', 'SBOM', 'Falco', 'Wazuh', 'GitHub Actions'],
    basis: 'project',
    evidence: { fr: 'Rapport PFA 2026–2027 : audit CIS, durcissement Kubernetes, segmentation, analyse Trivy et supervision Falco/Wazuh.', en: '2026–2027 PFA report: CIS audits, Kubernetes hardening, segmentation, Trivy scans and Falco/Wazuh monitoring.' },
  },
  {
    id: 'ai-cyber',
    title: { fr: 'IA & cybersécurité', en: 'AI & cybersecurity' },
    description: { fr: 'Détection des menaces et évaluation des modèles.', en: 'Threat detection and model evaluation.' },
    topics: ['Random Forest', 'Isolation Forest', 'MLP', 'PyTorch', 'Adversarial ML', 'Q-learning'],
    basis: 'project',
    evidence: { fr: 'CyberSentinel-AI : comparaison de quatre modèles et validation sur 900 flux Red Team.', en: 'CyberSentinel-AI: four-model comparison and evaluation on 900 Red Team flows.' },
  },
  {
    id: 'forensics',
    title: { fr: 'Digital Forensics', en: 'Digital Forensics' },
    description: { fr: 'Collecte, préservation et analyse de traces numériques.', en: 'Collection, preservation and analysis of digital evidence.' },
    topics: ['Digital investigation', 'Evidence preservation', 'Trace analysis'],
    basis: 'cv',
    evidence: { fr: 'Compétences déclarées au CV.', en: 'Skills listed in the CV.' },
  },
  {
    id: 'programming',
    title: { fr: 'Programming & Scripting', en: 'Programming & Scripting' },
    description: {
      fr: 'Développement applicatif et scripts au service des systèmes et de la sécurité.',
      en: 'Application development and scripting supporting systems and security work.',
    },
    topics: ['Python', 'Bash', 'JavaScript', 'Java', 'C/C++', 'SQL', 'PHP', 'React', 'Django', 'SQLite', 'MongoDB', 'Firebase'],
    basis: 'cv',
    evidence: { fr: 'Langages et frameworks déclarés au CV ; Python/Django documentés dans le PFA.', en: 'Languages and frameworks listed in the CV; Python/Django documented in the PFA.' },
  },
  {
    id: 'tools',
    title: { fr: 'Security Tools', en: 'Security Tools' },
    description: {
      fr: 'Choisir des contrôles complémentaires et conserver leurs résultats.',
      en: 'Selecting complementary security checks and recording their results.',
    },
    topics: ['Trivy', 'pip-audit', 'Bandit', 'Gitleaks', 'Wireshark', 'Nmap'],
    basis: 'project',
    evidence: { fr: 'PFA : Trivy, pip-audit, Bandit et Gitleaks. Wireshark et Nmap sont déclarés au CV.', en: 'PFA: Trivy, pip-audit, Bandit and Gitleaks. Wireshark and Nmap are listed in the CV.' },
  },
]

export const timeline: TimelineItem[] = [
  {
    id: 'emsi',
    kind: 'education',
    period: { fr: '2024–2027 · 5e année en cours', en: '2024–2027 · Currently in year 5' },
    title: { fr: 'Cycle ingénieur · Informatique, cybersécurité & infrastructures réseaux', en: 'Engineering degree program · Computing, cybersecurity & network infrastructure' },
    organization: 'École Marocaine des Sciences de l’Ingénieur — EMSI Rabat',
    description: {
      fr: 'Spécialité Cybersécurité et Infrastructures Réseaux. Le PFA 2025–2026 porte sur la sécurisation d’une chaîne de conteneurisation Django/Docker.',
      en: 'Specializing in Cybersecurity and Network Infrastructure. The 2025–2026 PFA focuses on securing a Django/Docker containerization chain.',
    },
  },
  {
    id: 'sepret',
    kind: 'experience',
    period: { fr: 'Été 2026 · 8 semaines · Rabat', en: 'Summer 2026 · 8 weeks · Rabat' },
    title: { fr: 'Stage cybersécurité / DevSecOps', en: 'Cybersecurity / DevSecOps internship' },
    organization: 'SEPRET',
    description: {
      fr: 'Selon le CV : audit et durcissement d’une application aéronautique React ; Firebase Authentication, RBAC Admin/Pilote et règles Firestore ; Docker, Nginx et Trivy.',
      en: 'As described in the CV: assessment and hardening of a React aviation application; Firebase Authentication, Admin/Pilot RBAC and Firestore rules; Docker, Nginx and Trivy.',
    },
  },
  {
    id: 'dxc', kind: 'experience',
    period: { fr: 'Été 2025 · 6 semaines · Hybride', en: 'Summer 2025 · 6 weeks · Hybrid' },
    title: { fr: 'Stage DevOps', en: 'DevOps internship' },
    organization: 'DXC Technology',
    description: { fr: 'Selon le CV : administration et sécurisation Linux, SSH, Apache et gestion des accès ; évaluation des vulnérabilités Web ; automatisation avec Git et pipelines CI/CD.', en: 'As described in the CV: Linux administration and hardening, SSH, Apache and access management; web vulnerability assessment; automation using Git and CI/CD pipelines.' },
  },
  {
    id: 'prepa', kind: 'education',
    period: { fr: '2022–2024', en: '2022–2024' },
    title: { fr: 'Classes préparatoires intégrées', en: 'Integrated preparatory program' },
    organization: 'EMSI Rabat',
    description: { fr: 'Formation préparatoire précédant le cycle ingénieur, indiquée dans le CV.', en: 'Preparatory education preceding the engineering degree program, as listed in the CV.' },
  },
  {
    id: 'events',
    kind: 'event',
    period: { fr: 'Date à préciser', en: 'Date to be added' },
    title: { fr: 'Kasbah de Crise · simulation cyber', en: 'Kasbah de Crise · cyber crisis simulation' },
    organization: 'EMSI · CyberSup Paris',
    description: {
      fr: 'Simulation et formation mentionnées au CV : analyse des risques, impacts et réponse à une crise cyber. Date, rôle personnel et justificatif restent à préciser.',
      en: 'Simulation and training listed in the CV: risk analysis, impact assessment and cyber crisis response. Date, individual role and supporting material remain to be added.',
    },
    placeholder: true,
  },
]

/** Titres vérifiés dans le compte Coursera, ou document nominatif fourni. */
export const certifications: Certification[] = [
  {
    id: 'oci-architect-associate-2026',
    name: 'Oracle Cloud Infrastructure Certified Architect Associate',
    issuer: 'Oracle University',
    kind: 'certification',
    edition: '2026',
    date: '2026-09-03',
    logo: '/assets/oracle-oci-architect-associate-2026.jpg',
    evidenceUrl: '/assets/oracle-architect-associate-certificate.png',
    note: {
      fr: 'Certificat nominatif fourni, daté du 3 septembre 2026. Lien de vérification auprès de l’organisme non fourni.',
      en: 'Named certificate supplied, dated September 3, 2026. Issuer verification link not provided.',
    },
  },
  {
    id: 'risk-management-cyber-security', name: 'Risk Management for Cyber Security Managers',
    issuer: 'Packt · Coursera', kind: 'certification', date: '2026-12',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/verify/DRS0F6CGGZSU',
    note: { fr: 'Certificat de cours : gestion des risques cyber, gouvernance et évaluation des risques.', en: 'Course certificate: cyber risk management, governance and risk assessment.' },
  },
  {
    id: 'unix-workbench', name: 'The Unix Workbench',
    issuer: 'Johns Hopkins University · Coursera', kind: 'certification', date: '2024-12',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/verify/989NFLGDPWN1',
    note: { fr: 'Certificat de cours : environnement Unix, shell et automatisation, en lien avec Linux et DevSecOps.', en: 'Course certificate: Unix environment, shell and automation, relevant to Linux and DevSecOps.' },
  },
  {
    id: 'python-data-ai-ibm', name: 'Python for Data Science & AI: Hands-On Development',
    issuer: 'IBM · Coursera', kind: 'certification', date: '2026-04',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/verify/KOTB1SRNZTME',
    note: { fr: 'Certificat de cours : Python, manipulation de données et IA, en lien avec CyberSentinel-AI.', en: 'Course certificate: Python, data handling and AI, relevant to CyberSentinel-AI.' },
  },
  {
    id: 'agile-project-management-google', name: 'Agile Project Management',
    issuer: 'Google · Coursera', kind: 'certification', date: '2026-04',
    verificationUrl: 'https://www.coursera.org/account/accomplishments/verify/UYLJ8YXM7DIU',
    note: { fr: 'Certificat de cours : méthodes agiles, planification et collaboration dans les projets techniques.', en: 'Course certificate: agile methods, planning and collaboration in technical projects.' },
  },
]

/** Formations déclarées, avec un justificatif à compléter. */
export const trainings: Training[] = [
  { id: 'kasbah-crisis-training', name: 'Kasbah de Crise — Gestion de crise cyber', issuer: 'EMSI · CyberSup Paris', note: { fr: 'Exercice de gestion de crise cyber. Attestation déclarée par son titulaire ; document original et date de délivrance à ajouter.', en: 'Cyber crisis management exercise. Credential reported by its holder; original document and issue date to be added.' } },
  { id: 'oci-security', name: 'Oracle Cloud Infrastructure (OCI) Security', issuer: 'Oracle', note: { fr: 'Mention au CV. Intitulé exact du parcours, date et justificatif à ajouter.', en: 'Listed in the CV. Exact course title, date and supporting credential to be added.' } },
]
