export interface Code {
  id: string;
  name: string;
  shortName: string;
  description: string;
  url: string;
  examAllowed: boolean;
  examNote?: string;
  category: string;
}

export interface StageOffer {
  id: string;
  title: string;
  organization: string;
  type: 'cabinet' | 'entreprise' | 'institution' | 'ong';
  city: string;
  duration: string;
  gratification: number;
  specialty: string;
  level: string;
  description: string;
  remunerated: boolean;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  background: string;
  availability: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  source: string;
  subject: string;
  difficulty: 'facile' | 'moyen' | 'difficile';
}

export const CODES: Code[] = [
  {
    id: 'LEGITEXT000006070721',
    name: 'Code civil',
    shortName: 'C. civ.',
    description: 'Droit des personnes, de la famille, des obligations et des contrats. Texte fondateur du droit privé français depuis 1804.',
    url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070721/',
    examAllowed: true,
    examNote: "Autorisé aux examens de droit civil, droit des contrats, droit de la famille. Vérifier l'édition admise par votre UFR.",
    category: 'Droit privé',
  },
  {
    id: 'LEGITEXT000006069414',
    name: 'Code pénal',
    shortName: 'C. pén.',
    description: 'Infractions et peines en droit français. Partie générale et partie spéciale (crimes, délits, contraventions).',
    url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069414/',
    examAllowed: true,
    examNote: 'Autorisé aux examens de droit pénal. Édition non annotée généralement requise.',
    category: 'Droit pénal',
  },
  {
    id: 'LEGITEXT000006070716',
    name: 'Code de procédure civile',
    shortName: 'CPC',
    description: 'Règles de procédure devant les juridictions civiles françaises. Actes de procédure, voies de recours, exécution.',
    url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070716/',
    examAllowed: true,
    examNote: 'Autorisé en procédure civile et aux oraux du CRFPA.',
    category: 'Procédure',
  },
  {
    id: 'LEGITEXT000006074096',
    name: 'Code de procédure pénale',
    shortName: 'CPP',
    description: 'Enquête, instruction, jugement et voies de recours en matière pénale. Droits des parties et des victimes.',
    url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006074096/',
    examAllowed: true,
    examNote: 'Autorisé en procédure pénale.',
    category: 'Procédure',
  },
  {
    id: 'LEGITEXT000006074228',
    name: 'Code du travail',
    shortName: 'C. trav.',
    description: 'Relations individuelles et collectives de travail, contrats de travail, santé et sécurité, négociation collective.',
    url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006074228/',
    examAllowed: true,
    examNote: 'Autorisé aux examens de droit social.',
    category: 'Droit social',
  },
  {
    id: 'LEGITEXT000005634379',
    name: 'Code de commerce',
    shortName: 'C. com.',
    description: 'Actes de commerce, commerçants, sociétés commerciales, procédures collectives, droit de la concurrence.',
    url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000005634379/',
    examAllowed: true,
    examNote: 'Autorisé aux examens de droit commercial et droit des sociétés.',
    category: 'Droit commercial',
  },
  {
    id: 'LEGITEXT000006074220',
    name: 'Code de justice administrative',
    shortName: 'CJA',
    description: 'Organisation des juridictions administratives, procédure contentieuse devant le Conseil d\'État et les tribunaux administratifs.',
    url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006074220/',
    examAllowed: true,
    examNote: 'Autorisé aux examens de droit administratif et procédure administrative.',
    category: 'Droit public',
  },
  {
    id: 'LEGITEXT000006071307',
    name: 'Code général des impôts',
    shortName: 'CGI',
    description: 'Fiscalité directe et indirecte, impôt sur le revenu, impôt sur les sociétés, TVA, droits d\'enregistrement.',
    url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006071307/',
    examAllowed: false,
    examNote: 'Rarement autorisé en examen. Vérifier auprès de votre UFR.',
    category: 'Droit fiscal',
  },
  {
    id: 'LEGITEXT000006073189',
    name: 'Code de la sécurité sociale',
    shortName: 'CSS',
    description: 'Assurances sociales, prestations familiales, accidents du travail, cotisations et contentieux de la sécurité sociale.',
    url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006073189/',
    examAllowed: true,
    examNote: 'Autorisé aux examens de droit de la protection sociale.',
    category: 'Droit social',
  },
  {
    id: 'code-urbanisme',
    name: "Code de l'urbanisme",
    shortName: 'C. urb.',
    description: "Règles d'utilisation des sols, permis de construire, documents d'urbanisme (PLU, SCOT), droit de préemption.",
    url: 'https://www.legifrance.gouv.fr/liste/code?etatTexte=VIGUEUR&query=urbanisme',
    examAllowed: false,
    examNote: "Autorisé aux examens de droit de l'urbanisme dans les masters spécialisés.",
    category: 'Droit public',
  },
  {
    id: 'LEGITEXT000006069565',
    name: 'Code de la consommation',
    shortName: 'C. conso.',
    description: 'Protection du consommateur, clauses abusives, crédit à la consommation, pratiques commerciales déloyales.',
    url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069565/',
    examAllowed: true,
    examNote: 'Autorisé aux examens de droit de la consommation.',
    category: 'Droit commercial',
  },
  {
    id: 'code-propriete-intellectuelle',
    name: 'Code de la propriété intellectuelle',
    shortName: 'CPI',
    description: 'Droit d\'auteur, droits voisins, brevets, marques, dessins et modèles, logiciels.',
    url: 'https://www.legifrance.gouv.fr/liste/code?etatTexte=VIGUEUR&query=propriete+intellectuelle',
    examAllowed: true,
    examNote: 'Autorisé aux examens de propriété intellectuelle.',
    category: 'Droit commercial',
  },
];

