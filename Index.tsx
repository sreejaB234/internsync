import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InternshipListings from "@/components/InternshipListings";
import ApplicationTracker from "@/components/ApplicationTracker";
import AIInsights from "@/components/AIInsights";
import PreparationResources from "@/components/PreparationResources";
import ComparisonTool from "@/components/ComparisonTool";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />

      {/* Why section with gradient background */}
      <section id="why" className="gradient-section">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
            Why InternSync?
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Most internship platforms are cluttered with unpaid listings and irrelevant roles. InternSync focuses exclusively on paid opportunities in India and remote — so every listing is worth your time.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6">
            {[
              { value: "100%", label: "Paid only" },
              { value: "AI", label: "Resume matching" },
              { value: "150+", label: "Verified listings" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-serif text-primary md:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InternshipListings />
      
      <div className="gradient-section">
        <ApplicationTracker />
      </div>
      
      <AIInsights />
      
      <div className="gradient-section">
        <PreparationResources />
      </div>
      
      <ComparisonTool />
      <Footer />
    </div>
  );
};

export default Index;
