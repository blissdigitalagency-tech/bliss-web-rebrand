// The Tracking Checker's scan, answered at /tools/tracking-checker/api/scan.
// The engine and its tests live in /tracking-checker (see tracking-checker/README.md).
export { GET, POST } from "../../../../../../tracking-checker/api/scan.mjs";

// One check stops itself after 25 seconds; this is the hard stop on top of that
export const maxDuration = 60;
