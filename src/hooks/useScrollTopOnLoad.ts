"use client";

import { useEffect } from "react";

/** Sempre abre o site no topo (desliga a restauração de rolagem do navegador). */
export function useScrollTopOnLoad() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo(0, 0);
  }, []);
}
