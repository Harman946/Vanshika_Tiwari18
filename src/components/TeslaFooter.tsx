import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  MapPin,
  Phone,
  Mail
} from "lucide-react"

const footerLinks = {
  models: [
    "Model S",
    "Model 3", 
    "Model Y",
    "Model X",
    "Cybertruck",
    "Roadster"
  ],
  energy: [
    "Solar Roof",
    "Solar Panels",
    "Powerwall",
    "Megapack",
    "Commercial"
  ],
  charging: [
    "Supercharger",
    "Destination Charging",
    "Wall Connector",
    "Mobile Connector"
  ],
  support: [
    "Help Center",
    "Service Centers",
    "Roadside Assistance",
    "Contact Us",
    "Warranty"
  ],
  company: [
    "About Tesla",
    "Careers",
    "Investor Relations",
    "News",
    "Locations"
  ]
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" }
]

export const TeslaFooter = () => {
  return (
    <footer className="bg-background border-t border-white/10">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Company info */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl font-bold tesla-gradient-text mb-4">TESLA</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Accelerating the world's transition to sustainable energy through electric vehicles, 
              energy storage, and solar technology.
            </p>
            
            {/* Contact info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-primary" />
                <span className="text-sm text-muted-foreground">Palo Alto, California</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-primary" />
                <span className="text-sm text-muted-foreground">+1 (888) 518-3752</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-primary" />
                <span className="text-sm text-muted-foreground">info@tesla.com</span>
              </div>
            </div>
            
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Button
                    key={index}
                    variant="tesla-glass"
                    size="icon"
                    className="hover:shadow-glow"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Models */}
          <div>
            <h4 className="font-bold text-lg mb-4">Models</h4>
            <ul className="space-y-3">
              {footerLinks.models.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Energy */}
          <div>
            <h4 className="font-bold text-lg mb-4">Energy</h4>
            <ul className="space-y-3">
              {footerLinks.energy.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Charging */}
          <div>
            <h4 className="font-bold text-lg mb-4">Charging</h4>
            <ul className="space-y-3">
              {footerLinks.charging.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-lg mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Separator className="bg-white/10" />

      {/* Bottom footer */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © 2024 Tesla, Inc. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}