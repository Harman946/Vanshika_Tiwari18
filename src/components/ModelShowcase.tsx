import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Zap, Shield, Cpu } from "lucide-react"
import teslaModel3 from "@/assets/tesla-model3.jpg"
import teslaModelY from "@/assets/tesla-modely.jpg"
import teslaModelX from "@/assets/tesla-modelx.jpg"

const models = [
  {
    id: 1,
    name: "Model S",
    subtitle: "Plaid",
    price: "$89,990",
    image: teslaModel3,
    specs: {
      range: "405 mi",
      topSpeed: "200 mph",
      acceleration: "1.99s"
    },
    features: ["Tri-Motor All-Wheel Drive", "17\" Cinematic Display", "Glass Roof"]
  },
  {
    id: 2,
    name: "Model 3",
    subtitle: "Performance",
    price: "$50,990",
    image: teslaModel3,
    specs: {
      range: "315 mi",
      topSpeed: "162 mph", 
      acceleration: "3.1s"
    },
    features: ["Dual-Motor All-Wheel Drive", "15\" Touchscreen", "Premium Audio"]
  },
  {
    id: 3,
    name: "Model Y",
    subtitle: "Long Range",
    price: "$54,990",
    image: teslaModelY,
    specs: {
      range: "330 mi",
      topSpeed: "155 mph",
      acceleration: "4.8s"
    },
    features: ["Dual-Motor All-Wheel Drive", "7-Seat Option", "Panoramic Roof"]
  },
  {
    id: 4,
    name: "Model X",
    subtitle: "Plaid",
    price: "$99,990",
    image: teslaModelX,
    specs: {
      range: "348 mi",
      topSpeed: "163 mph",
      acceleration: "2.5s"
    },
    features: ["Falcon Wing Doors", "6-Seat Interior", "Towing Capacity 5,000 lbs"]
  }
]

export const ModelShowcase = () => {
  const [activeModel, setActiveModel] = useState(0)

  const nextModel = () => {
    setActiveModel((prev) => (prev + 1) % models.length)
  }

  const prevModel = () => {
    setActiveModel((prev) => (prev - 1 + models.length) % models.length)
  }

  const currentModel = models[activeModel]

  return (
    <section id="models" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="tesla-gradient-text">Tesla</span> Models
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose your perfect electric vehicle from our lineup of cutting-edge models
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Model Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl tesla-glass p-8">
              <img 
                src={currentModel.image}
                alt={currentModel.name}
                className="w-full h-auto object-cover rounded-lg transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
            </div>
            
            {/* Navigation */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4">
              <Button variant="floating" size="icon" onClick={prevModel}>
                <ChevronLeft />
              </Button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4">
              <Button variant="floating" size="icon" onClick={nextModel}>
                <ChevronRight />
              </Button>
            </div>
          </div>

          {/* Model Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-5xl font-bold mb-2">{currentModel.name}</h3>
              <p className="text-2xl text-primary mb-4">{currentModel.subtitle}</p>
              <p className="text-3xl font-bold tesla-gradient-text mb-6">{currentModel.price}</p>
            </div>

            {/* Specs */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="tesla-glass p-4 text-center hover-lift">
                <Zap className="mx-auto mb-2 text-primary" size={24} />
                <div className="font-bold">{currentModel.specs.acceleration}</div>
                <div className="text-sm text-muted-foreground">0-60 mph</div>
              </Card>
              <Card className="tesla-glass p-4 text-center hover-lift">
                <Shield className="mx-auto mb-2 text-primary" size={24} />
                <div className="font-bold">{currentModel.specs.range}</div>
                <div className="text-sm text-muted-foreground">Range</div>
              </Card>
              <Card className="tesla-glass p-4 text-center hover-lift">
                <Cpu className="mx-auto mb-2 text-primary" size={24} />
                <div className="font-bold">{currentModel.specs.topSpeed}</div>
                <div className="text-sm text-muted-foreground">Top Speed</div>
              </Card>
            </div>

            {/* Features */}
            <div>
              <h4 className="text-xl font-semibold mb-4">Key Features</h4>
              <ul className="space-y-2">
                {currentModel.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-gradient-tesla rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4">
              <Button variant="tesla" size="lg">Order Now</Button>
              <Button variant="tesla-outline" size="lg">Learn More</Button>
            </div>
          </div>
        </div>

        {/* Model selector dots */}
        <div className="flex justify-center mt-12 gap-3">
          {models.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveModel(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeModel ? 'bg-gradient-tesla shadow-glow' : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}