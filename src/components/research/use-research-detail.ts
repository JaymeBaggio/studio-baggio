"use client";

import { useEffect, useState } from "react";

// Drawer detail (sample answers, source links) loads when a drawer opens instead of
// shipping with the page. Responses are static JSON, cached per URL for the visit.
const cache = new Map<string, Promise<unknown>>();

function load<T>(url: string): Promise<T> {
  let request = cache.get(url);
  if (!request) {
    request = fetch(url).then((response) => {
      if (!response.ok) throw new Error(`Failed to load ${url}`);
      return response.json();
    });
    request.catch(() => cache.delete(url));
    cache.set(url, request);
  }
  return request as Promise<T>;
}

export type ResearchDetailState<T> =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; data: T };

export function useResearchDetail<T>(url: string): ResearchDetailState<T> {
  const [state, setState] = useState<{ url: string; value: ResearchDetailState<T> }>({
    url,
    value: { status: "loading" }
  });

  useEffect(() => {
    let active = true;
    load<T>(url).then(
      (data) => active && setState({ url, value: { status: "ready", data } }),
      () => active && setState({ url, value: { status: "error" } })
    );
    return () => {
      active = false;
    };
  }, [url]);

  return state.url === url ? state.value : { status: "loading" };
}
