import { Button } from "@/components/ui/button";
import { Mail, Twitter, Linkedin, MessageCircle } from "lucide-react";

const Footer = () => {
  const footerLinks = {
    platform: [
      { name: "About", href: "#about" },
      { name: "How It Works", href: "#how-it-works" },
      { name: "Platform", href: "#platform" },
    ],
    investors: [
      { name: "Start Investing", href: "#invest" },
      { name: "Browse Opportunities", href: "#invest" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
    ]
  };

  return (
    <footer className="bg-gradient-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contact Section */}
        <div id="contact" className="py-12 border-t border-border" style={{marginBottom: '2rem'}}>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">Get in Touch</h3>
            <p className="text-muted-foreground mb-6">
              Ready to participate in the renewable energy revolution?
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <div className="p-3 bg-gradient-primary rounded-lg w-fit mx-auto text-primary-foreground">
                <Mail className="h-6 w-6" />
              </div>
              <div className="text-sm text-muted-foreground">General Inquiries</div>
              <div className="font-semibold text-foreground">contact@rwax.io</div>
            </div>
            
            <div className="space-y-2">
              <div className="p-3 bg-gradient-secondary rounded-lg w-fit mx-auto text-secondary-foreground">
                <Mail className="h-6 w-6" />
              </div>
              <div className="text-sm text-muted-foreground">Media & Press</div>
              <div className="font-semibold text-foreground">press@rwax.io</div>
            </div>
            
            <div className="space-y-2">
              <div className="p-3 bg-gradient-hero rounded-lg w-fit mx-auto text-white">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div className="text-sm text-muted-foreground">Community</div>
              <div className="font-semibold text-foreground">Join Our Telegram</div>
            </div>
          </div>
        </div>
        {/* Main Footer Content */}
        <div className="py-16"  style={{marginBottom: '-3rem'}}>
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <a href="#home" className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                RWAX
              </a>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Powering the future through on-chain renewable energy investment.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4 mt-6">
                <Button variant="ghost" size="icon" className="hover:text-primary">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-primary">
                  <Linkedin className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-primary">
                  <MessageCircle className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Footer Links */}
            <div className="lg:col-span-4 grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Platform</h3>
                <ul className="space-y-3">
                  {footerLinks.platform.map((link) => (
                    <li key={link.name}>
                      <a 
                        href={link.href} 
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Investors</h3>
                <ul className="space-y-3">
                  {footerLinks.investors.map((link) => (
                    <li key={link.name}>
                      <a 
                        href={link.href} 
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">Legal</h3>
                <ul className="space-y-3">
                  {footerLinks.legal.map((link) => (
                    <li key={link.name}>
                      <a 
                        href={link.href} 
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>



        {/* Bottom Bar */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <div>
              © 2025 RWAX. All Rights Reserved.
            </div>
            <div className="mt-4 md:mt-0">
              Building the future of renewable energy investment
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;