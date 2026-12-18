/**
 * Thème de fiche ETU (Fighting Ravens) — reprise d'etu-sheet-theme 1.0.35.
 * Applique la classe CSS « etu-sheet-theme » aux fiches de personnage et de PNJ SWADE,
 * sans toucher aux données ni à la logique du système.
 */

function appliquerTheme(app, html) {
  const actor = app.actor ?? app.document;
  if (!actor || !["character", "npc"].includes(actor.type)) return;
  // html est un objet jQuery en V1, un HTMLElement direct en V2
  const racine = html instanceof HTMLElement ? html : html?.[0];
  if (!racine) return;
  racine.classList.add("etu-sheet-theme");
}

export function initTheme() {
  Hooks.on("renderActorSheet", appliquerTheme);
  Hooks.on("renderActorSheetV2", appliquerTheme);
}
