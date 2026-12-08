/**
 * One JSON line per event, so hosting log viewers (e.g. Hostinger's runtime logs) can read it.
 * For mail errors only the error code and the server's reply are kept — never credentials.
 */
import { smtpSummary } from "./mail";

export function logError(message: string, e: unknown) {
  const err = e as { code?: string; command?: string; responseCode?: number; response?: string; message?: string };
  console.error(
    JSON.stringify({
      timestamp: new Date().toISOString(),
      level: "ERROR",
      message: `${message}: ${[err?.code, err?.command, err?.responseCode, err?.response || err?.message].filter(Boolean).join(" | ")} [${smtpSummary()}]`,
    })
  );
}
