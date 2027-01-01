import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Curtain from "./components/Curtain";
import Footer from "./components/Footer";
import Menu from "./components/Menu";
import MouseFollower from "./components/MouseFollower";
import TopBar from "./components/TopBar";
import { lenis, reducedMotion, scrollToTop } from "./lib/motion";
import { SiteContext } from "./lib/site";
import { usePageEffects } from "./lib/usePageEffects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Project from "./pages/Project";
import Projects from "./pages/Projects";
import { labelOf, normalize, routes } from "./routes";

const pages = {
  "/": <Home />,
  "/projetos/": <Projects />,
  "/projetos/gestao-una/": <Project slug="gestao-una" />,
  "/projetos/duckoder/": <Project slug="duckoder" />,
  "/projetos/conexao-delas/": <Project slug="conexao-delas" />,
  "/projetos/acessif/": <Project slug="acessif" />,
  "/projetos/smartconv/": <Project slug="smartconv" />,
  "/projetos/smartedu/": <Project slug="smartedu" />,
  "/sobre/": <About />,
  "/contato/": <Contact />,
};
const currentPath = () => normalize(location.pathname);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const App = () => {
  const [path, setPath] = useState(currentPath);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const curtain = useRef(null);
  const main = useRef(null);
  const shown = useRef(path);
  const busy = useRef(false);

  usePageEffects(main, path);

  // Leva a tela até o endereço atual. Se ele mudar no meio da transição
  // (voltar do navegador, por exemplo), repete até os dois baterem.
  const sync = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    while (shown.current !== currentPath()) {
      await curtain.current.cover(labelOf(currentPath()));
      const next = currentPath();
      shown.current = next;
      flushSync(() => {
        setPath(next);
        setMenuOpen(false);
      });
      scrollToTop();
      main.current.focus({ preventScroll: true });
      if (!reducedMotion) await wait(260);
      curtain.current.uncover();
    }
    busy.current = false;
  }, []);

  const navigate = useCallback(
    (to) => {
      if (to === shown.current && !busy.current) {
        setMenuOpen(false);
        lenis?.start();
        scrollToTop(false);
        return;
      }
      if (to !== currentPath()) history.pushState(null, "", to);
      sync();
    },
    [sync],
  );

  useEffect(() => {
    history.scrollRestoration = "manual";
    addEventListener("popstate", sync);
    return () => removeEventListener("popstate", sync);
  }, [sync]);

  useEffect(() => {
    document.title = routes[path]?.title ?? "Página não encontrada | Vinicius Alves";
  }, [path]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const site = useMemo(() => ({ path, navigate, setMenuOpen, notify: setToast }), [path, navigate]);

  return (
    <SiteContext value={site}>
      <Curtain ref={curtain} />
      <Menu open={menuOpen} />
      <main ref={main} tabIndex={-1} key={path}>
        <TopBar />
        {pages[path] ?? <NotFound />}
        <Footer />
      </main>
      <MouseFollower />
      <div role="status">{toast && <p className={`toast ${toast.type}`}>{toast.text}</p>}</div>
    </SiteContext>
  );
};

export default App;
