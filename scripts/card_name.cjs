/* A card may be named without the English part in brackets when only one card fits. full_name() in check_sources.py does the same. */
"use strict";

module.exports = function fullName(name, cards) {
  const fits = cards.filter(card => card.startsWith(`${name} (`));
  return !cards.includes(name) && fits.length === 1 ? fits[0] : name;
};
