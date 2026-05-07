"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Metropolitan Arena",
    category: "Football Stadium",
    capacity: "85,000",
    location: "Los Angeles, CA",
    image: "/images/project-1.jpg"
  },
  {
    id: 2,
    title: "Central Sports Complex",
    category: "Multi-Sport Arena",
    capacity: "22,000",
    location: "Chicago, IL",
    image: "/images/project-2.jpg"
  },
  {
    id: 3,
    title: "Olympic Aquatic Center",
    category: "Swimming Complex",
    capacity: "15,000",
    location: "Miami, FL",
    image: "/images/project-3.jpg"
  },
  {
    id: 4,
    title: "Grand Slam Tennis Arena",
    category: "Tennis Stadium",
    capacity: "18,000",
    location: "New York, NY",
    image: "/images/project-4.jpg"
  }
]

export function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <section id="projects" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-accent uppercase tracking-[0.3em] text-sm font-medium mb-4">
            Featured Projects
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
            LANDMARK
            <br />
            <span className="text-muted-foreground">VENUES</span>
          </h2>
        </div>

        {/* Projects Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${project.image}')` }}
              />

              {/* Overlay */}
              <div
                className={`absolute inset-0 transition-opacity duration-300 ${
                  hoveredProject === project.id
                    ? "bg-background/70"
                    : "bg-background/40"
                }`}
              />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-accent text-sm uppercase tracking-wider mb-2">
                      {project.category}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                      {project.title}
                    </h3>
                    <div
                      className={`flex gap-6 text-sm text-muted-foreground transition-all duration-300 ${
                        hoveredProject === project.id
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4"
                      }`}
                    >
                      <span>Capacity: {project.capacity}</span>
                      <span>{project.location}</span>
                    </div>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-full border border-foreground flex items-center justify-center transition-all duration-300 ${
                      hoveredProject === project.id
                        ? "bg-foreground text-background"
                        : "bg-transparent text-foreground"
                    }`}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-border">
          <div>
            <p className="text-4xl md:text-5xl font-bold text-foreground">120+</p>
            <p className="text-muted-foreground mt-2">Projects Completed</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-bold text-foreground">35</p>
            <p className="text-muted-foreground mt-2">Countries</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-bold text-foreground">2M+</p>
            <p className="text-muted-foreground mt-2">Total Capacity Built</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-bold text-foreground">25</p>
            <p className="text-muted-foreground mt-2">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
