import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Cpu, 
  Shield, 
  Wifi, 
  Navigation, 
  Zap, 
  Smartphone,
  Car,
  Leaf
} from "lucide-react"

const features = [
  {
    icon: Cpu,
    title: "Full Self-Driving",
    description: "Advanced AI and neural networks enable autonomous driving capabilities with continuous over-the-air updates.",
    gradient: "from-blue-500 to-cyan-400"
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "5-star safety rating with reinforced battery pack and advanced collision avoidance technology.",
    gradient: "from-green-500 to-emerald-400"
  },
  {
    icon: Wifi,
    title: "Over-the-Air Updates",
    description: "Your Tesla gets better over time with new features and improvements delivered wirelessly.",
    gradient: "from-purple-500 to-violet-400"
  },
  {
    icon: Navigation,
    title: "Supercharger Network",
    description: "Access to the world's largest fast-charging network with 50,000+ Superchargers globally.",
    gradient: "from-red-500 to-pink-400"
  },
  {
    icon: Zap,
    title: "Instant Torque",
    description: "Electric motors deliver maximum torque instantly for unmatched acceleration and responsiveness.",
    gradient: "from-yellow-500 to-orange-400"
  },
  {
    icon: Smartphone,
    title: "Mobile Connectivity",
    description: "Control your Tesla remotely with the mobile app. Pre-condition, summon, and monitor your vehicle.",
    gradient: "from-indigo-500 to-blue-400"
  },
  {
    icon: Car,
    title: "Minimalist Interior",
    description: "Clean, spacious interior with a 17-inch touchscreen that controls all vehicle functions.",
    gradient: "from-gray-500 to-slate-400"
  },
  {
    icon: Leaf,
    title: "Zero Emissions",
    description: "100% electric powertrain produces zero emissions while delivering exceptional performance.",
    gradient: "from-teal-500 to-green-400"
  }
]

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Advanced <span className="tesla-gradient-text">Technology</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Tesla vehicles are equipped with cutting-edge technology that redefines the driving experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="tesla-glass p-6 hover-lift group cursor-pointer relative overflow-hidden"
              >
                {/* Background gradient effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className="mb-4">
                    <Icon className="text-primary group-hover:text-tesla-glow transition-colors duration-300" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-16">
          <Button variant="tesla" size="xl" className="animate-glow-pulse">
            Explore All Features
          </Button>
        </div>
      </div>
    </section>
  )
}