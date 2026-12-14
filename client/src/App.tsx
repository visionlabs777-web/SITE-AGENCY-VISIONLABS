import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import CatalogPage from "./pages/CatalogPage";
import Home from "./pages/Home";
import LegalPage from "./pages/LegalPage";
import ServicePage from "./pages/ServicePage";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/catalogo"} component={CatalogPage} />
      <Route path={"/identidade-visual"}>{() => <ServicePage slug="identidade-visual" />}</Route>
      <Route path={"/social-media"}>{() => <ServicePage slug="social-media" />}</Route>
      <Route path={"/web-design"}>{() => <ServicePage slug="web-design" />}</Route>
      <Route path={"/camisas-sublimacao"}>{() => <ServicePage slug="camisas-sublimacao" />}</Route>
      <Route path={"/privacidade"}>{() => <LegalPage type="privacy" />}</Route>
      <Route path={"/termos"}>{() => <LegalPage type="terms" />}</Route>
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
