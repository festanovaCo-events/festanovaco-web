export const FIRST_WEDDING_MODEL_NUMBER = 1;
export const FIRST_XV_MODEL_NUMBER = 1;
export const FIRST_BIRTHDAY_MODEL_NUMBER = 1;
const MODEL_NUMBER_WIDTH = 2;

const PATHS = {
  home: "/",
  wedding: "/wedding",
  birthday: "/birthday",
  fifteen: "/15-anos",
  /** Primer origen de WEDDING_APP_URL. */
  invitationsWedding: "/invitations-wedding-model-01",
  /** Primer origen de FIFTEEN_APP_URL. */
  invitationsXv: "/invitations-xv-model-01",
  /** Primer origen de BIRTHDAY_APP_URL. */
  invitationsBirthday: "/invitations-birthday-model-01",
  /** Prefijo anterior a los modelos numerados. Sigue redirigiendo al modelo 01. */
  legacyInvitationsWedding: "/invitations-wedding",
  legacyInvitationsFifteen: "/invitations-15-anos",
  legacyInvitationsBirthday: "/invitations-birthday",
} as const;

export const SECTION_IDS = {
  howItWorks: "como-obtenerla",
  faq: "preguntas-frecuentes",
  contact: "contacto",
  weddingFeatures: "caracteristicas",
  weddingCatalog: "catalogo",
  weddingCustom: "personalizable",
  fifteenFeatures: "caracteristicas",
  fifteenCatalog: "catalogo",
  fifteenCustom: "personalizable",
  birthdayFeatures: "caracteristicas",
  birthdayCatalog: "catalogo",
  birthdayCustom: "personalizable",
} as const;

function sectionRoute(path: string, sectionId: string): string {
  return `${path}#${sectionId}`;
}

export const ROUTES = {
  ...PATHS,
  howItWorks: sectionRoute(PATHS.home, SECTION_IDS.howItWorks),
  faq: sectionRoute(PATHS.home, SECTION_IDS.faq),
  contact: sectionRoute(PATHS.home, SECTION_IDS.contact),
  weddingFeatures: sectionRoute(PATHS.wedding, SECTION_IDS.weddingFeatures),
  weddingCatalog: sectionRoute(PATHS.wedding, SECTION_IDS.weddingCatalog),
  weddingCustom: sectionRoute(PATHS.wedding, SECTION_IDS.weddingCustom),
  fifteenFeatures: sectionRoute(PATHS.fifteen, SECTION_IDS.fifteenFeatures),
  fifteenCatalog: sectionRoute(PATHS.fifteen, SECTION_IDS.fifteenCatalog),
  fifteenCustom: sectionRoute(PATHS.fifteen, SECTION_IDS.fifteenCustom),
  birthdayFeatures: sectionRoute(PATHS.birthday, SECTION_IDS.birthdayFeatures),
  birthdayCatalog: sectionRoute(PATHS.birthday, SECTION_IDS.birthdayCatalog),
  birthdayCustom: sectionRoute(PATHS.birthday, SECTION_IDS.birthdayCustom),
} as const;

export type Category = "wedding" | "birthday" | "fifteen";

/** Prefijo público de un modelo de boda: `/invitations-wedding-model-01`, `-02`, … */
export function weddingInvitationPath(modelNumber: number): string {
  if (!Number.isInteger(modelNumber) || modelNumber < FIRST_WEDDING_MODEL_NUMBER) {
    throw new Error(`Número de modelo de boda inválido: ${modelNumber}`);
  }

  const paddedModelNumber = String(modelNumber).padStart(MODEL_NUMBER_WIDTH, "0");

  return `/invitations-wedding-model-${paddedModelNumber}`;
}

export function weddingTemplatePath(templateId: string): string {
  return `${ROUTES.wedding}/${templateId}`;
}

/** Prefijo público de un modelo de quince: `/invitations-xv-model-01`, `-02`, … */
export function xvInvitationPath(modelNumber: number): string {
  if (!Number.isInteger(modelNumber) || modelNumber < FIRST_XV_MODEL_NUMBER) {
    throw new Error(`Número de modelo de quince años inválido: ${modelNumber}`);
  }

  const paddedModelNumber = String(modelNumber).padStart(MODEL_NUMBER_WIDTH, "0");
  return `/invitations-xv-model-${paddedModelNumber}`;
}

export function fifteenTemplatePath(templateId: string): string {
  return `${ROUTES.fifteen}/${templateId}`;
}

/** Prefijo público de un modelo de cumpleaños: `/invitations-birthday-model-01`, `-02`, … */
export function birthdayInvitationPath(modelNumber: number): string {
  if (
    !Number.isInteger(modelNumber) ||
    modelNumber < FIRST_BIRTHDAY_MODEL_NUMBER
  ) {
    throw new Error(`Número de modelo de cumpleaños inválido: ${modelNumber}`);
  }

  const paddedModelNumber = String(modelNumber).padStart(MODEL_NUMBER_WIDTH, "0");
  return `/invitations-birthday-model-${paddedModelNumber}`;
}

export function birthdayTemplatePath(templateId: string): string {
  return `${ROUTES.birthday}/${templateId}`;
}

export function categoryPath(category: Category): string {
  switch (category) {
    case "wedding":
      return ROUTES.wedding;
    case "birthday":
      return ROUTES.birthday;
    case "fifteen":
      return ROUTES.fifteen;
    default: {
      const _exhaustive: never = category;
      return _exhaustive;
    }
  }
}

/**
 * URL pública de una invitación de boda en el shell.
 * @param token — opcional
 * @param modelNumber — 1 → model-01, 2 → model-02 (por defecto 1)
 */
function withOptionalToken(path: string, token?: string): string {
  if (!token) {
    return path;
  }

  const params = new URLSearchParams({ token });
  return `${path}?${params.toString()}`;
}

/**
 * URL pública de una invitación de boda en el shell.
 * @param token — opcional
 * @param modelNumber — 1 → model-01, 2 → model-02 (por defecto 1)
 */
export function invitationsWeddingUrl(
  token?: string,
  modelNumber: number = FIRST_WEDDING_MODEL_NUMBER,
): string {
  return withOptionalToken(weddingInvitationPath(modelNumber), token);
}

/**
 * URL pública de una invitación de quince años en el shell.
 * @param token — opcional
 * @param modelNumber — 1 → model-01, 2 → model-02 (por defecto 1)
 */
export function invitationsXvUrl(
  token?: string,
  modelNumber: number = FIRST_XV_MODEL_NUMBER,
): string {
  return withOptionalToken(xvInvitationPath(modelNumber), token);
}

/**
 * URL pública de una invitación de cumpleaños en el shell.
 * @param token — opcional
 * @param modelNumber — 1 → model-01 (por defecto 1)
 */
export function invitationsBirthdayUrl(
  token?: string,
  modelNumber: number = FIRST_BIRTHDAY_MODEL_NUMBER,
): string {
  return withOptionalToken(birthdayInvitationPath(modelNumber), token);
}
