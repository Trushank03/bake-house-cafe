import { useCallback, useEffect, useRef, useState } from "react";
import { NavCtx, getPath } from "./lib/nav";
import { SlipProvider } from "./lib/slip";
import { Doors, Footer, Lantern, Nav, ScrollBar, SlipDrawer } from "./components/Chrome";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import House from "./pages/House";
import Story from "./pages/Story";
import Reserve from "./pages/Reserve";
import Visit from "./pages/Visit";

const TITLES: Record<string, string> = {
  "/": "Bake House Café · Victorian all-day diner, Kala Ghoda, Mumbai",
  "/menu": "The Daily Bake — Menu · Bake House Café",
  "/house": "The House — Gallery · Bake House Café",
  "/story": "Our Story · Bake House Café",
  "/reserve": "Reserve a Table · Bake House Café",
  "/visit": "Visit & Contact · Bake House Café",
};

function Page({ path }: { path: string }) {
  switch (path) {
    case "/menu":
      return <Menu />;
    case "/house":
      return <House />;
    case "/story":
      return <Story />;
    case "/reserve":
      return <Reserve />;
    case "/visit":
      return <Visit />;
    default:
      return <Home />;
  }
}

export default function App() {
  const [path, setPath] = useState(getPath);
  const [closed, setClosed] = useState(true);
  const busy = useRef(true);
  const [booted, setBooted] = useState(false);

  // opening ceremony
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const t = setTimeout(() => {
      setBooted(true);
      setClosed(false);
      busy.current = false;
    }, 2300);
    return () => clearTimeout(t);
  }, []);

  // browser back / forward
  useEffect(() => {
    const on = () => {
      setPath(getPath());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  useEffect(() => {
    document.title = TITLES[path] || TITLES["/"];
  }, [path]);

  const go = useCallback(
    (to: string) => {
      if (busy.current) return;
      if (to === path) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      busy.current = true;
      setClosed(true);
      setTimeout(() => {
        window.location.hash = to;
        setPath(to);
        window.scrollTo(0, 0);
        setTimeout(() => {
          setClosed(false);
          setTimeout(() => (busy.current = false), 600);
        }, 300);
      }, 850);
    },
    [path],
  );

  return (
    <NavCtx.Provider value={{ path, go }}>
      <SlipProvider>
        <div className="relative min-h-screen bg-moss">
          <ScrollBar />
          <Nav />
          <main key={path}>{booted && <Page path={path} />}</main>
          <Footer />
          <SlipDrawer />
          <Lantern />
          <Doors closed={closed} />
        </div>
      </SlipProvider>
    </NavCtx.Provider>
  );
}
