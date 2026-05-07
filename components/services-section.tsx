import {
  Building2,
  Lightbulb,
  Ruler,
  HardHat,
  Settings,
  Shield,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Stadium Construction",
    description:
      "Full-scale stadium development from concept to completion, engineered for capacity, safety, and spectator experience.",
  },
  {
    icon: Ruler,
    title: "Architectural Design",
    description:
      "Innovative designs that balance aesthetics, functionality, and structural integrity for world-class sporting venues.",
  },
  {
    icon: Lightbulb,
    title: "Lighting Systems",
    description:
      "Advanced LED lighting solutions optimized for broadcast quality, energy efficiency, and player performance.",
  },
  {
    icon: HardHat,
    title: "Field Engineering",
    description:
      "Premium playing surfaces with integrated drainage, heating systems, and sustainable turf management.",
  },
  {
    icon: Settings,
    title: "Technical Infrastructure",
    description:
      "Comprehensive AV systems, scoreboards, and digital infrastructure for modern sports entertainment.",
  },
  {
    icon: Shield,
    title: "Safety & Compliance",
    description:
      "Industry-leading safety protocols and regulatory compliance ensuring venues meet international standards.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">
            Our Services
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
            COMPREHENSIVE
            <br />
            <span className="text-muted-foreground">SOLUTIONS</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-secondary/50 border border-border rounded-lg hover:border-accent/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
