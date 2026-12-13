import { createContext, useContext, type ReactNode } from "react";

export interface NavState {
  path: string;
  go: (to: string) => void;
}

export const NavCtx = createContext<NavState>({ path: "/", go: () => {} });
export const useNav = () => useContext(NavCtx);

export function A({
  to,
  children,
  className,
  onClick,
  ...rest
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  "data-hover"?: boolean;
}) {
  const { go } = useNav();
  return (
    <a
      href={`#${to}`}
      className={className}
      {...rest}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        onClick?.();
        go(to);
      }}
    >
      {children}
    </a>
  );
}

export function getPath() {
  const h = window.location.hash.replace(/^#/, "");
  return h && h.startsWith("/") ? h : "/";
}
