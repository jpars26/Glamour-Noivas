import { lazy, Suspense } from "react";
import { BrowserRouter, MemoryRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { SelectionProvider } from "./context/SelectionContext";
import RouteEffects from "./components/RouteEffects";
import PaletteSwitch from "./components/PaletteSwitch";
import HomePage from "./pages/HomePage";
import { MonogramLetters } from "./components/Monogram";
const CollectionsPage = lazy(() => import("./pages/CollectionsPage"));
const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const SelectionPage = lazy(() => import("./pages/SelectionPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

// Rotas em português (a Iara usa /home, /collections, /about...).
export const AppRoutes = () => (
  <RouteEffects>
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-pearl">
          <MonogramLetters className="w-16 animate-pulse text-champagne/60" />
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/colecoes" element={<CollectionsPage />} />
        <Route path="/colecoes/:categoria" element={<CategoryPage />} />
        <Route path="/minha-selecao" element={<SelectionPage />} />
        <Route path="/sobre" element={<AboutPage />} />
        <Route path="/contato" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  </RouteEffects>
);

// Na prévia (npm run build:preview) a navegação fica em memória, porque o
// site roda dentro de outra página e não pode trocar o endereço do navegador.
// __MEMORY_ROUTER__ é definido no vite.config.js (e como false nos testes).
const Router = __MEMORY_ROUTER__ ? MemoryRouter : BrowserRouter;

// Provedores comuns ao navegador e à pré-renderização (src/entry-server.jsx).
export const Providers = ({ children, helmetContext }) => (
  <HelmetProvider context={helmetContext}>
    <SelectionProvider>{children}</SelectionProvider>
  </HelmetProvider>
);

const App = () => (
  <Providers>
    <Router>
      <AppRoutes />
    </Router>
    {__MEMORY_ROUTER__ && <PaletteSwitch />}
  </Providers>
);

export default App;
