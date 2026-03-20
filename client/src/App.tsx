/* Void Alchemy Design — App Router
   Routes: Home, Reviews (list + detail), Novel, Articles (list + detail), Admin */

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Reviews, { ReviewDetail } from "./pages/Reviews";
import Novel from "./pages/Novel";
import Articles, { ArticleDetail } from "./pages/Articles";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Layout><Home /></Layout>} />
      <Route path="/reviews" component={() => <Layout><Reviews /></Layout>} />
      <Route path="/reviews/:id" component={() => <Layout><ReviewDetail /></Layout>} />
      <Route path="/novel" component={() => <Layout><Novel /></Layout>} />
      <Route path="/articles" component={() => <Layout><Articles /></Layout>} />
      <Route path="/articles/:id" component={() => <Layout><ArticleDetail /></Layout>} />
      <Route path="/admin" component={() => <AdminLayout><Admin /></AdminLayout>} />
      <Route component={() => <Layout><NotFound /></Layout>} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <LanguageProvider>
          <TooltipProvider>
            <Toaster
              theme="dark"
              toastOptions={{
                style: {
                  background: 'oklch(0.13 0.016 285)',
                  border: '1px solid oklch(0.72 0.15 75 / 0.3)',
                  color: 'oklch(0.92 0.02 85)',
                  fontFamily: "'Cinzel', serif",
                  fontSize: '0.8rem',
                  letterSpacing: '0.05em',
                },
              }}
            />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
