import { Search, Shield, Database, Coins, TrendingUp } from "lucide-react";
// 导入本地图片
import ban01 from '@/assets/b-011.png';
import ban02 from '@/assets/b-012.png';
import ban03 from '@/assets/b-013.png';
import ban04 from '@/assets/b-014.png';


const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      icon: <Search className="h-8 w-8" />,
      title: "Asset Selection",
      description: "High-quality renewable projects with proven cash flows.",
      url: ban01
    },
    {
      number: "02", 
      icon: <Shield className="h-8 w-8" />,
      title: "Secure Custody",
      description: "Regulated custodians with independent audits.",
      url:ban02
    },
    {
      number: "03",
      icon: <Coins className="h-8 w-8" />,
      title: "Tokenization",
      description: "Security tokens on energy-efficient blockchain.",
      url:ban03
    },
    {
      number: "04",
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Automated Returns",
      description: "Stablecoin payouts from asset performance.",
      url:ban04
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gradient-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            How{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              RWAX
            </span>{" "}
            Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Simple, secure, and transparent process from asset to investment.
          </p>
        </div>

        <div className="space-y-16">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`flex flex-col lg:flex-row items-center gap-12 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="text-6xl font-bold">
                    {step.number}
                  </div>
                  <div className="p-4 bg-gradient-primary rounded-lg text-primary-foreground">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Visual Element */}
              <div className="flex-1">
              {/* style={{ border: 'none'}} */}
                <div className="bg-card border border-border rounded-2xl p-8 shadow-card hover:shadow-lg transition-all duration-300 hover:border-primary/20" >
                  <div className="h-48 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center" 
                 >
                  {/* style={{background: "linear-gradient(to bottom, #0b3d91, #072b2b)"}} */}
                  {/* from-primary/10  */}
                  {/* style={{ background: 'gray'}} */}
                  {/* <img src={step.url} alt="" style={{ borderRadius: '10px'}}/> */}

                    {/* <div className="text-8xl opacity-20">
                    </div> */}

                      <img src={step.url} alt="" class="h-48" style={{ width:'100%',borderRadius: '10px'}}/>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Process Flow Visualization */}
        {/* <div className="mt-20 bg-card border border-border rounded-2xl p-8 shadow-card">
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">
            Seamless End-to-End Process
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground mb-3 shadow-glow-primary">
                  {step.icon}
                </div>
                <div className="text-sm font-semibold text-foreground">
                  {step.title}
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block w-16 h-0.5 bg-primary/30 mt-8 absolute translate-x-20"></div>
                )}
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default HowItWorksSection;