/** Brauzerda ham ishlatiladi: bu faylga node:fs qo‘shilmasin. */

/** To‘g‘ri apostroflarni imlo belgilariga almashtiradi. */
export const typographic = (text: string) =>
  text.replace(/([og])'/gi, "$1‘").replace(/'/g, "’");

export const shortNumber = (doc: { number: string }) =>
  typographic(doc.number.replace(/-son$/, ""));
