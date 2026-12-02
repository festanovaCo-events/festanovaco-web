import {
  FIRST_WEDDING_MODEL_NUMBER,
  FIRST_XV_MODEL_NUMBER,
  invitationsWeddingUrl,
  invitationsXvUrl,
  ROUTES,
  weddingInvitationPath,
  xvInvitationPath,
} from "./routes";
import { createInvitationRewrites, type InvitationRewrite } from "./rewrites";

const DEFAULT_WEDDING_APP_ORIGIN = "http://localhost:4200";
const DEFAULT_FIFTEEN_APP_ORIGIN = "https://xv-invitations-m01.festanovaco.com";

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

function readOrigins(raw: string | undefined, fallback: string): string[] {
  return (raw ?? fallback)
    .split(",")
    .map(normalizeOrigin)
    .filter((origin) => origin.length > 0);
}

/** Orígenes del SPA de bodas (uno o varios, separados por coma en WEDDING_APP_URL). */
export function getWeddingAppUrls(): string[] {
  return readOrigins(process.env.WEDDING_APP_URL, DEFAULT_WEDDING_APP_ORIGIN);
}

/** Orígenes del SPA de quince (uno o varios, separados por coma en FIFTEEN_APP_URL). */
export function getFifteenAppUrls(): string[] {
  return readOrigins(process.env.FIFTEEN_APP_URL, DEFAULT_FIFTEEN_APP_ORIGIN);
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

/** Rewrite opcional: si el origen está vacío, la ruta se queda en Next. */
function createInvitationRewritesFromEnv(
  rawOrigin: string | undefined,
  sourcePrefix: string,
): InvitationRewrite[] {
  const origin = normalizeOrigin(rawOrigin ?? "");
  if (!origin) {
    return [];
  }

  return createInvitationRewrites({
    sourcePrefix,
    destinationOrigin: origin,
  });
}

const optionalInvitationOrigins: Array<{
  rawOrigin: string | undefined;
  sourcePrefix: string;
}> = [
  {
    rawOrigin: process.env.BIRTHDAY_APP_URL,
    sourcePrefix: ROUTES.invitationsBirthday,
  },
];

/** Rewrites de Vercel/Next para bodas, quince y las categorías con origen configurado. */
export function createConfiguredInvitationRewrites(): InvitationRewrite[] {
  return [
    ...createWeddingInvitationRewrites(),
    ...createFifteenInvitationRewrites(),
    ...optionalInvitationOrigins.flatMap(({ rawOrigin, sourcePrefix }) =>
      createInvitationRewritesFromEnv(rawOrigin, sourcePrefix),
    ),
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

function readToken(raw: string | undefined): string | undefined {
  const token = raw?.trim();
  return token ? token : undefined;
}
