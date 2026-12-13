import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dishById } from "../data";

interface SlipState {
  qty: Record<string, number>;
  add: (id: string) => void;
  dec: (id: string) => void;
  clear: () => void;
  count: number;
  total: number;
  lines: { id: string; name: string; price: number; qty: number }[];
  open: boolean;
  setOpen: (v: boolean) => void;
}

const Ctx = createContext<SlipState | null>(null);
export const useSlip = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("SlipProvider missing");
  return c;
};

export function SlipProvider({ children }: { children: ReactNode }) {
  const [qty, setQty] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem("bhc-slip") || "{}");
    } catch {
      return {};
    }
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem("bhc-slip", JSON.stringify(qty));
    } catch {
      /* ignore */
    }
  }, [qty]);

  const add = useCallback((id: string) => setQty((q) => ({ ...q, [id]: (q[id] || 0) + 1 })), []);
  const dec = useCallback(
    (id: string) =>
      setQty((q) => {
        const n = { ...q };
        if ((n[id] || 0) <= 1) delete n[id];
        else n[id] -= 1;
        return n;
      }),
    [],
  );
  const clear = useCallback(() => setQty({}), []);

  const value = useMemo<SlipState>(() => {
    const lines = Object.entries(qty)
      .filter(([id]) => dishById[id])
      .map(([id, q]) => ({ id, name: dishById[id].name, price: dishById[id].price, qty: q }));
    return {
      qty,
      add,
      dec,
      clear,
      lines,
      count: lines.reduce((a, l) => a + l.qty, 0),
      total: lines.reduce((a, l) => a + l.qty * l.price, 0),
      open,
      setOpen,
    };
  }, [qty, add, dec, clear, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
