/**
 * Terminal demos shown on the CrydenSync page and project pages.
 * Every command comes from the READMEs in https://github.com/crydensync.
 * Output lines appear only where the docs show real output; nothing is invented.
 */

export type TerminalLine =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string }
  | { kind: "note"; text: string }
  | { kind: "gap" };

export type TerminalDemo = { title: string; caption: string; lines: TerminalLine[] };

export const csagDemo: TerminalDemo = {
  title: "csag: self-hosted HTTP API",
  caption: "Install, configure and call the API. Any language can do the last step.",
  lines: [
    { kind: "cmd", text: "go install github.com/crydensync/csag@latest" },
    { kind: "cmd", text: "csag env > .env" },
    { kind: "note", text: "# set DATABASE_URL (or SQLITE_PATH), JWT_SECRET, CORS_ORIGINS" },
    { kind: "cmd", text: "csag" },
    { kind: "note", text: "# migrations apply automatically on boot" },
    { kind: "gap" },
    { kind: "cmd", text: "curl -X POST http://localhost:8080/v1/login \\" },
    { kind: "cmd", text: "  -H \"Content-Type: application/json\" \\" },
    { kind: "cmd", text: "  -d '{\"email\":\"you@example.com\",\"password\":\"Pass@2026\"}'" },
    { kind: "out", text: "{\"data\": {\"access_token\": \"...\", \"refresh_token\": \"...\"}}" },
  ],
};

export const csaxDemo: TerminalDemo = {
  title: "csax: admin CLI",
  caption: "Operate a live deployment from the terminal. No SQL needed.",
  lines: [
    { kind: "cmd", text: "go install github.com/crydensync/csax@latest" },
    { kind: "cmd", text: "csax config init" },
    { kind: "gap" },
    { kind: "cmd", text: "csax users get someone@example.com" },
    { kind: "cmd", text: "csax sessions list --user someone@example.com" },
    { kind: "cmd", text: "csax sessions revoke-all --user someone@example.com" },
    { kind: "cmd", text: "csax audit tail --user someone@example.com" },
    { kind: "cmd", text: "csax support diagnose someone@example.com" },
    { kind: "note", text: "# AI commands only read and report. Any change is a separate command you run." },
    { kind: "cmd", text: "csax migrate status" },
  ],
};

/** Keyed by project slug. */
export const projectDemos: Record<string, TerminalDemo> = {
  csag: csagDemo,
  csax: csaxDemo,
};
