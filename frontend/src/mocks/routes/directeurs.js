// Routes du faux backend : directeurs de laboratoire, de CED et de pôle (données fictives).
const page = list => ({ count: list.length, next: null, previous: null, results: list });

const asObj = body => {
  if (!(body instanceof FormData)) return { ...(body || {}) };
  const o = {}; for (const [k, v] of body.entries()) o[k] = v; return o;
};

export default [
  // --- labo : sujets
  ['GET', '/api/sujetslabo/', ({ db }) => page(db.laboSujets)],
  ['POST', '/api/sujetslabo/', ({ body, db }) => {
    const o = asObj(body);
    const prof = db.professeurs.find(p => String(p.id) === String(o.professeurId)) || db.professeurs[0];
    const co = db.professeurs.find(p => String(p.id) === String(o.coDirecteurId)) || null;
    const fd = db.formations.find(f => String(f.id) === String(o.formationDoctoraleId)) || db.formations[0];
    const s = { id: db.nextId++, professeur: prof, coDirecteur: co, titre: o.titre, description: '', formationDoctorale: { ...fd, ced: { id: 1, titre: 'CED de démonstration' } }, laboratoire: { id: 1, nom: 'Laboratoire de démonstration 1' }, publier: false };
    db.laboSujets.push(s);
    return s;
  }],
  ['PUT', '/api/sujetslabo/:id/', ({ params, body, db }) => {
    const s = db.laboSujets.find(x => String(x.id) === params.id); if (s && body.titre) s.titre = body.titre; return s;
  }],
  ['DELETE', '/api/sujetslabo/:id/', ({ params, db }) => { db.laboSujets = db.laboSujets.filter(s => String(s.id) !== params.id); return null; }],
  // --- labo : commissions, professeurs, candidats
  ['GET', '/api/commission/', ({ db }) => page(db.laboCommissions)],
  ['POST', '/api/commission/', ({ body, db }) => {
    const c = {
      id: db.nextId++, dateCommission: body.dateCommission, heure: body.heure, valider: false, lieu: body.lieu, labo: body.labo,
      participants: db.professeurs.filter(p => (body.professeurs || []).includes(p.id)),
      sujets: db.laboSujets.filter(s => (body.sujets_ids || []).includes(s.id)),
    };
    db.laboCommissions.push(c); return c;
  }],
  ['PUT', '/api/commission/:id/', ({ params, body, db }) => {
    const c = db.laboCommissions.find(x => String(x.id) === params.id);
    Object.assign(c, { dateCommission: body.dateCommission, heure: body.heure, lieu: body.lieu,
      participants: db.professeurs.filter(p => (body.professeurs || []).includes(p.id)),
      sujets: db.laboSujets.filter(s => (body.sujets_ids || []).includes(s.id)) });
    return c;
  }],
  ['DELETE', '/api/commission/:id/', ({ params, db }) => { db.laboCommissions = db.laboCommissions.filter(c => String(c.id) !== params.id); return null; }],
  ['GET', '/api/labo_professeur/', ({ db }) => page(db.professeurs)],
  ['GET', '/api/labo_candidat/', ({ db }) => page(db.laboCandidats)],
  ['GET', '/api/get-sujet-candidat/:id/', ({ db }) => ({ data: db.candidatsSujet })],
  ['PUT', '/api/labo_valider_examiner/:id/', ({ params, body, db }) => {
    const c = db.candidatsSujet.find(x => String(x.examiner_id) === params.id); if (c) c.valider = body.valider; return {};
  }],
  ['POST', '/api/convoque-candidat/:id/', () => ({})],
  // --- CED
  ['GET', '/api/get-ced-sujets/', ({ db }) => page(db.laboSujets)],
  ['GET', '/api/get-ced-candidats/', ({ db }) => page(db.laboCandidats)],
  ['GET', '/api/get-ced-commissions/', ({ db }) => page(db.laboCommissions)],
  ['GET', '/api/get-ced-resultats/', ({ db }) => page(db.profExaminer)],
  // --- pôle
  ['GET', '/api/get-all-sujets/', ({ db }) => page(db.laboSujets)],
  ['GET', '/api/get-all-candidats/', ({ db }) => page(db.laboCandidats.map(c => ({ id: c.id, candidat: c.candidat, sujet: c.sujet })))],
  ['GET', '/api/get-all-commissions/', ({ db }) => page(db.laboCommissions)],
  ['GET', '/api/get-all-inscriptions/', ({ db }) => page(db.profInscrits.map(i => ({ ...i, sujet: { ...i.sujet, directeur: 'Démo Professeur 1', laboratoire: 'LABO-DEMO-1', formationDoctorale: 'Formation doctorale de démonstration 1', ced: 'CED de démonstration' } })))],
  ['PATCH', '/api/publier-sujets/', () => ({})],
  ['POST', '/api/publier-liste-attente/', () => ({})],
  ['POST', '/api/publier-liste-principale/', () => ({})],
  ['PATCH', '/api/update-canlendrier/:id/', ({ params, body, db }) => {
    const c = db.calendrier.find(x => String(x.id) === params.id); if (c) { c.dateDebut = body.dateDebut; c.dateFin = body.dateFin; } return c;
  }],
];

// --- scolarité
export const scolariteRoutes = [
  ['GET', '/api/scolarite/', ({ db }) => page(db.scolarite)],
  ['PATCH', '/api/scolarite/:id/', ({ params, body, db }) => {
    const c = db.scolarite.find(x => String(x.id) === params.id);
    if (c) { c.remarque = body.remarque; c.valider = body.valider; }
    return c;
  }],
];
