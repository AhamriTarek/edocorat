// Routes du faux backend : espace candidat (données fictives).
const page = list => ({ count: list.length, next: null, previous: null, results: list });

/** Convertit un FormData en objet simple (les fichiers deviennent un nom de fichier fictif). */
function fromBody(body) {
  if (!(body instanceof FormData)) return { ...(body || {}) };
  const o = {};
  for (const [k, v] of body.entries()) o[k] = v instanceof File ? { __file: v.name } : v;
  return o;
}

const annexeFrom = (typeAnnexe, f) => f && f.__file ? [{ typeAnnexe, titre: f.__file, pathFile: '/media/demo/' + f.__file }] : [];

export default [
  ['GET', '/api/candidat-info/', ({ db }) => db.candidat],
  ['PUT', '/api/candidat-info/', ({ body, db }) => {
    const o = fromBody(body);
    const c = db.candidat;
    for (const k of ['prenom', 'nom', 'nomCandidatAr', 'prenomCandidatAr', 'cin', 'cne', 'adresse', 'adresseAr', 'pays', 'sexe',
      'villeDeNaissance', 'villeDeNaissanceAr', 'ville', 'dateDeNaissance', 'typeDeHandiCape', 'academie', 'telCandidat',
      'situation_familiale', 'fonctionnaire']) if (o[k] !== undefined) c[k] = o[k];
    if (o.mailCandidat) c.email = o.mailCandidat;
    if (o.pathPhoto && o.pathPhoto.__file) c.pathPhoto = '/media/demo/' + o.pathPhoto.__file;
    return c;
  }],
  ['GET', '/api/get-candidat-profile/:id', ({ db }) => ({ ...db.candidat, diplomes: db.diplomes })],
  ['GET', '/api/get-base-config/', ({ db }) => db.config],
  // --- parcours
  ['GET', '/api/candidat-parcours/', ({ db }) => page(db.diplomes)],
  ['POST', '/api/candidat-parcours/', ({ body, db }) => {
    const o = fromBody(body);
    const d = {
      id: db.nextId++, intitule: o.intitule, type: o.type, dateCommission: o.dateCommission, mention: o.mention, pays: o.pays,
      etablissement: o.etablissement, specialite: o.specialite, ville: o.ville, province: o.province,
      moyen_generale: Number(o.moyen_generale),
      annexes: [...annexeFrom('diplome', o.diplomeFile), ...annexeFrom('releve', o.releveFile)],
    };
    db.diplomes.push(d);
    return d;
  }],
  ['PATCH', '/api/candidat-parcours/:id/', ({ params, body, db }) => {
    const o = fromBody(body);
    const d = db.diplomes.find(x => String(x.id) === params.id);
    for (const k of ['dateCommission', 'mention', 'pays', 'etablissement', 'specialite', 'ville', 'province']) if (o[k] !== undefined) d[k] = o[k];
    if (o.moyen_generale !== undefined) d.moyen_generale = Number(o.moyen_generale);
    const nd = annexeFrom('diplome', o.diplomeFile); const nr = annexeFrom('releve', o.releveFile);
    if (nd.length) d.annexes = [...d.annexes.filter(a => a.typeAnnexe !== 'diplome'), ...nd];
    if (nr.length) d.annexes = [...d.annexes.filter(a => a.typeAnnexe !== 'releve'), ...nr];
    return d;
  }],
  ['DELETE', '/api/candidat-parcours/:id/', ({ params, db }) => { db.diplomes = db.diplomes.filter(x => String(x.id) !== params.id); return null; }],
  // --- sujets et candidatures
  ['GET', '/api/get-published-subjects/', ({ db }) => page(db.sujets)],
  ['GET', '/api/candidat-postules/', ({ db }) => page(db.postules)],
  ['POST', '/api/candidat-postules/', ({ body, db }) => {
    const p = { id: db.nextId++, sujet: body.sujet, pathFile: undefined };
    db.postules.push({ ...p, sujet: db.sujets.find(s => s.id === body.sujet) || { id: body.sujet }, candidat: db.candidat });
    return p;
  }],
  ['DELETE', '/api/candidat-postules/:id', ({ params, db }) => { db.postules = db.postules.filter(p => String(p.id) !== params.id); return null; }],
  ['PATCH', '/api/candidat-postules/:id/', ({ params, body, db }) => {
    const o = fromBody(body); const p = db.postules.find(x => String(x.id) === params.id);
    if (p && o.pathFile && o.pathFile.__file) p.pathFile = '/media/demo/' + o.pathFile.__file;
    return p;
  }],
  // --- notifications / inscription
  ['GET', '/api/get-candidat-notifications/', ({ db }) => page(db.notifications)],
  ['POST', '/api/add-inscription/:id/', ({ params, db }) => {
    const n = db.notifications.find(x => x.type === 'RESULTAT' && String(x.sujet.id) === params.id);
    if (n) n.selected = true;
    return n || {};
  }],
];
