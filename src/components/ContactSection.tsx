import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Our Showroom",
    content: "3500 Deer Creek Road, Palo Alto, CA 94304",
    action: "Get Directions"
  },
  {
    icon: Phone,
    title: "Call Us",
    content: "+1 (888) 518-3752",
    action: "Call Now"
  },
  {
    icon: Mail,
    title: "Email Support",
    content: "support@tesla.com",
    action: "Send Email"
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: "Mon-Sat: 9AM-9PM, Sun: 10AM-7PM",
    action: "Schedule Visit"
  }
]

export const ContactSection = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Get In <span className="tesla-gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to experience the future of driving? Contact us to schedule a test drive or learn more about Tesla
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="tesla-glass p-8">
            <h3 className="text-2xl font-bold mb-6">Schedule Test Drive</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input 
                  placeholder="First Name" 
                  className="bg-background/50 border-white/20 focus:border-primary"
                />
                <Input 
                  placeholder="Last Name" 
                  className="bg-background/50 border-white/20 focus:border-primary"
                />
              </div>
              <Input 
                type="email" 
                placeholder="Email Address" 
                className="bg-background/50 border-white/20 focus:border-primary"
              />
              <Input 
                type="tel" 
                placeholder="Phone Number" 
                className="bg-background/50 border-white/20 focus:border-primary"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select className="flex h-10 w-full rounded-md border border-white/20 bg-background/50 px-3 py-2 text-sm focus:border-primary focus:outline-none">
                  <option value="">Select Model</option>
                  <option value="model-s">Model S</option>
                  <option value="model-3">Model 3</option>
                  <option value="model-y">Model Y</option>
                  <option value="model-x">Model X</option>
                </select>
                <Input 
                  type="date" 
                  className="bg-background/50 border-white/20 focus:border-primary"
                />
              </div>
              <Textarea 
                placeholder="Additional Comments" 
                className="bg-background/50 border-white/20 focus:border-primary min-h-[100px]"
              />
              <Button variant="tesla" size="lg" className="w-full">
                Schedule Test Drive
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <Card key={index} className="tesla-glass p-6 hover-lift group cursor-pointer">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-lg bg-gradient-tesla group-hover:shadow-glow transition-all duration-300">
                      <Icon className="text-primary-foreground" size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                        {info.title}
                      </h4>
                      <p className="text-muted-foreground mb-3">{info.content}</p>
                      <Button variant="tesla-outline" size="sm">
                        {info.action}
                      </Button>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-16 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl">
              Order Now
            </Button>
            <Button variant="tesla-glass" size="xl">
              Find a Store
            </Button>
            <Button variant="tesla-outline" size="xl">
              Trade-In
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}