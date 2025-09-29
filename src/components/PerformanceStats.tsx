import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Zap, Battery, Gauge, Globe } from "lucide-react"

const stats = [
  {
    icon: Zap,
    value: 1020,
    suffix: "HP",
    label: "Peak Power",
    duration: 2000
  },
  {
    icon: Gauge,
    value: 200,
    suffix: "MPH",
    label: "Top Speed",
    duration: 2200
  },
  {
    icon: Battery,
    value: 405,
    suffix: "MI",
    label: "Max Range",
    duration: 2400
  },
  {
    icon: Globe,
    value: 50000,
    suffix: "+",
    label: "Superchargers",
    duration: 2600
  }
]

const CountUp = ({ end, duration, suffix }: { end: number; duration: number; suffix: string }) => {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('performance-stats')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let start = 0
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [isVisible, end, duration])

  return (
    <span className="text-4xl md:text-5xl font-bold tesla-gradient-text">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export const PerformanceStats = () => {
  return (
    <section id="performance-stats" className="py-20 px-4 bg-gradient-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Unmatched <span className="tesla-gradient-text">Performance</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the future of automotive performance with industry-leading statistics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="tesla-glass p-8 text-center hover-lift group">
                <div className="mb-4 flex justify-center">
                  <Icon className="text-primary group-hover:text-tesla-glow transition-colors duration-300" size={48} />
                </div>
                <CountUp end={stat.value} duration={stat.duration} suffix={stat.suffix} />
                <p className="text-lg text-muted-foreground mt-2">{stat.label}</p>
              </Card>
            )
          })}
        </div>

        {/* Visual separator */}
        <div className="mt-20 flex justify-center">
          <div className="w-32 h-1 bg-gradient-tesla rounded-full" />
        </div>
      </div>
    </section>
  )
}