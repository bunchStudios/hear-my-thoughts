"use client"

import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/** True after hydration — avoids mismatches with persisted (localStorage) state. */
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false)
}
