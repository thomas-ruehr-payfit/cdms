export interface TableRow {
  id: string;
  key: string;
  value: string;
  unit?: string;
  legalStartDate?: string;
  payfitStartMonth?: string;
  pendingChange?: PendingChange;
}

export interface DataTable {
  id: string;
  name: string;
  category: string;
  rows: TableRow[];
}

export interface PendingChange {
  id: string;
  tableId: string;
  tableName: string;
  rowId: string;
  key: string;
  currentValue: string;
  proposedValue: string;
  proposedBy: string;
  date: string;
  note: string;
  status: 'pending' | 'approved' | 'rejected';
}

export const tables: DataTable[] = [
  {
    id: 't1',
    name: 'Grille Salaires — Cat. A',
    category: 'Conventionnel',
    rows: [
      { id: 'r1', key: 'SMIC horaire', value: '11.52', unit: '€/h', legalStartDate: '1 Jan 2026', payfitStartMonth: 'Mar 2026', pendingChange: { id: 'p1', tableId: 't1', tableName: 'Grille Salaires — Cat. A', rowId: 'r1', key: 'SMIC horaire', currentValue: '11.52', proposedValue: '11.65', proposedBy: 'Alice Martin', date: '18 Mar 2026', note: 'Mise à jour légale Q1 2026', status: 'pending' } },
      { id: 'r2', key: 'SMIC mensuel', value: '1 747,20', unit: '€/mois', legalStartDate: '1 Jan 2026', payfitStartMonth: 'Mar 2026' },
      { id: 'r3', key: 'Salaire min. Cat. A', value: '1 900,00', unit: '€/mois', legalStartDate: '1 Jan 2025', payfitStartMonth: 'Jan 2025' },
      { id: 'r4', key: 'Salaire min. Cat. A+', value: '2 200,00', unit: '€/mois', legalStartDate: '1 Jan 2025', payfitStartMonth: 'Jan 2025' },
      { id: 'r5', key: 'Indemnité de repas', value: '9.40', unit: '€/jour', legalStartDate: '1 Sep 2023', payfitStartMonth: 'Sep 2023' },
    ],
  },
  {
    id: 't2',
    name: 'Grille Salaires — Cat. B',
    category: 'Conventionnel',
    rows: [
      { id: 'r6', key: 'Salaire min. Cat. B', value: '2 400,00', unit: '€/mois', legalStartDate: '1 Jan 2025', payfitStartMonth: 'Jan 2025' },
      { id: 'r7', key: 'Salaire min. Cat. B+', value: '2 750,00', unit: '€/mois', legalStartDate: '1 Jan 2025', payfitStartMonth: 'Jan 2025' },
      { id: 'r8', key: 'Prime ancienneté 3 ans', value: '3', unit: '%', legalStartDate: '1 Jan 2020', payfitStartMonth: 'Jan 2020' },
      { id: 'r9', key: 'Prime ancienneté 6 ans', value: '6', unit: '%', legalStartDate: '1 Jan 2020', payfitStartMonth: 'Jan 2020' },
      { id: 'r10', key: 'Indemnité de repas', value: '9.40', unit: '€/jour', legalStartDate: '1 Sep 2023', payfitStartMonth: 'Sep 2023' },
    ],
  },
  {
    id: 't3',
    name: 'Cotisations Salariales',
    category: 'Légal',
    rows: [
      { id: 'r11', key: 'Plafond SS mensuel', value: '3 864,00', unit: '€', legalStartDate: '1 Jan 2026', payfitStartMonth: 'Feb 2026', pendingChange: { id: 'p2', tableId: 't3', tableName: 'Cotisations Salariales', rowId: 'r11', key: 'Plafond SS mensuel', currentValue: '3 864,00', proposedValue: '3 925,00', proposedBy: 'Bob Dupont', date: '15 Mar 2026', note: 'Revalorisation annuelle plafond SS', status: 'pending' } },
      { id: 'r12', key: 'Taux maladie salarié', value: '0.40', unit: '%', legalStartDate: '1 Jan 2024', payfitStartMonth: 'Jan 2024' },
      { id: 'r13', key: 'Taux retraite tranche 1', value: '6.90', unit: '%', legalStartDate: '1 Jan 2024', payfitStartMonth: 'Jan 2024' },
      { id: 'r14', key: 'Taux retraite tranche 2', value: '8.10', unit: '%', legalStartDate: '1 Jan 2024', payfitStartMonth: 'Jan 2024' },
      { id: 'r15', key: 'Taux chômage', value: '0.00', unit: '%', legalStartDate: '1 Jan 2018', payfitStartMonth: 'Jan 2018' },
    ],
  },
  {
    id: 't4',
    name: 'Cotisations Patronales',
    category: 'Légal',
    rows: [
      { id: 'r16', key: 'Taux maladie patronal', value: '7.00', unit: '%', legalStartDate: '1 Jan 2024', payfitStartMonth: 'Jan 2024' },
      { id: 'r17', key: 'Taux AT/MP', value: '2.22', unit: '%', legalStartDate: '1 Jan 2026', payfitStartMonth: 'Feb 2026', pendingChange: { id: 'p3', tableId: 't4', tableName: 'Cotisations Patronales', rowId: 'r17', key: 'Taux AT/MP', currentValue: '2.22', proposedValue: '2.35', proposedBy: 'Alice Martin', date: '12 Mar 2026', note: 'Révision taux accident du travail', status: 'pending' } },
      { id: 'r18', key: 'Taux retraite patronal', value: '8.55', unit: '%', legalStartDate: '1 Jan 2024', payfitStartMonth: 'Jan 2024' },
      { id: 'r19', key: 'Taux allocations fam.', value: '3.45', unit: '%', legalStartDate: '1 Jan 2024', payfitStartMonth: 'Jan 2024' },
      { id: 'r20', key: 'Contribution solidarité', value: '0.30', unit: '%', legalStartDate: '1 Jan 2013', payfitStartMonth: 'Jan 2013' },
    ],
  },
  {
    id: 't5',
    name: 'Congés Payés',
    category: 'Légal',
    rows: [
      { id: 'r21', key: 'Jours CP annuels', value: '25', unit: 'jours' },
      { id: 'r22', key: 'Jours RTT annuels', value: '12', unit: 'jours' },
      { id: 'r23', key: 'Indemnité CP (taux)', value: '10', unit: '%' },
      { id: 'r24', key: 'Maintien salaire CP', value: '100', unit: '%' },
      { id: 'r25', key: 'Délai de carence arrêt', value: '3', unit: 'jours' },
    ],
  },
  {
    id: 't6',
    name: 'Frais Professionnels',
    category: 'Conventionnel',
    rows: [
      { id: 'r26', key: 'Indemnité km voiture', value: '0.502', unit: '€/km', legalStartDate: '1 Jan 2026', payfitStartMonth: 'Apr 2026', pendingChange: { id: 'p4', tableId: 't6', tableName: 'Frais Professionnels', rowId: 'r26', key: 'Indemnité km voiture', currentValue: '0.502', proposedValue: '0.523', proposedBy: 'Carol Petit', date: '10 Mar 2026', note: 'Barème fiscal mis à jour', status: 'pending' } },
      { id: 'r27', key: 'Indemnité km moto', value: '0.315', unit: '€/km', legalStartDate: '1 Jan 2026', payfitStartMonth: 'Apr 2026' },
      { id: 'r28', key: 'Ticket restaurant valeur', value: '11.38', unit: '€', legalStartDate: '1 Sep 2023', payfitStartMonth: 'Sep 2023' },
      { id: 'r29', key: 'Part patronale TR', value: '60', unit: '%', legalStartDate: '1 Jan 2022', payfitStartMonth: 'Jan 2022' },
      { id: 'r30', key: 'Forfait télétravail', value: '2.60', unit: '€/jour', legalStartDate: '1 Jan 2023', payfitStartMonth: 'Jan 2023' },
    ],
  },
  {
    id: 't7',
    name: 'Primes & Gratifications',
    category: 'Conventionnel',
    rows: [
      { id: 'r31', key: 'Prime 13e mois', value: '1', unit: 'mois' },
      { id: 'r32', key: 'Prime vacances', value: '830', unit: '€' },
      { id: 'r33', key: 'Prime de résultats max', value: '15', unit: '%' },
      { id: 'r34', key: 'Intéressement plafonné', value: '32 994', unit: '€/an' },
      { id: 'r35', key: 'Participation seuil', value: '0', unit: '%' },
    ],
  },
  {
    id: 't8',
    name: 'Mutuelle & Prévoyance',
    category: 'Conventionnel',
    rows: [
      { id: 'r36', key: 'Cotisation mutuelle sal.', value: '25.00', unit: '€/mois' },
      { id: 'r37', key: 'Cotisation mutuelle pat.', value: '50.00', unit: '€/mois' },
      { id: 'r38', key: 'Prévoyance incapacité', value: '0.80', unit: '%' },
      { id: 'r39', key: 'Prévoyance décès', value: '0.20', unit: '%' },
      { id: 'r40', key: 'Garantie maintien sal.', value: '90', unit: '%' },
    ],
  },
  {
    id: 't9',
    name: 'Temps de Travail',
    category: 'Légal',
    rows: [
      { id: 'r41', key: 'Durée hebdo légale', value: '35', unit: 'h' },
      { id: 'r42', key: 'Majoration heures sup.', value: '25', unit: '%' },
      { id: 'r43', key: 'Majoration HS au-delà 8', value: '50', unit: '%' },
      { id: 'r44', key: 'Contingent annuel HS', value: '220', unit: 'h' },
      { id: 'r45', key: 'Forfait cadre jours/an', value: '218', unit: 'jours' },
    ],
  },
  {
    id: 't10',
    name: 'Exonérations & Allègements',
    category: 'Légal',
    rows: [
      { id: 'r46', key: 'Allègement Fillon seuil', value: '1.6', unit: 'x SMIC' },
      { id: 'r47', key: 'Taux max allègement', value: '28.35', unit: '%' },
      { id: 'r48', key: 'Réduction PEPA plafond', value: '3 000', unit: '€' },
      { id: 'r49', key: 'Franchise cotisations', value: '5', unit: '%' },
      { id: 'r50', key: 'ZFU exonération durée', value: '5', unit: 'ans' },
    ],
  },
];

