import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import teslaHero from "@/assets/tesla-hero.jpg"

export const TeslaHero = () => {
  const scrollToNextSection = () => {
    const nextSection = document.getElementById('models');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${teslaHero})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in">
          <span className="tesla-gradient-text">Tesla</span>
          <br />
          <span className="text-white">Future of Driving</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-in [animation-delay:0.2s]">
          Experience the ultimate in electric performance, luxury, and innovation. 
          Drive the future today with Tesla's revolutionary technology.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in [animation-delay:0.4s]">
          <Button variant="hero" size="xl" className="min-w-[200px]">
            Order Now
          </Button>
          <Button variant="tesla-glass" size="xl" className="min-w-[200px]">
            Test Drive
          </Button>
        </div>
        
        {/* Floating stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-fade-in [animation-delay:0.6s]">
          <div className="tesla-glass rounded-lg p-6 hover-lift">
            <div className="text-3xl font-bold tesla-gradient-text mb-2">3.1s</div>
            <div className="text-white/80">0-60 mph</div>
          </div>
          <div className="tesla-glass rounded-lg p-6 hover-lift">
            <div className="text-3xl font-bold tesla-gradient-text mb-2">405mi</div>
            <div className="text-white/80">Range</div>
          </div>
          <div className="tesla-glass rounded-lg p-6 hover-lift">
            <div className="text-3xl font-bold tesla-gradient-text mb-2">1,020hp</div>
            <div className="text-white/80">Peak Power</div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <button 
        onClick={scrollToNextSection}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white hover:text-primary transition-colors animate-bounce"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  )
}