/**
 * The CrydenSync ecosystem.
 *
 * Only list components that actually exist. Set `url` to null,
 * rather than a placeholder, for anything not yet public — the UI
 * will show it as "not public yet" instead of a broken or fake link.
 */

export type CrydenSyncComponent = {
  name: string;
  description: string;
  status: "Active" | "Maintained" | "Experimental" | "Planned";
  url: string | null;
  kind: "Engine" | "CLI" | "API" | "Demo App" | "Documentation";
};

export const crydenSyncComponents: CrydenSyncComponent[] = [
  {
    kind: "Engine",
    name: "CrydenSync Engine",
    description:
      "The core synchronization logic. Handles conflict resolution and state reconciliation between clients.",
    status: "Active",
    url: "https://github.com/CONFIGURE_CRYDENSYNC_GITHUB",
  },
  {
    kind: "CLI",
    name: "CrydenSync CLI",
    description:
      "Command line interface for interacting with CrydenSync from a terminal or CI environment.",
    status: "Active",
    url: "https://github.com/CONFIGURE_CRYDENSYNC_GITHUB",
  },
  {
    kind: "API",
    name: "CrydenSync API",
    description:
      "The service layer that CrydenSync clients talk to. Documented separately from the engine internals.",
    status: "Maintained",
    url: null,
  },
  {
    kind: "Demo App",
    name: "CrydenSync Demo",
    description:
      "A small reference application used to demonstrate CrydenSync in a real, working context.",
    status: "Experimental",
    url: null,
  },
  {
    kind: "Documentation",
    name: "CrydenSync Documentation",
    description: "Setup guides, API reference, and architecture notes for CrydenSync.",
    status: "Maintained",
    url: "https://CONFIGURE_CRYDENSYNC_DOCS.example",
  },
];
