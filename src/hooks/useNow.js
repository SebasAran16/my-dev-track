import { useSyncExternalStore } from "react";
import { parseDay } from "@/lib/date";

// Set in next.config.js, so server and client agree on the first render.
const buildDate = parseDay(process.env.BUILD_DATE);
let clientDate;

const subscribe = () => () => {};
const getSnapshot = () => (clientDate ??= new Date());
const getServerSnapshot = () => buildDate;

/** The build date while hydrating, the visitor's date right after. */
export function useNow() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
