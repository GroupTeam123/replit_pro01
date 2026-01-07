import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import Academic from "@/pages/Academic";
import Research from "@/pages/Research";
import Infrastructure from "@/pages/Infrastructure";
import Financials from "@/pages/Financials";
import Reports from "@/pages/Reports";
import ReportBuilder from "@/pages/ReportBuilder";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/academic" component={Academic} />
      <Route path="/research" component={Research} />
      <Route path="/infrastructure" component={Infrastructure} />
      <Route path="/financials" component={Financials} />
      <Route path="/reports" component={Reports} />
      <Route path="/reports/:id/edit" component={ReportBuilder} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
