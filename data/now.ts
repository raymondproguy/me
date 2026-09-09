/**
 * Content for the /now page.
 * Edit this file whenever what Raymond is doing changes.
 * Keep `updatedAt` current so visitors know the page isn't stale.
 */

export const nowPage = {
  updatedAt: "2026-09-08",
  building: [
    {
      title: "CrydenSync",
      detail:
        "Working through the next set of changes to the engine and CLI, and trying to keep the documentation from falling behind the code.",
    },
  ],
  learning: [
    {
      title: "Distributed system failure modes",
      detail:
        "Reading and experimenting to understand how CrydenSync should behave when a sync fails halfway through, not just when it succeeds.",
    },
  ],
  exploring: [
    {
      title: "Smaller, single purpose developer tools",
      detail:
        "Interested in tools that do one thing and stay out of the way, as a reaction to how complex some of my own projects have become.",
    },
  ],
  writingAbout: [
    {
      title: "What CrydenSync has taught me about maintaining open source",
      detail:
        "Turning a year of maintainer notes into something more structured for the writing section.",
    },
  ],
} as const;
