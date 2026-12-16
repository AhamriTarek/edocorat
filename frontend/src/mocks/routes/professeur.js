// Routes du faux backend : espace professeur (données fictives).
const page = list => ({ count: list.length, next: null, previous: null, results: list });

export default [
  ['GET', '/api/get-professeurs/', ({ db }) => page(db.professeurs)],
  ['GET', '/api/sujets/', ({ db }) => page(db.profSujets)],
  ['GET', '/api/sujets/:id/', ({ params, db }) => db.profSujets.find(s => String(s.id) === params.id)],
  ['POST', '/api/sujets/', ({ body, db }) => {
    const fd = db.formations.find(f => String(f.id) === String(body.formationDoctoraleId)) || db.formations[0];
    const co = db.professeurs.find(p => String(p.id) === String(body.coDirecteurId)) || null;
    const s = { id: db.nextId++, professeur: db.professeurs[0], coDirecteur: co, titre: body.titre, description: body.description, formationDoctorale: fd, publier: false };
    db.profSujets.push(s);
    return s;
  }],
  ['PUT', '/api/sujets/:id/', ({ params, body, db }) => {
    const s = db.profSujets.find(x => String(x.id) === params.id);
    s.titre = body.titre; s.description = body.description;
    const fd = db.formations.find(f => String(f.id) === String(body.formationDoctoraleId)); if (fd) s.formationDoctorale = fd;
    if (body.coDirecteurId !== undefined) s.coDirecteur = db.professeurs.find(p => String(p.id) === String(body.coDirecteurId)) || null;
    return s;
  }],
  ['DELETE', '/api/sujets/:id/', ({ params, db }) => { db.profSujets = db.profSujets.filter(s => String(s.id) !== params.id); return null; }],
  ['GET', '/api/participant/', ({ db }) => db.profCommissions],
  ['PATCH', '/api/examiner/:id/', ({ params, body, db }) => {
    const e = db.profExaminer.find(x => String(x.id) === params.id);
    if (e) { if (body.noteDossier !== undefined) e.noteDossier = Number(body.noteDossier); if (body.noteEntretien !== undefined) e.noteEntretien = Number(body.noteEntretien); if (body.decision !== undefined) e.decision = body.decision || null; }
    return e;
  }],
  ['POST', '/api/participant/:id/notifier/', ({ db }) => ({ notified: db.profExaminer.length })],
  ['GET', '/api/sujets/:id/pv/', async () => {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF(); doc.text('USMBA - E-doctorat : PV de demonstration (donnees fictives)', 10, 20);
    return doc.output('blob');
  }],
  ['GET', '/api/examiner/', ({ db }) => page(db.profExaminer)],
  ['GET', '/api/inscrits/', ({ db }) => page(db.profInscrits)],
  ['GET', '/api/get-professeur-candidats/', ({ db }) => page(db.profCandidats)],
];