export const pendingChanges: PendingChange[] = [
  tables[0].rows[0].pendingChange!,
  tables[2].rows[0].pendingChange!,
  tables[3].rows[1].pendingChange!,
  tables[5].rows[0].pendingChange!,
  {
    id: 'p5',
    tableId: 't7',
    tableName: 'Primes & Gratifications',
    rowId: 'r32',
    key: 'Prime vacances',
    currentValue: '830',
    proposedValue: '880',
    proposedBy: 'Bob Dupont',
    date: '05 Mar 2026',
    note: 'Revalorisation accord NAO 2026',
    status: 'approved',
  },
  {
    id: 'p6',
    tableId: 't9',
    tableName: 'Temps de Travail',
    rowId: 'r42',
    key: 'Majoration heures sup.',
    currentValue: '25',
    proposedValue: '30',
    proposedBy: 'Carol Petit',
    date: '02 Mar 2026',
    note: 'Accord de branche — augmentation taux',
    status: 'approved',
  },
  {
    id: 'p7',
    tableId: 't8',
    tableName: 'Mutuelle & Prévoyance',
    rowId: 'r36',
    key: 'Cotisation mutuelle sal.',
    currentValue: '28.00',
    proposedValue: '25.00',
    proposedBy: 'Alice Martin',
    date: '28 Feb 2026',
    note: 'Renégociation contrat mutuelle',
    status: 'approved',
  },
  {
    id: 'p8',
    tableId: 't10',
    tableName: 'Exonérations & Allègements',
    rowId: 'r48',
    key: 'Réduction PEPA plafond',
    currentValue: '2 000',
    proposedValue: '3 000',
    proposedBy: 'Bob Dupont',
    date: '20 Feb 2026',
    note: 'Dispositif reconduit avec plafond élargi',
    status: 'rejected',
  },
  {
    id: 'p9',
    tableId: 't5',
    tableName: 'Congés Payés',
    rowId: 'r22',
    key: 'Jours RTT annuels',
    currentValue: '10',
    proposedValue: '12',
    proposedBy: 'Carol Petit',
    date: '15 Feb 2026',
    note: 'Accord d\'entreprise signé le 14/02',
    status: 'rejected',
  },
];
