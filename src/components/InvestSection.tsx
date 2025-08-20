import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

const InvestSection = () => {
  const benefits = [
    "Institutional-grade custody and security",
    "Real-time performance monitoring", 
    "Automated stablecoin distributions",
    "Full regulatory compliance",
    "Direct impact on decarbonization"
  ];

  return (
    <section id="invest" className="py-24 bg-gradient-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Start{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Investing
            </span>{" "}
            Today
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join the renewable energy revolution with transparent, compliant, and profitable investments.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-secondary flex-shrink-0" />
                  <span className="text-lg text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="bg-card border border-border rounded-lg p-6 shadow-card">
              <div className="text-sm text-muted-foreground mb-2">Minimum Investment</div>
              <div className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                $1,000 USDC
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 shadow-card text-center">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Ready to Get Started?
            </h3>
            <p className="text-muted-foreground mb-8">
              Complete KYC verification and start investing in renewable energy infrastructure.
            </p>
            
            <div className="space-y-4">
              <Button variant="hero" size="lg" className="w-full group">
                Register & Complete KYC
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" className="w-full">
                Browse Opportunities
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-6">
              Regulated investment platform • SEC compliant • Institutional grade security
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestSection;