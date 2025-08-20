import { Shield, Users, BarChart3 } from "lucide-react";

const PlatformSection = () => {
  const features = [
    {
      icon: <Users className="h-12 w-12" />,
      title: "Investor Portal",
      description: "KYC verification, project marketplace, portfolio dashboard, and automated yield tracking."
    },
    {
      icon: <BarChart3 className="h-12 w-12" />,
      title: "Asset Management",
      description: "Real-time IoT data, performance analytics, and transparent reporting for all stakeholders."
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: "Compliance Engine",
      description: "Built-in regulatory compliance, KYC/AML monitoring, and institutional-grade security."
    }
  ];

  return (
    <section id="platform" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Enterprise{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              Platform
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Complete infrastructure for renewable energy investment with built-in compliance and transparency.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-card border border-border rounded-xl p-8 shadow-card hover:shadow-lg transition-all duration-300 hover:border-primary/20 hover:-translate-y-1"
            >
              <div className="mb-6">
                <div className="inline-flex p-4 rounded-xl bg-gradient-primary text-white shadow-glow-primary group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Key Stats */}
        <div className="mt-20 bg-gradient-card rounded-2xl p-12 shadow-hero text-center">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
                $1.8T
              </div>
              <div className="text-muted-foreground">Market Opportunity</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
                15-25%
              </div>
              <div className="text-muted-foreground">Target Returns</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-2">
                100%
              </div>
              <div className="text-muted-foreground">Regulatory Compliant</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformSection;