"use client";

import { useSyncExternalStore } from "react";

/** Which tool in the bottom toolbar is active. */
export type Tool = "browse" | "inspect" | "note";

let tool: Tool = "browse";
const listeners = new Set<() => void>();

export function setTool(next: Tool) {
  tool = next;
  document.documentElement.dataset.tool = next;
  listeners.forEach((listener) => listener());
}

export function useTool() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => tool,
    () => "browse" as Tool,
  );
}
