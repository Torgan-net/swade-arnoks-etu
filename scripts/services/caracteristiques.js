/**
 * Caractéristiques additionnelles SWADE nécessaires aux macros ETU.
 * 1. Monde : les champs manquants (Filière(s), Bonus d'études, Activité ES Semestre, Prof. (Semestre), Batterie) sont créés après confirmation du MJ ;
 *    un champ de mauvais type est seulement signalé.
 * 2. Fiches des PJ : les champs de personnage manquants sont ajoutés (après confirmation).
 *    Les objets (batterie) ne sont pas touchés : seul le MJ sait lesquels sont électroniques ;
 *    le champ « Batterie » est disponible dans leur fiche une fois créé dans le monde.
 */
import { examinerMonde, completerMonde, examinerFiche } from "../rules/caracteristiques.js";

const SETTING = ["swade", "settingFields"];
const TITRE = "SWADE Arnok's ETU";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export async function verifierCaracteristiques({ quiet = false } = {}) {
  if (!game.user.isGM) return ui.notifications.warn("Caractéristiques additionnelles : réservé au MJ.");
  const monde = await verifierMonde();
  if (monde === null) return false;
  return verifierFiches({ quiet, monde });
}

/** @returns {Promise<boolean|null>} true si le monde est complet ; null si on s'arrête ; false si un champ est incompatible. */
async function verifierMonde() {
  const fields = game.settings.get(...SETTING) ?? {};
  const { manquants, incompatibles } = examinerMonde(fields);
  if (incompatibles.length) {
    ui.notifications.warn(`SAE : caractéristiques additionnelles SWADE à vérifier : ${incompatibles.join(" ")}`, { permanent: true });
  }
  if (!manquants.length) return !incompatibles.length;

  const liste = manquants.map((m) => `<li>${esc(m.champ.label)} (clé <code>${esc(m.cle)}</code>, ${m.cible === "actor" ? "personnage" : "objet"}, ${esc(m.champ.dtype)})</li>`).join("");
  const ok = await foundry.applications.api.DialogV2.confirm({
    window: { title: TITRE },
    content: `<p>Les macros ETU utilisent des caractéristiques additionnelles absentes des réglages du système SWADE :</p>
      <ul>${liste}</ul><p>Les créer maintenant ? Les autres caractéristiques ne sont pas modifiées.</p>`,
    rejectClose: false
  });
  if (!ok) {
    ui.notifications.warn("SAE : caractéristiques non créées. Relancer la vérification : SAE.verifier()");
    return null;
  }
  await game.settings.set(...SETTING, completerMonde(foundry.utils.deepClone(fields), manquants));
  ui.notifications.info(`SAE : ${manquants.length} caractéristique(s) additionnelle(s) créée(s) dans les réglages SWADE.`);
  return !incompatibles.length;
}

async function verifierFiches({ quiet, monde }) {
  const examens = game.actors
    .filter((a) => a.type === "character" && a.hasPlayerOwner)
    .map((actor) => ({ actor, r: examinerFiche("actor", actor.system?.additionalStats) }))
    .filter((x) => x.r);
  if (!examens.length) {
    if (!quiet && monde) ui.notifications.info("SAE : caractéristiques additionnelles en place, fiches des PJ à jour.");
    return monde;
  }
  const liste = examens.map((x) => `<li><strong>${esc(x.actor.name)}</strong> : ${esc(x.r.raisons.join(", "))}</li>`).join("");
  const ok = await foundry.applications.api.DialogV2.confirm({
    window: { title: TITRE },
    position: { width: 560 },
    content: `<p>Chaque fiche garde sa propre copie des caractéristiques additionnelles. Ces fiches de PJ n'ont pas les champs des macros ETU :</p>
      <ul style="max-height:260px;overflow:auto">${liste}</ul><p>Les ajouter ? Aucune autre donnée n'est modifiée.</p>`,
    rejectClose: false
  });
  if (!ok) {
    ui.notifications.warn("SAE : fiches non mises à jour. Relancer la vérification : SAE.verifier()");
    return false;
  }
  await Actor.updateDocuments(examens.map((x) => ({ _id: x.actor.id, ...x.r.changes })));
  ui.notifications.info(`SAE : caractéristiques ajoutées sur ${examens.length} fiche(s).`);
  return monde;
}
