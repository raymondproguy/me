/**
 * Entries for "The Journey" section.
 * Short, honest notes. Not a highlight reel.
 */

export type JourneyEntry = {
  title: string;
  body: string;
  tag: "Failure" | "Lesson" | "Change of mind" | "In progress";
};

export const journeyEntries: JourneyEntry[] = [
  {
    tag: "Failure",
    title: "The first version of CrydenSync's sync engine",
    body: "The original implementation assumed the network would basically behave. It didn't. I rewrote the core sync logic around partial failure instead of treating it as an edge case, which should have been the design from the start.",
  },
  {
    tag: "Lesson",
    title: "Deploying before I understood my own infrastructure",
    body: "I shipped an early project to production without really understanding how the hosting environment handled restarts. It went down over a weekend and I found out from an error, not a dashboard. I read a lot more documentation after that.",
  },
  {
    tag: "Change of mind",
    title: "Abstraction earlier than the project needs it",
    body: "I used to reach for interfaces and configuration layers before a project had earned them. Now I wait until the second or third time I actually need the flexibility, not the first time I imagine I might.",
  },
  {
    tag: "Lesson",
    title: "What maintaining open source actually costs",
    body: "Writing the code was never the hard part of CrydenSync. Answering issues, keeping documentation honest, and deciding what not to build has taken more time than any single feature.",
  },
  {
    tag: "In progress",
    title: "Getting comfortable shipping imperfect software",
    body: "I still default to holding things back until they feel finished. Most of what I've learned from actually shipping came from the versions that weren't finished yet.",
  },
];
