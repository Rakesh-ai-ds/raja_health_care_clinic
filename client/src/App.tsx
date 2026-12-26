import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Doctor from "@/pages/Doctor";
import Contact from "@/pages/Contact";
import BookAppointment from "@/pages/BookAppointment";
import AboutDrRaja from "@/pages/AboutDrRaja";
import MullvadiGateBranch from "@/pages/MullvadiGateBranch";
import ArisipalayamBranch from "@/pages/ArisipalayamBranch";
import SpecialtyLanding from "@/pages/SpecialtyLanding";
import { FaqSection } from "@/components/FaqSection";
import { SeoHead } from "@/components/SeoHead";
import { clinicFaqs } from "@/data/clinicFaqs";
import NotFound from "@/pages/not-found";
import { ThemeInitializer } from "@/components/ThemeInitializer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/doctor" component={Doctor} />
      <Route path="/contact" component={Contact} />
      <Route path="/book-appointment" component={BookAppointment} />
      <Route path="/about-dr-raja" component={AboutDrRaja} />
      <Route path="/physiotherapy-mullvadi-gate-salem" component={MullvadiGateBranch} />
      <Route path="/physiotherapy-arisipalayam-salem" component={ArisipalayamBranch} />
      <Route path="/stroke-rehabilitation-salem">
        {() => <SpecialtyLanding slugKey="stroke-rehabilitation-salem" />}
      </Route>
      <Route path="/sports-injury-rehab-salem">
        {() => <SpecialtyLanding slugKey="sports-injury-rehab-salem" />}
      </Route>
      <Route path="/movement-disorders-physiotherapy-salem">
        {() => <SpecialtyLanding slugKey="movement-disorders-physiotherapy-salem" />}
      </Route>
      <Route path="/neuromuscular-disorders-rehab-salem">
        {() => <SpecialtyLanding slugKey="neuromuscular-disorders-rehab-salem" />}
      </Route>
      <Route path="/back-pain-treatment-salem">
        {() => <SpecialtyLanding slugKey="back-pain-treatment-salem" />}
      </Route>
      <Route path="/neck-pain-cervical-spondylosis-salem">
        {() => <SpecialtyLanding slugKey="neck-pain-cervical-spondylosis-salem" />}
      </Route>
      <Route path="/spine-mobilization-slip-disc-salem">
        {() => <SpecialtyLanding slugKey="spine-mobilization-slip-disc-salem" />}
      </Route>
      <Route path="/home-visit-physiotherapy-salem">
        {() => <SpecialtyLanding slugKey="home-visit-physiotherapy-salem" />}
      </Route>
      <Route path="/faq">
        {() => (
          <div className="min-h-screen pt-16">
            <SeoHead
              title="Physiotherapy FAQs | Raja Health Care Clinic Salem"
              description="Frequently asked questions about physiotherapy, stroke rehabilitation, back pain, home visits, and clinic hours at Raja Health Care Clinic Salem."
              canonicalPath="/faq"
            />
            <FaqSection faqs={clinicFaqs} />
          </div>
        )}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeInitializer />
        <div className="flex flex-col min-h-screen">
          <Navigation />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
        </div>
        <Toaster />
        <WhatsAppButton />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
