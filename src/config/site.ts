/**
 * Configuration éditoriale centrale du site HBT.
 * ------------------------------------------------
 * Fichier pensé pour être modifié par une personne non informaticienne :
 * voir docs/GUIDE_EDITION.md.
 */
export const site = {
  /** Domaine définitif — À CONFIRMER avant mise en ligne (utilisé pour le SEO / hreflang). */
  url: 'https://www.example.com',

  /** Langue par défaut. */
  defaultLang: 'fr' as const,

  brand: {
    /**
     * Logo officiel : déposez le fichier dans public/images/ puis indiquez
     * son chemin ici (ex. '/images/logo-officiel.svg').
     * Tant que la valeur vaut null, le logo provisoire vectoriel est affiché.
     */
    logoUrl: null as string | null,
    logoDarkUrl: null as string | null,
  },

  publication: {
    /**
     * Afficher les informations « à vérifier avant publication ».
     * Passez à false pour masquer automatiquement tous les contenus non confirmés.
     */
    showUnverified: true,
    /** Afficher les pastilles de statut éditorial (utile en relecture / devant un jury). */
    showReviewBadges: true,
  },

  /** Vidéo officielle future : URL d'un fichier hébergé localement (public/videos/...). */
  officialVideoUrl: null as string | null,

  /**
   * Coordonnées officielles — laissez null tant qu'elles ne sont pas confirmées.
   * Aucune coordonnée n'est inventée.
   */
  contact: {
    email: null as string | null,
    whatsapp: null as string | null,
    linkedin: null as string | null,
  },
};

export type ContentStatus = 'confirmed' | 'toVerify' | 'inDevelopment' | 'demo';
