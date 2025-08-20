import { ArrowRight, Zap, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const AboutSection = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Compliance-by-Design",
      description: "Built with institutional-grade custody and regulatory compliance from day one."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "IoT-Powered Transparency",
      description: "Real-time performance data from renewable assets with verifiable on-chain metrics."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Accessibility",
      description: "Connecting capital to energy infrastructure across borders with stablecoin efficiency."
    }
  ];

  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Renewable Energy{" "} Meets Blockchain
            {/* <span className="bg-gradient-hero bg-clip-text text-transparent">
              Meets Blockchain
            </span> */}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            RWAX tokenizes renewable energy projects into regulated digital securities. 
            Invest in solar farms, battery storage, and EV charging with automated returns.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            {/* <p className="text-lg text-muted-foreground leading-relaxed">
              We combine institutional-grade custody, IoT-powered transparency, and automated yield distribution to connect global capital directly to energy infrastructure.
            </p> */}
            
            <div className="bg-gradient-hero bg-clip-text text-transparent">
              <p className="text-xl font-semibold" style={{ fontSize: '3.2rem', lineHeight: '3.8rem' }}>
                Making renewable infrastructure investment as efficient as digital finance.
              </p>
            </div>

            <Button variant="hero" className="group">
              Start Investing
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="space-y-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-card border border-border rounded-lg p-6 shadow-card hover:shadow-lg transition-all duration-300 hover:border-primary/20"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-3 bg-gradient-primary rounded-lg text-primary-foreground">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Flow Diagram */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-12">
            From Physical Assets to Digital Investment
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-8">
            <div className="bg-gradient-secondary p-6 rounded-lg text-secondary-foreground shadow-glow-secondary">
              <div className="text-2xl font-bold mb-2">Physical Asset</div>
              <div className="text-sm opacity-90">Solar • Battery • EV Charging</div>
            </div>
            <ArrowRight className="h-8 w-8 text-primary rotate-90 md:rotate-0" />
            <div className="bg-gradient-primary p-6 rounded-lg text-primary-foreground shadow-glow-primary">
              <div className="text-2xl font-bold mb-2">RWAX Platform</div>
              <div className="text-sm opacity-90">Tokenization • Compliance • IoT</div>
            </div>
            <ArrowRight className="h-8 w-8 text-primary rotate-90 md:rotate-0" />
            <div className="bg-gradient-hero p-6 rounded-lg text-primary-foreground shadow-hero">
              <div className="text-2xl font-bold mb-2">Blockchain Investors</div>
              <div className="text-sm opacity-90">Global • Transparent • Automated</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;