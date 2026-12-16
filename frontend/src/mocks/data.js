// Données initiales du mode démo. Tout est fictif.

/** Utilisateurs fictifs par rôle (réponse de get-user-info / verify-is-prof / login_scolarite). */
export const DEMO_USERS = {
  candidat: { nom: 'Démo', prenom: 'Candidat', email: 'candidat.demo@example.com', groups: ['candidat'] },
  professeur: { nom: 'Démo', prenom: 'Professeur', email: 'professeur.demo@example.com', groups: ['professeur'] },
  // Le guard Angular de /labo (labo-routing) vérifie le groupe directeur_pole : le directeur de labo
  // de démonstration possède donc aussi ce groupe pour pouvoir ouvrir son espace.
  directeur_labo: { nom: 'Démo', prenom: 'Directeur Labo', email: 'directeur.labo.demo@example.com', groups: ['professeur', 'directeur_labo', 'directeur_pole'] },
  directeur_ced: { nom: 'Démo', prenom: 'Directeur CED', email: 'directeur.ced.demo@example.com', groups: ['professeur', 'directeur_ced'] },
  directeur_pole: { nom: 'Démo', prenom: 'Directeur Pôle', email: 'directeur.pole.demo@example.com', groups: ['professeur', 'directeur_pole'] },
  scolarite: { nom: 'Démo', prenom: 'Scolarité', email: 'scolarite.demo@example.com', groups: ['directeur_scolarite'] },
};

export function initialData() {
  return {
    calendrier: [
      { id: 1, action: 'Proposition des sujets (démonstration)', dateDebut: '2026-01-05', dateFin: '2026-01-30', pour: 'PROFESSEUR' },
      { id: 2, action: 'Commissions de sélection (démonstration)', dateDebut: '2026-03-02', dateFin: '2026-03-20', pour: 'PROFESSEUR' },
      { id: 3, action: 'Candidatures en ligne (démonstration)', dateDebut: '2026-02-01', dateFin: '2026-02-28', pour: 'PROF_ET_CANDIDAT' },
      { id: 4, action: 'Publication des résultats (démonstration)', dateDebut: '2026-04-01', dateFin: '2026-04-10', pour: 'PROF_ET_CANDIDAT' },
    ],
    formations: [1, 2, 3].map(i => ({
      id: i,
      ced: 1,
      etablissement: 1,
      axeDeRecherche: `Axe de recherche de démonstration ${i}`,
      pathImage: '',
      titre: `Formation doctorale de démonstration ${i}`,
      initiale: `FDD${i}`,
      dateAccreditation: '2025-09-01',
    })),
    laboratoires: [1, 2, 3].map(i => ({
      idLaboratoire: i,
      idEtablissement: 'ETAB-DEMO',
      idCED: 1,
      initialLabo: `LABO-DEMO-${i}`,
      nomLaboratoire: `Laboratoire de démonstration ${i}`,
      description: `Description fictive du laboratoire de démonstration ${i}`,
      pathImage: '',
      idProfesseur: i,
    })),
    candidat: {
      id: 1, cne: 'DEMO000001', pays: 'Morocco', nom: 'Démo', prenom: 'Candidat', email: 'candidat.demo@example.com',
      cin: 'DEMO01', nomCandidatAr: '', prenomCandidatAr: '', adresse: 'Adresse fictive 1', adresseAr: '', sexe: 'm',
      villeDeNaissance: 'Fès', villeDeNaissanceAr: '', ville: 'Fès', dateDeNaissance: '1995-05-05', typeDeHandiCape: 'aucune',
      academie: 'Académie fictive', telCandidat: '0600000000', pathCv: undefined, pathPhoto: undefined, etatDossier: 0,
      situation_familiale: 'celebataire', fonctionnaire: 'non',
    },
    config: {
      max_sujet_postuler: 3,
      date_debut_postuler_sujet_candidat: '2026/01/01',
      date_fin_postuler_sujet_candidat: '2099/12/31',
      date_debut_modifier_sujet_prof: '2026/01/01',
      date_fin_modifier_sujet_prof: '2099/12/31',
    },
    diplomes: [],
    sujets: [1, 2, 3, 4, 5, 6].map(i => ({
      id: i,
      professeur: { id: i, nom: 'Démo', prenom: 'Professeur ' + i },
      coDirecteur: null,
      titre: 'Sujet de démonstration ' + i,
      description: 'Description fictive du sujet de démonstration ' + i,
      formationDoctorale: { id: (i % 3) + 1, ced: { id: 1, titre: 'CED de démonstration' }, etablissement: 1, axeDeRecherche: 'Axe fictif', pathImage: '', titre: 'Formation doctorale de démonstration ' + ((i % 3) + 1), initiale: 'FDD' + ((i % 3) + 1), dateAccreditation: '2025-09-01' },
      publier: true,
    })),
    postules: [],
    notifications: [
      { id: 1, type: 'COMMISSION', commission: { id: 1, dateCommission: '2026-03-10', heure: '10:00', valider: true, lieu: 'Salle fictive 1', labo: 1, participants: [], sujets: [] }, sujet: { id: 1, titre: 'Sujet de démonstration 1' } },
      { id: 2, type: 'RESULTAT', commission: { id: 1, dateCommission: '2026-03-10', heure: '10:00', valider: true, lieu: 'Salle fictive 1', labo: 1, participants: [], sujets: [] }, sujet: { id: 2, titre: 'Sujet de démonstration 2' }, selected: false },
    ],
    professeurs: [1, 2, 3, 4].map(i => ({ id: i, nom: 'Démo', prenom: 'Professeur ' + i })),
    profSujets: [1, 2, 3].map(i => ({
      id: 200 + i,
      professeur: { id: 1, nom: 'Démo', prenom: 'Professeur 1' },
      coDirecteur: i === 2 ? { id: 2, nom: 'Démo', prenom: 'Professeur 2' } : null,
      titre: 'Sujet de démonstration ' + i,
      description: 'Description fictive du sujet de démonstration ' + i,
      formationDoctorale: { id: i, ced: 1, etablissement: 1, axeDeRecherche: 'Axe fictif', pathImage: '', titre: 'Formation doctorale de démonstration ' + i, initiale: 'FDD' + i, dateAccreditation: '2025-09-01' },
      publier: true,
    })),
    profCommissions: [1, 2].map(i => ({
      id: i, dateCommission: '2026-03-1' + i, heure: '1' + i + ':00', valider: true, lieu: 'Salle fictive ' + i, labo: 1,
      participants: [{ id: 1, nom: 'Démo', prenom: 'Professeur 1' }, { id: 2, nom: 'Démo', prenom: 'Professeur 2' }], sujets: [],
    })),
    profExaminer: [1, 2, 3].map(i => ({
      id: i, sujet: { id: i, titre: 'Sujet de démonstration ' + i }, cne: 'DEMO00000' + i, noteDossier: 10 + i, noteEntretien: 12 + i,
      decision: i === 1 ? 'Liste principale' : i === 2 ? "Liste d'attente" : 'Rejeter', commission: 1, publier: true,
      candidat: { id: i, cne: 'DEMO00000' + i, nom: 'Démo', prenom: 'Candidat ' + i },
    })),
    profInscrits: [1, 2].map(i => ({
      id: i, candidat: { id: i, cne: 'DEMO00000' + i, nom: 'Démo', prenom: 'Candidat ' + i }, sujet: { id: i, titre: 'Sujet de démonstration ' + i },
      dateDiposeDossier: '2026-04-0' + i, remarque: '', valider: i === 1, pathFile: '/media/demo/dossier' + i + '.pdf',
    })),
    profCandidats: [1, 2, 3].map(i => ({
      id: i, pathFile: i === 1 ? '/media/demo/projet.pdf' : undefined,
      sujet: { id: 200 + i, titre: 'Sujet de démonstration ' + i },
      candidat: { id: i, cne: 'DEMO00000' + i, nom: 'Démo', prenom: 'Candidat ' + i },
    })),
    laboSujets: [1, 2, 3].map(i => ({
      id: 300 + i,
      professeur: { id: i, nom: 'Démo', prenom: 'Professeur ' + i },
      coDirecteur: i === 3 ? { id: 1, nom: 'Démo', prenom: 'Professeur 1' } : null,
      titre: 'Sujet de démonstration ' + i,
      description: 'Description fictive du sujet de démonstration ' + i,
      formationDoctorale: { id: i, ced: { id: 1, titre: 'CED de démonstration' }, etablissement: 1, axeDeRecherche: 'Axe fictif', pathImage: '', titre: 'Formation doctorale de démonstration ' + i, initiale: 'FDD' + i, dateAccreditation: '2025-09-01' },
      laboratoire: { id: 1, nom: 'Laboratoire de démonstration 1' },
      publier: false,
    })),
    laboCommissions: [1, 2].map(i => ({
      id: 400 + i, dateCommission: '2026-03-1' + i, heure: '1' + i + ':00', valider: true, lieu: 'Salle fictive ' + i, labo: 1,
      participants: [{ id: 1, nom: 'Démo', prenom: 'Professeur 1' }, { id: 2, nom: 'Démo', prenom: 'Professeur 2' }],
      sujets: [{ id: 301, titre: 'Sujet de démonstration 1' }],
    })),
    laboCandidats: [1, 2, 3].map(i => ({
      id: i, candidat: { id: i, cne: 'DEMO00000' + i, nom: 'Démo', prenom: 'Candidat ' + i },
      sujet: { id: 300 + i, titre: 'Sujet de démonstration ' + i, professeur: { id: i, nom: 'Démo', prenom: 'Professeur ' + i }, coDirecteur: '', formationDoctorale: 'Formation doctorale de démonstration ' + i, laboratoire: 'LABO-DEMO-1', ced: 'CED de démonstration' },
    })),
    candidatsSujet: [1, 2, 3].map(i => ({ examiner_id: i, candidat: { id: i, cne: 'DEMO00000' + i, nom: 'Démo', prenom: 'Candidat ' + i }, valider: i === 1 })),
    scolarite: [1, 2, 3].map(i => ({
      id: 500 + i, pathFile: '/media/demo/dossier' + i + '.pdf', dateDiposeDossier: '2026-04-0' + i, remarque: i === 1 ? 'dossier complet (démo)' : '', valider: i === 1,
      sujet: { id: 300 + i, titre: 'Sujet de démonstration ' + i, formationDoctorale: 'Formation doctorale de démonstration ' + i, ced: 'CED de démonstration', laboratoire: 'LABO-DEMO-1' },
      candidat: { id: i, cne: 'DEMO00000' + i, nom: 'Démo', prenom: 'Candidat ' + i, photo: '/media/demo/photo' + i + '.png' },
    })),
    nextId: 100,
    pays: ['Morocco', 'Algeria', 'Tunisia', 'Mauritania', 'Senegal', 'France', 'Spain', 'Belgium', 'Canada'],
  };
}