export const STAGES_MOCK: StageOffer[] = [
  {
    id: 'stage-1',
    title: 'Stage en droit des affaires — M1/M2',
    organization: 'Cabinet Dupont & Associés',
    type: 'cabinet',
    city: 'Paris (75008)',
    duration: '6 mois',
    gratification: 1000,
    specialty: 'Droit des affaires',
    level: 'M1 / M2',
    description: 'Travail sur les dossiers de fusions-acquisitions, rédaction d\'actes, recherches juridiques. Ambiance formative.',
    remunerated: true,
  },
  {
    id: 'stage-2',
    title: 'Stage en droit social — M1',
    organization: 'Direction juridique Renault Group',
    type: 'entreprise',
    city: 'Boulogne-Billancourt (92)',
    duration: '4 mois',
    gratification: 1200,
    specialty: 'Droit social',
    level: 'M1',
    description: 'Suivi des relations sociales, préparation des instances représentatives du personnel, veille législative.',
    remunerated: true,
  },
  {
    id: 'stage-3',
    title: 'Stage de découverte — L3 (programme Step Up)',
    organization: 'AFJE / Direction juridique FedEx',
    type: 'entreprise',
    city: 'Lyon (69)',
    duration: '2 × 1 mois',
    gratification: 650,
    specialty: 'Droit des contrats',
    level: 'L3 / M1',
    description: 'Programme dédié aux étudiants sans réseau. Deux mois rémunérés dans deux organisations différentes. Candidature simplifiée, aucune recommandation requise.',
    remunerated: true,
  },
  {
    id: 'stage-4',
    title: 'Stage au Conseil d\'État — M2',
    organization: 'Conseil d\'État',
    type: 'institution',
    city: 'Paris (75001)',
    duration: '3 mois',
    gratification: 0,
    specialty: 'Droit administratif',
    level: 'M2',
    description: 'Stage de prestige, non rémunéré. Participation aux travaux de la Section du contentieux.',
    remunerated: false,
  },
  {
    id: 'stage-5',
    title: 'Stage en droit pénal des affaires',
    organization: 'Parquet National Financier',
    type: 'institution',
    city: 'Paris (75009)',
    duration: '3 mois',
    gratification: 0,
    specialty: 'Droit pénal',
    level: 'M2',
    description: 'Stage en juridiction, non rémunéré. Participation aux auditions et à la rédaction de réquisitions.',
    remunerated: false,
  },
  {
    id: 'stage-6',
    title: 'Contrat d\'apprentissage — Juriste d\'entreprise',
    organization: 'Orange S.A.',
    type: 'entreprise',
    city: 'Paris (75015)',
    duration: '12 mois',
    gratification: 1600,
    specialty: 'Droit des technologies',
    level: 'M2',
    description: 'Contrat d\'apprentissage (rémunération selon barème légal). Suivi des contrats IT, RGPD, propriété intellectuelle.',
    remunerated: true,
  },
  {
    id: 'stage-7',
    title: 'Stage en droit de l\'environnement',
    organization: 'France Nature Environnement',
    type: 'ong',
    city: 'Paris (75010)',
    duration: '4 mois',
    gratification: 650,
    specialty: 'Droit de l\'environnement',
    level: 'M1 / M2',
    description: 'Travail sur les contentieux environnementaux, préparation de plaintes et de recours. Mission à impact.',
    remunerated: true,
  },
  {
    id: 'stage-8',
    title: 'Stage en propriété intellectuelle',
    organization: 'Cabinet Plasseraud IP',
    type: 'cabinet',
    city: 'Paris (75009)',
    duration: '6 mois',
    gratification: 900,
    specialty: 'Propriété intellectuelle',
    level: 'M1 / M2',
    description: 'Rédaction de brevets, suivi de marques, contentieux PI devant l\'INPI et les juridictions civiles.',
    remunerated: true,
  },
  {
    id: 'stage-9',
    title: 'Stage en droit civil — Tribunal judiciaire',
    organization: 'Tribunal judiciaire de Bordeaux',
    type: 'institution',
    city: 'Bordeaux (33)',
    duration: '2 mois',
    gratification: 650,
    specialty: 'Droit civil',
    level: 'L3 / M1',
    description: 'Observation des audiences civiles, assistance à la rédaction de jugements. Convention de stage avec l\'université. Gratification conforme au barème légal.',
    remunerated: true,
  },
  {
    id: 'stage-10',
    title: "Stage en droit public — Collectivité territoriale",
    organization: 'Région Réunion — Direction juridique',
    type: 'institution',
    city: 'Saint-Denis (La Réunion)',
    duration: '3 mois',
    gratification: 650,
    specialty: 'Droit administratif',
    level: 'M1 / M2',
    description: 'Stage en collectivité dans les DOM-COM. Suivi des marchés publics, contentieux administratif, rédaction de notes juridiques. Accessibilité financière facilitée pour les étudiants ultramarins.',
    remunerated: true,
  },
];

