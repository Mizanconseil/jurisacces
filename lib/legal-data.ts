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
      { id: 'sources-droit-ue', title: 'Sources du droit de l\'UE', desc: 'Droit primaire, dérivé, effet direct, primauté', niveau: 'L2–L3' },
      { id: 'libertes-fondamentales', title: 'Libertés fondamentales', desc: 'Marché intérieur, libre circulation', niveau: 'L3–M1' },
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
];
