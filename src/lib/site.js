import { createContext, useContext } from "react";

// path, navigate(path), notify({ type, text }) e setMenuOpen(aberto)
export const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);