export const MENTORS_MOCK: Mentor[] = [
  {
    id: 'mentor-1',
    name: 'Fatima Belkacem',
    role: 'Avocate associée',
    specialty: 'Droit du travail',
    experience: '12 ans de barreau, ancienne étudiante boursière en droit à Toulouse',
    background: 'Issue d\'un milieu populaire, première de sa famille à faire des études de droit. Passionnée par l\'accès à la justice.',
    availability: '2 sessions / mois (visio)',
  },
  {
    id: 'mentor-2',
    name: 'Karim Meziane',
    role: 'Juriste d\'entreprise — Responsable droit social',
    specialty: 'Droit des sociétés / Droit social',
    experience: '8 ans en direction juridique, ancien doctorant, maître de conférences associé',
    background: 'Parcours universitaire en province, a rejoint Paris sans réseau. Mentor au sein du programme Step Up.',
    availability: '1 session / mois (visio ou présentiel Paris)',
  },
  {
    id: 'mentor-3',
    name: 'Sophie Renard',
    role: 'Magistrate — Tribunal judiciaire de Lyon',
    specialty: 'Droit civil / Droit de la famille',
    experience: '15 ans de magistrature, ancienne vice-présidente de chambre civile',
    background: 'Prépare aux concours de la magistrature. Accompagne les étudiants dans la compréhension des mécanismes judiciaires.',
    availability: '1 session / mois (visio uniquement)',
  },
  {
    id: 'mentor-4',
    name: 'Thierno Diallo',
    role: 'Avocat — Droit public',
    specialty: 'Droit administratif / Droit public des affaires',
    experience: 'Ancien élève de l\'ENA, avocat au Conseil d\'État et à la Cour de cassation',
    background: 'Originaire de Guinée, a fait Sciences Po et l\'ENA. Accompagne les étudiants dans la préparation aux concours de la haute fonction publique.',
    availability: '2 sessions / mois (visio)',
  },
  {
    id: 'mentor-5',
    name: 'Leïla Hamidou',
    role: 'Juriste — Direction des affaires juridiques, Conseil régional',
    specialty: 'Droit des collectivités territoriales / Marchés publics',
    experience: '10 ans en collectivité, spécialiste de la commande publique et des délégations de service public',
    background: 'Originaire de Mayotte, étudiante boursière à l\'Université de La Réunion puis master à Paris. Accompagne les étudiants ultramarins et ceux issus de zones rurales.',
    availability: '1 session / mois (visio uniquement)',
  },
  {
    id: 'mentor-6',
    name: 'Antoine Lefebvre',
    role: 'Notaire — Étude Lefebvre & Associés',
    specialty: 'Droit de la famille / Successions / Droit immobilier',
    experience: '18 ans de notariat, ancien chargé de cours à l\'Université de Lille',
    background: 'Prépare aux concours du notariat et aux masters de droit patrimonial. Sensible aux questions d\'accès aux professions réglementées pour les premiers de leur famille.',
    availability: '2 sessions / mois (visio ou présentiel Lille)',
  },
];

export interface Chapitre {
  id: string;
  title: string;
  desc: string;
  niveau: string;
}

export interface Matiere {
  id: string;
  title: string;
  color: string;
  colorLight: string;
  description: string;
  chapitres: Chapitre[];
}

