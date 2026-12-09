import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "admin_session";

export const ADMIN_SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

export type AdminSession = {
  issuedAt: number;
  expiresAt: number;
};

type SessionPayload = {
  iat: number;
  exp: number;
};

function sign(encodedPayload: string, secret: string): string {
  return createHmac("sha256", secret).update(encodedPayload).digest("base64url");
}

export function signSessionToken(secret: string, now = Date.now()): string {
  const payload: SessionPayload = {
    iat: now,
    exp: now + ADMIN_SESSION_DURATION_MS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString(
    "base64url",
  );
  return `${encodedPayload}.${sign(encodedPayload, secret)}`;
}

export function verifySessionToken(
  token: string,
  secret: string,
  now = Date.now(),
): AdminSession | null {
  const parts = token.split(".");
  if (parts.length !== 2) {
    return null;
  }

  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) {
    return null;
  }

  const expectedSignature = sign(encodedPayload, secret);
  const providedBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);
  if (providedBuffer.length !== expectedBuffer.length) {
    return null;
  }
  if (!timingSafeEqual(providedBuffer, expectedBuffer)) {
    return null;
  }

  let payload: unknown;
  try {
    payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    );
  } catch {
    return null;
  }

  if (typeof payload !== "object" || payload === null) {
    return null;
  }

  const { iat, exp } = payload as Partial<SessionPayload>;
  if (typeof iat !== "number" || typeof exp !== "number") {
    return null;
  }
  if (!Number.isFinite(iat) || !Number.isFinite(exp)) {
    return null;
  }
  if (exp <= now) {
    return null;
  }

  return { issuedAt: iat, expiresAt: exp };
}
