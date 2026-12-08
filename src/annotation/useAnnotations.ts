import { useCallback, useState } from "react";
import type { Item } from "./types";

interface SlideAnn {
  items: Item[];
  past: Item[][];
  future: Item[][];
}

const EMPTY: SlideAnn = { items: [], past: [], future: [] };
const LIMIT = 60;

/** Menyimpan coretan per slide, lengkap dengan riwayat undo/redo. */
export function useAnnotations() {
  const [state, setState] = useState<Record<string, SlideAnn>>({});

  const get = useCallback((id: string) => state[id] ?? EMPTY, [state]);

  const add = useCallback((id: string, item: Item) => {
    setState((s) => {
      const c = s[id] ?? EMPTY;
      return {
        ...s,
        [id]: { items: [...c.items, item], past: [...c.past, c.items].slice(-LIMIT), future: [] },
      };
    });
  }, []);

  const remove = useCallback((id: string, ids: string[], pushHistory: boolean) => {
    setState((s) => {
      const c = s[id] ?? EMPTY;
      const next = c.items.filter((it) => !ids.includes(it.id));
      if (next.length === c.items.length) return s;
      return {
        ...s,
        [id]: {
          items: next,
          past: pushHistory ? [...c.past, c.items].slice(-LIMIT) : c.past,
          future: pushHistory ? [] : c.future,
        },
      };
    });
  }, []);

  const undo = useCallback((id: string) => {
    setState((s) => {
      const c = s[id] ?? EMPTY;
      if (!c.past.length) return s;
      const prev = c.past[c.past.length - 1];
      return { ...s, [id]: { items: prev, past: c.past.slice(0, -1), future: [...c.future, c.items] } };
    });
  }, []);

  const redo = useCallback((id: string) => {
    setState((s) => {
      const c = s[id] ?? EMPTY;
      if (!c.future.length) return s;
      const nxt = c.future[c.future.length - 1];
      return { ...s, [id]: { items: nxt, past: [...c.past, c.items], future: c.future.slice(0, -1) } };
    });
  }, []);

  const clear = useCallback((id: string) => {
    setState((s) => {
      const c = s[id] ?? EMPTY;
      if (!c.items.length) return s;
      return { ...s, [id]: { items: [], past: [...c.past, c.items].slice(-LIMIT), future: [] } };
    });
  }, []);

  return { get, add, remove, undo, redo, clear };
}