export const MATIERES: Matiere[] = [
  {
    id: 'droit-civil',
    title: 'Droit civil',
    color: '#2563eb',
    colorLight: '#eff6ff',
    description: 'Obligations, contrats, responsabilité, biens, personnes et famille',
    chapitres: [
      { id: 'obligations-contractuelles', title: 'Obligations contractuelles', desc: 'Formation, effets, inexécution du contrat', niveau: 'L2–M2' },
      { id: 'responsabilite-civile', title: 'Responsabilité civile', desc: 'Responsabilité délictuelle et contractuelle', niveau: 'L2–M2' },
      { id: 'droit-des-biens', title: 'Droit des biens', desc: 'Propriété, démembrements, possession', niveau: 'L2–L3' },
      { id: 'personnes-et-famille', title: 'Personnes et famille', desc: 'Capacité, mariage, filiation, divorce', niveau: 'L1–L2' },
      { id: 'successions', title: 'Successions et libéralités', desc: 'Dévolution, réserve héréditaire, testaments', niveau: 'M1' },
      { id: 'suretes', title: 'Droit des sûretés', desc: 'Hypothèque, gage, cautionnement, garanties autonomes', niveau: 'M1–M2' },
    ],
  },
  {
    id: 'droit-penal',
    title: 'Droit pénal',
    color: '#dc2626',
    colorLight: '#fef2f2',
    description: 'Infractions, responsabilité pénale, peines',
    chapitres: [
      { id: 'general', title: 'Droit pénal général', desc: "Éléments de l'infraction, responsabilité, peines", niveau: 'L2–M2' },
      { id: 'atteintes-aux-personnes', title: 'Atteintes aux personnes', desc: 'Homicide, violences, infractions sexuelles', niveau: 'M1–M2' },
      { id: 'atteintes-aux-biens', title: 'Atteintes aux biens', desc: 'Vol, escroquerie, abus de confiance, recel', niveau: 'M1–M2' },
      { id: 'penal-des-affaires', title: 'Droit pénal des affaires', desc: 'Abus de biens sociaux, corruption, blanchiment', niveau: 'M2' },
    ],
  },
  {
    id: 'droit-administratif',
    title: 'Droit administratif',
    color: '#7c3aed',
    colorLight: '#f5f3ff',
    description: 'Actes, contrats, responsabilité et contentieux administratifs',
    chapitres: [
      { id: 'sources-et-principes', title: 'Sources et principes généraux', desc: 'Hiérarchie des normes, principes généraux du droit', niveau: 'L2' },
      { id: 'actes-administratifs', title: 'Actes administratifs unilatéraux', desc: 'Actes réglementaires, individuels, légalité', niveau: 'L2–M1' },
      { id: 'contrats-administratifs', title: 'Contrats administratifs', desc: 'Qualification, régime, marchés publics', niveau: 'M1–M2' },
      { id: 'responsabilite-administrative', title: 'Responsabilité administrative', desc: 'Faute de service, risque, sans faute', niveau: 'M1–M2' },
      { id: 'contentieux-administratif', title: 'Contentieux administratif', desc: 'Recours pour excès de pouvoir, plein contentieux', niveau: 'L3–M2' },
    ],
  },
  {
    id: 'droit-constitutionnel',
    title: 'Droit constitutionnel',
    color: '#0891b2',
    colorLight: '#ecfeff',
    description: 'Institutions de la Ve République, droits fondamentaux',
    chapitres: [
      { id: 'theorie-constitution', title: 'Théorie de la Constitution', desc: 'Pouvoir constituant, révision, hiérarchie des normes', niveau: 'L1' },
      { id: 've-republique', title: 'Institutions de la Ve République', desc: 'Président, Gouvernement, Parlement, relations', niveau: 'L1–L2' },
      { id: 'droits-fondamentaux', title: 'Droits fondamentaux', desc: 'DDHC, CEDH, contrôle de constitutionnalité', niveau: 'L1–M1' },
      { id: 'qpc', title: 'Question prioritaire de constitutionnalité', desc: 'Mécanisme, conditions, effets', niveau: 'L3–M1' },
    ],
  },
  {
    id: 'droit-commercial',
    title: 'Droit commercial',
    color: '#d97706',
    colorLight: '#fffbeb',
    description: 'Sociétés, fonds de commerce, procédures collectives',
    chapitres: [
      { id: 'actes-et-commercants', title: 'Actes de commerce et commerçants', desc: 'Qualification, statut, fonds de commerce', niveau: 'L3' },
      { id: 'societes-commerciales', title: 'Sociétés commerciales', desc: 'SARL, SAS, SA — constitution, fonctionnement', niveau: 'L3–M2' },
      { id: 'procedures-collectives', title: 'Procédures collectives', desc: 'Sauvegarde, redressement, liquidation judiciaire', niveau: 'M1–M2' },
      { id: 'instruments-paiement', title: 'Instruments de paiement', desc: 'Chèque, lettre de change, billet à ordre', niveau: 'L3–M1' },
    ],
  },
  {
    id: 'procedure-civile',
    title: 'Procédure civile',
    color: '#16a34a',
    colorLight: '#f0fdf4',
    description: "Instance, jugements et voies de recours",
    chapitres: [
      { id: 'instance', title: "L'instance civile", desc: 'Introduction, parties, preuves, procédures', niveau: 'L3–M1' },
      { id: 'jugements', title: 'Les jugements', desc: 'Formation, effets, autorité de la chose jugée', niveau: 'M1' },
      { id: 'voies-de-recours', title: 'Voies de recours', desc: 'Appel, cassation, opposition, tierce opposition', niveau: 'M1–M2' },
      { id: 'mesures-provisoires', title: 'Mesures provisoires et conservatoires', desc: 'Référés, saisies conservatoires, ordonnances sur requête', niveau: 'L3–M1' },
      { id: 'execution-forcee', title: 'Exécution forcée', desc: 'Titre exécutoire, saisies, astreinte, procédures de recouvrement', niveau: 'M1–M2' },
      { id: 'arbitrage', title: 'Arbitrage et modes alternatifs', desc: "Convention d'arbitrage, sentence, médiation, conciliation judiciaire", niveau: 'M1–M2' },
    ],
  },
  {
    id: 'droit-du-travail',
    title: 'Droit du travail',
    color: '#ea580c',
    colorLight: '#fff7ed',
    description: 'Relations individuelles et collectives de travail',
    chapitres: [
      { id: 'contrat-de-travail', title: 'Contrat de travail', desc: 'Formation, exécution, modification', niveau: 'L3–M1' },
      { id: 'rupture-du-contrat', title: 'Rupture du contrat de travail', desc: 'Licenciement, démission, rupture conventionnelle', niveau: 'M1–M2' },
      { id: 'relations-collectives', title: 'Relations collectives', desc: 'Syndicats, grève, négociation collective', niveau: 'M1–M2' },
      { id: 'sante-securite', title: 'Santé et sécurité au travail', desc: "Obligations de l'employeur, CSSCT, accident du travail, maladie professionnelle", niveau: 'L3–M1' },
      { id: 'discrimination-harcelement', title: 'Discrimination et harcèlement', desc: 'Définitions légales, charge de la preuve, sanctions civiles et pénales', niveau: 'M1–M2' },
    ],
  },
  {
    id: 'droit-ue',
    title: "Droit de l'Union européenne",
    color: '#4f46e5',
    colorLight: '#eef2ff',
    description: "Institutions, sources et droit matériel de l'Union",
    chapitres: [
      { id: 'institutions-ue', title: "Institutions de l'UE", desc: 'Commission, Conseil, Parlement, CJUE', niveau: 'L2' },
      { id: 'sources-droit-ue', title: "Sources du droit de l'UE", desc: 'Droit primaire, dérivé, effet direct, primauté', niveau: 'L2–L3' },
      { id: 'libertes-fondamentales', title: 'Libertés fondamentales', desc: 'Marché intérieur, libre circulation', niveau: 'L3–M1' },
      { id: 'droit-derive', title: 'Actes de droit dérivé', desc: 'Règlements, directives, décisions — hiérarchie, transposition, invocabilité', niveau: 'L3–M1' },
      { id: 'contentieux-ue', title: "Contentieux de l'Union européenne", desc: 'Recours en annulation, en carence, en manquement, renvoi préjudiciel', niveau: 'M1–M2' },
    ],
  },
  {
    id: 'culture-generale',
    title: 'Culture générale juridique',
    color: '#0f766e',
    colorLight: '#f0fdfa',
    description: 'Histoire, philosophie, institutions et grands enjeux contemporains — indispensable aux concours',
    chapitres: [
      { id: 'histoire-institutions', title: 'Histoire des institutions françaises', desc: 'De l\'Ancien Régime à la Ve République : ruptures et continuités', niveau: 'L1–Concours' },
      { id: 'philosophie-droit', title: 'Philosophie du droit', desc: 'Droit naturel, positivisme, herméneutique, théories de la justice', niveau: 'L3–Concours' },
      { id: 'grands-systemes-juridiques', title: 'Grands systèmes juridiques', desc: 'Civil law, common law, droit musulman, pluralisme juridique', niveau: 'L2–Concours' },
      { id: 'questions-sociales', title: 'Questions sociales contemporaines', desc: 'Inégalités, discriminations, politiques publiques, État-providence', niveau: 'Concours' },
      { id: 'europe-et-monde', title: 'Europe et ordre international', desc: 'Construction européenne, ONU, multilatéralisme, souveraineté', niveau: 'L2–Concours' },
      { id: 'numerique-et-droit', title: 'Numérique et droit', desc: 'IA, données personnelles, plateformes, régulation algorithmique', niveau: 'M1–Concours' },
    ],
  },
];

