// Helper de liens conscient du `base` Astro (ex: /portfolio-cxl/).
// BASE_URL peut ressortir avec ou sans slash final selon la config : on normalise.
const raw = import.meta.env.BASE_URL;
const base = raw.endsWith("/") ? raw : `${raw}/`;

/** Construit une URL interne préfixée par le base. url("projets/terril/"), url("#contact"), url() pour l'accueil. */
export const url = (path = ""): string => `${base}${path.replace(/^\//, "")}`;
