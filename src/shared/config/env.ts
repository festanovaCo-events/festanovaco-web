import {
  FIRST_BIRTHDAY_MODEL_NUMBER,
  FIRST_WEDDING_MODEL_NUMBER,
  FIRST_XV_MODEL_NUMBER,
  birthdayInvitationPath,
  invitationsBirthdayUrl,
  invitationsWeddingUrl,
  invitationsXvUrl,
  weddingInvitationPath,
  xvInvitationPath,
} from "./routes";
import { createInvitationRewrites, type InvitationRewrite } from "./rewrites";

function normalizeOrigin(raw: string): string {
  const trimmed = raw.trim().replace(/\/$/, "");
  if (!trimmed) {
    return "";
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

function readOrigins(raw: string | undefined): string[] {
  const source = raw?.trim() ?? "";

  return source
    .split(",")
    .map(normalizeOrigin)
    .filter((origin) => origin.length > 0);
}

/** Orígenes del SPA de bodas (uno o varios, separados por coma en WEDDING_APP_URL). */
export function getWeddingAppUrls(): string[] {
  return readOrigins(process.env.WEDDING_APP_URL);
}

/** Orígenes del SPA de quince (uno o varios, separados por coma en FIFTEEN_APP_URL). */
export function getFifteenAppUrls(): string[] {
  return readOrigins(process.env.FIFTEEN_APP_URL);
}

/** Orígenes del SPA de cumpleaños (uno o varios, separados por coma en BIRTHDAY_APP_URL). */
export function getBirthdayAppUrls(): string[] {
  return readOrigins(process.env.BIRTHDAY_APP_URL);
}

/**
 * Pares ruta canónica ↔ origen de deploy.
 * Orden en WEDDING_APP_URL: índice 0 → model-01, 1 → model-02, …
 */
export function getWeddingInvitationTargets(): Array<{
  modelNumber: number;
  path: string;
  origin: string;
}> {
  return invitationTargets(
    getWeddingAppUrls(),
    FIRST_WEDDING_MODEL_NUMBER,
    weddingInvitationPath,
  );
}

/**
 * Pares ruta canónica ↔ origen de deploy de quince.
 * Orden en FIFTEEN_APP_URL: índice 0 → model-01, 1 → model-02, …
 */
export function getFifteenInvitationTargets(): Array<{
  modelNumber: number;
  path: string;
  origin: string;
}> {
  return invitationTargets(
    getFifteenAppUrls(),
    FIRST_XV_MODEL_NUMBER,
    xvInvitationPath,
  );
}

/**
 * Pares ruta canónica ↔ origen de deploy de cumpleaños.
 * Orden en BIRTHDAY_APP_URL: índice 0 → model-01, 1 → model-02, …
 */
export function getBirthdayInvitationTargets(): Array<{
  modelNumber: number;
  path: string;
  origin: string;
}> {
  return invitationTargets(
    getBirthdayAppUrls(),
    FIRST_BIRTHDAY_MODEL_NUMBER,
    birthdayInvitationPath,
  );
}

function invitationTargets(
  origins: string[],
  firstModelNumber: number,
  pathForModel: (modelNumber: number) => string,
): Array<{ modelNumber: number; path: string; origin: string }> {
  return origins.map((origin, index) => {
    const modelNumber = index + firstModelNumber;
    return {
      modelNumber,
      path: pathForModel(modelNumber),
      origin,
    };
  });
}

/** Rewrites de Vercel/Next para bodas, quince y cumpleaños. */
export function createConfiguredInvitationRewrites(): InvitationRewrite[] {
  return [
    ...createWeddingInvitationRewrites(),
    ...createFifteenInvitationRewrites(),
    ...createBirthdayInvitationRewrites(),
  ];
}

/** Rewrites de Vercel/Next para todos los modelos listados en WEDDING_APP_URL. */
export function createWeddingInvitationRewrites(): InvitationRewrite[] {
  return rewritesForTargets(getWeddingInvitationTargets());
}

/** Rewrites de Vercel/Next para todos los modelos listados en FIFTEEN_APP_URL. */
export function createFifteenInvitationRewrites(): InvitationRewrite[] {
  return rewritesForTargets(getFifteenInvitationTargets());
}

/** Rewrites de Vercel/Next para todos los modelos listados en BIRTHDAY_APP_URL. */
export function createBirthdayInvitationRewrites(): InvitationRewrite[] {
  return rewritesForTargets(getBirthdayInvitationTargets());
}

function rewritesForTargets(
  targets: Array<{ path: string; origin: string }>,
): InvitationRewrite[] {
  return targets.flatMap(({ path, origin }) =>
    createInvitationRewrites({
      sourcePrefix: path,
      destinationOrigin: origin,
    }),
  );
}

/**
 * Hrefs de demo por modelo: siempre rutas del shell
 * (`/invitations-wedding-model-01`, `-02`, …).
 */
export function getWeddingDemoHrefs(token?: string): string[] {
  const resolvedToken = token ?? getWeddingDemoToken();

  return getWeddingInvitationTargets().map(({ modelNumber }) =>
    invitationsWeddingUrl(resolvedToken, modelNumber)
  );
}

export function getWeddingDemoToken(): string | undefined {
  return readToken(process.env.WEDDING_DEMO_TOKEN);
}

/**
 * Hrefs de demo por modelo de quince: siempre rutas del shell
 * (`/invitations-xv-model-01`, `-02`, …).
 */
export function getFifteenDemoHrefs(token?: string): string[] {
  const resolvedToken = token ?? getFifteenDemoToken();

  return getFifteenInvitationTargets().map(({ modelNumber }) =>
    invitationsXvUrl(resolvedToken, modelNumber),
  );
}

export function getFifteenDemoToken(): string | undefined {
  return readToken(process.env.FIFTEEN_DEMO_TOKEN);
}

/**
 * Hrefs de demo por modelo de cumpleaños: siempre rutas del shell
 * (`/invitations-birthday-model-01`, `-02`, …).
 */
export function getBirthdayDemoHrefs(token?: string): string[] {
  const resolvedToken = token ?? getBirthdayDemoToken();

  return getBirthdayInvitationTargets().map(({ modelNumber }) =>
    invitationsBirthdayUrl(resolvedToken, modelNumber),
  );
}

export function getBirthdayDemoToken(): string | undefined {
  return readToken(process.env.BIRTHDAY_DEMO_TOKEN);
}

function readToken(raw: string | undefined): string | undefined {
  const token = raw?.trim();
  return token ? token : undefined;
}