export const FLASHCARDS_MOCK: Flashcard[] = [
  {
    id: 'fc-1',
    front: 'Qu\'est-ce que la capacité juridique ? Distinguez capacité de jouissance et capacité d\'exercice.',
    back: 'La capacité juridique est l\'aptitude à être titulaire de droits et à les exercer. La capacité de jouissance est l\'aptitude à être titulaire de droits (principe, avec exceptions légales). La capacité d\'exercice est l\'aptitude à exercer soi-même ses droits (peut être limitée : mineurs, majeurs protégés).',
    source: '[Source : Art. 1145 C. civ. — Ord. n°2016-131 du 10 févr. 2016]',
    subject: 'Droit civil',
    difficulty: 'moyen',
  },
  {
    id: 'fc-2',
    front: 'Quelles sont les trois conditions de validité d\'un contrat selon le Code civil depuis 2016 ?',
    back: '1. Le consentement des parties (non vicié par erreur, dol ou violence) [Art. 1130 C. civ.] ; 2. La capacité à contracter [Art. 1145 C. civ.] ; 3. Un contenu licite et certain [Art. 1162 et 1163 C. civ.]. La cause et l\'objet ont été supprimés par l\'ordonnance du 10 février 2016.',
    source: '[Source : Art. 1128 C. civ. — Ord. n°2016-131 du 10 févr. 2016]',
    subject: 'Droit des contrats',
    difficulty: 'facile',
  },
  {
    id: 'fc-3',
    front: 'Définissez la responsabilité délictuelle et ses trois conditions d\'engagement.',
    back: 'La responsabilité délictuelle est l\'obligation de réparer le dommage causé à autrui en dehors de tout contrat. Trois conditions cumulatives : 1. Une faute (ou fait générateur légal) [Art. 1240 C. civ.] ; 2. Un dommage réparable (certain, direct, personnel) ; 3. Un lien de causalité entre la faute et le dommage.',
    source: '[Source : Art. 1240 et 1241 C. civ.]',
    subject: 'Droit de la responsabilité',
    difficulty: 'facile',
  },
  {
    id: 'fc-4',
    front: 'Qu\'est-ce que le principe de légalité des délits et des peines ? Quelle est sa valeur normative ?',
    back: 'Nullum crimen, nulla poena sine lege : on ne peut être puni que pour un comportement défini et sanctionné par la loi antérieurement aux faits. Valeur constitutionnelle [Art. 8 DDHC 1789] et conventionnelle [Art. 7 CEDH]. En droit interne : Art. 111-3 C. pén.',
    source: '[Source : Art. 111-3 C. pén. — Art. 8 DDHC — Art. 7 CEDH]',
    subject: 'Droit pénal',
    difficulty: 'moyen',
  },
  {
    id: 'fc-5',
    front: 'Qu\'est-ce que l\'excès de pouvoir ? Quels sont ses cas d\'ouverture ?',
    back: 'L\'excès de pouvoir est un vice affectant l\'acte administratif, ouvrant un recours pour annulation devant le juge administratif. Cas d\'ouverture : incompétence, vice de forme, vice de procédure, détournement de pouvoir, violation de la loi (au sens large : DGAL, erreur de droit, erreur de fait, erreur manifeste d\'appréciation).',
    source: '[Source : CE, 17 févr. 1950, Dame Lamotte — Jurisprudence constante]',
    subject: 'Droit administratif',
    difficulty: 'difficile',
  },
  {
    id: 'fc-6',
    front: 'Définissez le licenciement pour motif économique. Quelles en sont les conditions ?',
    back: 'Licenciement motivé par des difficultés économiques, des mutations technologiques, une réorganisation nécessaire à la sauvegarde de la compétitivité, ou la cessation d\'activité de l\'entreprise. Conditions : cause réelle et sérieuse [Art. L. 1233-3 C. trav.], respect de l\'ordre des licenciements, obligation de reclassement préalable.',
    source: '[Source : Art. L. 1233-3 C. trav.]',
    subject: 'Droit du travail',
    difficulty: 'moyen',
  },
  {
    id: 'fc-7',
    front: 'Qu\'est-ce que la personnalité morale ? À partir de quand est-elle acquise pour une société ?',
    back: 'La personnalité morale est l\'aptitude reconnue à un groupement à être titulaire de droits et d\'obligations (patrimoine propre, capacité d\'ester en justice, domicile). Pour les sociétés : acquisition à compter de l\'immatriculation au Registre du commerce et des sociétés [Art. L. 210-6 C. com.]. Avant immatriculation : société en formation.',
    source: '[Source : Art. L. 210-6 C. com. — Art. 1842 C. civ.]',
    subject: 'Droit des sociétés',
    difficulty: 'facile',
  },
  {
    id: 'fc-8',
    front: 'Qu\'est-ce que la hiérarchie des normes ? Citez les cinq niveaux principaux en droit français.',
    back: '1. Bloc de constitutionnalité (Constitution 1958, DDHC 1789, Préambule 1946, CDFUE, PFRLR) ; 2. Traités et accords internationaux [Art. 55 Const.] et droit de l\'UE primaire ; 3. Lois organiques ; 4. Lois ordinaires et ordonnances ratifiées ; 5. Décrets, arrêtés, circulaires. Chaque norme doit être conforme aux normes supérieures.',
    source: '[Source : Kelsen, Théorie pure du droit — Art. 55 Const. 1958 — Décision CC n°71-44 DC]',
    subject: 'Théorie du droit / Droit constitutionnel',
    difficulty: 'moyen',
  },
  {
    id: 'fc-9',
    front: 'Quels sont les éléments constitutifs de l\'infraction pénale ?',
    back: 'Trois éléments cumulatifs : 1. Élément légal : l\'infraction doit être prévue par un texte [Art. 111-3 C. pén.] ; 2. Élément matériel : un acte (commission) ou une omission (non-assistance à personne en danger) ; 3. Élément moral (intentionnel ou non selon la qualification) [Art. 121-3 C. pén.].',
    source: '[Source : Art. 111-3 et 121-3 C. pén.]',
    subject: 'Droit pénal',
    difficulty: 'facile',
  },
  {
    id: 'fc-10',
    front: 'Qu\'est-ce que la subrogation réelle ? Donnez deux exemples.',
    back: 'La subrogation réelle est le mécanisme par lequel un bien se substitue à un autre au sein d\'un même patrimoine, en héritant de son régime juridique. Exemples : 1. Indemnité d\'assurance qui se substitue au bien détruit [Art. L. 121-10 C. assur.] ; 2. Prix de vente qui se substitue à l\'immeuble vendu dans le patrimoine d\'une communauté conjugale.',
    source: '[Source : Art. L. 121-10 C. assur. — Jurisprudence Civ. 1re]',
    subject: 'Droit civil',
    difficulty: 'difficile',
  },
  {
    id: 'fc-11',
    front: 'Quelles sont les conditions de validité du licenciement pour motif personnel ? Quelle est la distinction entre motif personnel disciplinaire et non disciplinaire ?',
    back: 'Conditions : cause réelle et sérieuse [Art. L. 1232-1 C. trav.], convocation à entretien préalable, lettre de licenciement motivée, respect du délai de notification. Disciplinaire : fondé sur une faute du salarié (simple, grave, lourde). Non disciplinaire : insuffisance professionnelle, inaptitude physique. La distinction détermine les droits à indemnité de licenciement et à allocation chômage.',
    source: '[Source : Art. L. 1232-1 et s. C. trav. — Cass. soc., 29 nov. 1990]',
    subject: 'Droit du travail',
    difficulty: 'moyen',
  },
  {
    id: 'fc-12',
    front: 'Qu\'est-ce que l\'effet direct du droit de l\'Union européenne ? Distinguez effet direct vertical et horizontal.',
    back: 'L\'effet direct permet aux particuliers d\'invoquer une norme de droit de l\'UE devant une juridiction nationale. Consacré par CJCE, 5 févr. 1963, Van Gend en Loos. Effet direct vertical : invocable contre l\'État (norme s\'impose à l\'État). Effet direct horizontal : invocable entre particuliers. Les règlements ont l\'effet direct complet. Les directives n\'ont qu\'un effet direct vertical (après délai de transposition expiré) — CJCE, 4 déc. 1974, Van Duyn.',
    source: '[Source : CJCE, 5 févr. 1963, Van Gend en Loos — CJCE, 4 déc. 1974, Van Duyn]',
    subject: "Droit de l'Union européenne",
    difficulty: 'difficile',
  },
  {
    id: 'fc-13',
    front: 'Qu\'est-ce que la primauté du droit de l\'UE ? Quelle est sa portée en droit constitutionnel français ?',
    back: 'La primauté signifie que le droit de l\'UE prévaut sur toutes les normes nationales, y compris constitutionnelles — CJCE, 15 juill. 1964, Costa c/ ENEL. En droit français, le Conseil constitutionnel refuse d\'exercer un contrôle de constitutionnalité sur les lois de transposition [CC, 10 juin 2004, Loi pour la confiance dans l\'économie numérique], sauf atteinte à une identité constitutionnelle française. Le Conseil d\'État accepte la primauté tout en réservant les principes fondamentaux de l\'ordre constitutionnel — CE, 3 déc. 2001, Syndicat national de l\'industrie pharmaceutique.',
    source: '[Source : CJCE, 15 juill. 1964, Costa c/ ENEL — CC, 10 juin 2004 — CE, 3 déc. 2001]',
    subject: "Droit de l'Union européenne",
    difficulty: 'difficile',
  },
  {
    id: 'fc-14',
    front: 'Qu\'est-ce que le recours pour excès de pouvoir ? Quelle est sa différence avec le recours de plein contentieux ?',
    back: 'Le recours pour excès de pouvoir (REP) tend à l\'annulation d\'un acte administratif illégal. Il est objectif (le juge contrôle la légalité de l\'acte) et en principe ouvert à tout intéressé [CE, 17 févr. 1950, Dame Lamotte — principe général du droit]. Le recours de plein contentieux (ou recours de pleine juridiction) permet au juge de réformer, modifier ou substituer sa décision à celle de l\'administration — le juge dispose de pouvoirs plus étendus (ex. : indemnisation, recours en appréciation de légalité).',
    source: '[Source : CE, 17 févr. 1950, Dame Lamotte — Jurisprudence constante Conseil d\'État]',
    subject: 'Droit administratif',
    difficulty: 'moyen',
  },
  {
    id: 'fc-15',
    front: 'Qu\'est-ce que la DDHC de 1789 ? Quelle est sa valeur normative dans l\'ordre juridique français actuel ?',
    back: 'La Déclaration des droits de l\'Homme et du Citoyen de 1789 proclame les libertés individuelles fondamentales (art. 1 : liberté et égalité, art. 4 : liberté, art. 6 : loi, expression de la volonté générale, art. 16 : garantie des droits et séparation des pouvoirs). Valeur constitutionnelle depuis la décision CC n°71-44 DC du 16 juill. 1971 (Liberté d\'association) : le Conseil constitutionnel lui reconnaît une valeur normative en l\'intégrant au "bloc de constitutionnalité" par le biais du Préambule de 1958.',
    source: '[Source : DDHC 1789 — CC, 16 juill. 1971, Décision n°71-44 DC — Préambule Const. 1958]',
    subject: 'Droit constitutionnel',
    difficulty: 'moyen',
  },
  {
    id: 'fc-16',
    front: 'Définissez le contrat de travail. Quels sont ses trois éléments caractéristiques ?',
    back: 'Le contrat de travail est la convention par laquelle une personne (le salarié) s\'engage à fournir une prestation de travail pour le compte et sous l\'autorité d\'une autre personne (l\'employeur) moyennant une rémunération. Trois éléments cumulatifs : 1. Une prestation de travail ; 2. Une rémunération (le salaire) ; 3. Un lien de subordination juridique — critère décisif, défini par Cass. soc., 13 nov. 1996, Société générale : exécution du travail sous l\'autorité de l\'employeur qui a le pouvoir de donner des ordres, d\'en contrôler l\'exécution et d\'en sanctionner les manquements.',
    source: '[Source : Art. L. 1221-1 C. trav. — Cass. soc., 13 nov. 1996, Société générale]',
    subject: 'Droit du travail',
    difficulty: 'facile',
  },
  {
    id: 'fc-17',
    front: 'Qu\'est-ce que la SARL ? Quelles sont ses caractéristiques principales ?',
    back: 'La Société à Responsabilité Limitée (SARL) est une société commerciale de forme hybride. Caractéristiques : 1. Capital minimum : 1 € [Art. L. 223-2 C. com.] ; 2. Associés : 1 à 100 (EURL si 1 associé) ; 3. Responsabilité limitée aux apports ; 4. Gérance par un ou plusieurs gérants personnes physiques ; 5. Parts sociales librement cédibles entre associés, mais soumises à agrément pour cession à des tiers [Art. L. 223-14 C. com.] ; 6. Régime fiscal : IS de plein droit (option IR possible) ; 7. Gouvernance : AGO (décisions courantes) et AGE (modifications statutaires).',
    source: '[Source : Art. L. 223-1 et s. C. com.]',
    subject: 'Droit des sociétés',
    difficulty: 'facile',
  },
  {
    id: 'fc-18',
    front: 'Qu\'est-ce que la présomption d\'innocence ? Quelles en sont les conséquences procédurales ?',
    back: 'La présomption d\'innocence est le principe selon lequel toute personne est présumée innocente jusqu\'à ce que sa culpabilité soit établie. Valeur constitutionnelle [Art. 9 DDHC 1789] et conventionnelle [Art. 6-2 CEDH]. Conséquences procédurales : 1. La charge de la preuve pèse sur l\'accusation (Ministère public en matière pénale) ; 2. Le doute profite à l\'accusé (in dubio pro reo) ; 3. La détention provisoire est une mesure exceptionnelle [Art. 137 CPP] ; 4. Toute déclaration de culpabilité avant décision définitive engage la responsabilité civile.',
    source: '[Source : Art. 9 DDHC 1789 — Art. 6-2 CEDH — Art. 137 CPP]',
    subject: 'Droit pénal',
    difficulty: 'facile',
  },
  {
    id: 'fc-19',
    front: 'Qu\'est-ce que le principe de non-rétroactivité de la loi pénale ? Y a-t-il des exceptions ?',
    back: 'Le principe de non-rétroactivité de la loi pénale plus sévère interdit d\'appliquer une loi nouvelle aux faits commis avant son entrée en vigueur lorsqu\'elle aggrave la situation de l\'auteur [Art. 112-1 C. pén., Art. 7 CEDH]. Exception : la rétroactivité in mitius — la loi pénale plus douce s\'applique immédiatement aux infractions commises avant son entrée en vigueur et non encore définitivement jugées [Art. 112-1 al. 3 C. pén.]. Cette exception est d\'ordre public.',
    source: '[Source : Art. 112-1 C. pén. — Art. 7 CEDH]',
    subject: 'Droit pénal',
    difficulty: 'moyen',
  },
  {
    id: 'fc-20',
    front: 'Qu\'est-ce que la force obligatoire du contrat et le principe d\'intangibilité ? Quelles sont les limites ?',
    back: 'La force obligatoire du contrat (Art. 1103 C. civ.) signifie que le contrat légalement formé tient lieu de loi entre les parties. L\'intangibilité interdit en principe la révision judiciaire du contrat. Limites (depuis l\'ordonnance de 2016) : 1. La révision pour imprévision [Art. 1195 C. civ.] — nouveauté : si un changement imprévisible rend l\'exécution excessivement onéreuse, la partie peut demander la renégociation, et à défaut, le juge peut réviser ou mettre fin au contrat ; 2. La résiliation unilatérale en cas de manquement grave.',
    source: '[Source : Art. 1103 et 1195 C. civ. — Ord. n°2016-131 du 10 févr. 2016]',
    subject: 'Droit des contrats',
    difficulty: 'difficile',
  },
  {
    id: 'fc-21',
    front: 'Qu\'est-ce que la distinction entre droit public et droit privé ? Quelle est sa portée pratique en France ?',
    back: 'Le droit public régit les rapports dans lesquels une personne publique est impliquée dans l\'exercice d\'une prérogative de puissance publique (État, collectivités, établissements publics). Le droit privé régit les rapports entre personnes privées. Portée pratique : dualisme juridictionnel français — ordre judiciaire (juridictions civiles et pénales) pour le droit privé, ordre administratif (tribunaux administratifs, cours administratives d\'appel, Conseil d\'État) pour le droit public. Le Tribunal des conflits tranche les litiges de compétence entre les deux ordres.',
    source: '[Source : Loi du 24 mai 1872 — TC, 8 févr. 1873, Blanco — Const. 1958, Art. 61-1]',
    subject: 'Théorie du droit',
    difficulty: 'facile',
  },
  {
    id: 'fc-22',
    front: 'Qu\'est-ce que la réserve héréditaire ? Quel est son calcul pour un enfant unique et pour deux enfants ?',
    back: 'La réserve héréditaire est la part de la succession dont les héritiers réservataires (descendants, conjoint en l\'absence de descendants) ne peuvent être privés. Calcul [Art. 913 C. civ.] : 1 enfant → réserve = 1/2 de la succession (quotité disponible = 1/2) ; 2 enfants → réserve = 2/3 (quotité disponible = 1/3) ; 3 enfants ou plus → réserve = 3/4 (quotité disponible = 1/4). La réduction des libéralités excessives est l\'action permettant de rétablir la réserve en cas de libéralités ayant empiété sur elle.',
    source: '[Source : Art. 912 à 921 C. civ.]',
    subject: 'Droit civil',
    difficulty: 'moyen',
  },
  {
    id: 'fc-23',
    front: 'Qu\'est-ce que la procédure d\'appel en matière civile ? Quels sont les délais et les effets ?',
    back: 'L\'appel est une voie de recours ordinaire permettant de soumettre à nouveau le litige à une cour d\'appel pour obtenir la réformation ou l\'annulation du jugement. Délai : 1 mois à compter de la notification du jugement (15 jours en matière de référé) [Art. 538 CPC]. Effets : 1. Effet suspensif : suspend l\'exécution du jugement (sauf exécution provisoire) ; 2. Effet dévolutif : la cour d\'appel connaît à nouveau l\'intégralité du litige dans les limites de l\'appel formé [Art. 561 CPC] ; 3. Principe de l\'estoppel (prohibition de se contredire) depuis Cass. ass. plén., 27 févr. 2009.',
    source: '[Source : Art. 538 et 561 CPC — Cass. ass. plén., 27 févr. 2009]',
    subject: 'Procédure civile',
    difficulty: 'moyen',
  },
  {
    id: 'fc-24',
    front: 'Qu\'est-ce que l\'abus de biens sociaux ? Quels en sont les éléments constitutifs ?',
    back: 'L\'abus de biens sociaux (ABS) est un délit prévu à l\'Art. L. 241-3 (SARL) et L. 242-6 (SA) C. com. punissant le dirigeant qui fait des biens ou du crédit de la société un usage qu\'il sait contraire aux intérêts de celle-ci, à des fins personnelles ou pour favoriser une autre société dans laquelle il est intéressé. Éléments constitutifs : 1. Qualité de dirigeant (gérant, président, directeur général) ; 2. Usage de biens, crédit, pouvoirs ou voix ; 3. Contrariété à l\'intérêt social (conscience de la contrariété) ; 4. Fin personnelle directe ou indirecte. Peine : 5 ans d\'emprisonnement et 375 000 € d\'amende.',
    source: '[Source : Art. L. 241-3 et L. 242-6 C. com. — Cass. crim., 27 oct. 1997]',
    subject: 'Droit pénal des affaires',
    difficulty: 'difficile',
  },
  {
    id: 'fc-25',
    front: 'Qu\'est-ce que le principe de la légalité des délits et des peines en matière administrative ? Comment s\'applique-t-il aux sanctions administratives ?',
    back: 'Le principe de légalité des délits et peines, à valeur constitutionnelle [Art. 8 DDHC 1789], s\'étend aux sanctions administratives : toute sanction infligée par une autorité administrative doit être prévue par la loi ou le règlement, avec un fondement légal précis. Le Conseil constitutionnel a consacré ce principe aux sanctions administratives à partir de CC, 17 janv. 1989 (Conseil supérieur de l\'audiovisuel). Corollaires : proportionnalité de la sanction, caractère non automatique, droit au contradictoire [principe CEDH, Art. 6].',
    source: '[Source : Art. 8 DDHC 1789 — CC, 17 janv. 1989 — Art. 6 CEDH]',
    subject: 'Droit administratif',
    difficulty: 'difficile',
  },
];
