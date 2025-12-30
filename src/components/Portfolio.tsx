import { Award, ExternalLink, Share2, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./fallback/ImageWithFallback";
import React from "react";

interface PortfolioProps {
  onNavigate: (page: string) => void;
}

export function Portfolio({ onNavigate }: PortfolioProps) {
  const stats = [
    { label: "Projects Completed", value: 2 },
    { label: "Badges Earned", value: 1 },
    { label: "Partner Rating", value: 4.9 },
    { label: "Community Impact", value: "Level 1" },
  ];

  const projects = [
    {
      id: 1,
      title: "Volunteer Portal Redesign",
      organization: "Community Center",
      description:
        "Redesigned the volunteer registration and management system to improve user experience and increase sign-ups by 40%.",
      skills: ["UI/UX Design", "Figma", "User Research"],
      completedDate: "Sep 2025",
      rating: 5,
      testimonial:
        "Outstanding work! Ed exceeded our expectations with creative solutions and professional delivery.",
      partnerName: "Maria Rodriguez",
      partnerRole: "Volunteer Coordinator",
      impact: "40% increase in volunteer registrations",
      badges: ["First Project", "Quick Delivery"],
      thumbnail: "https://images.unsplash.com/photo-1682063631532-b865521538fa",
    },
    {
      id: 2,
      title: "Newsletter Template Design",
      organization: "Senior Services",
      description:
        "Created accessible, easy-to-update newsletter templates for monthly community communications.",
      skills: ["Graphic Design", "Accessibility", "Canva"],
      completedDate: "Sep 2025",
      rating: 5,
      testimonial:
        "Professional and timely delivery. The templates are perfect for our needs and very easy to use.",
      partnerName: "Robert Chen",
      partnerRole: "Communications Director",
      impact: "50% reduction in newsletter production time",
      badges: ["Community Impact"],
      thumbnail: "https://images.unsplash.com/photo-1682063631532-b865521538fa",
    },
    {
      id: 3,
      title: "Environmental Education Materials",
      organization: "Green Earth Alliance",
      description:
        "Developed engaging educational posters and handouts for K-12 environmental awareness programs.",
      skills: ["Illustration", "Education Design", "Adobe Suite"],
      completedDate: "Aug 2025",
      rating: 4,
      testimonial:
        "Great creativity and understanding of our educational goals. Students love the materials!",
      partnerName: "Jennifer Park",
      partnerRole: "Education Director",
      impact: "Reached 500+ students",
      badges: ["Environment Champion"],
      thumbnail: "https://images.unsplash.com/photo-1682063631532-b865521538fa",
    },
    {
      id: 4,
      title: "Nonprofit Brand Identity",
      organization: "Youth Opportunity Fund",
      description:
        "Created a complete brand identity including logo, color palette, and brand guidelines.",
      skills: ["Branding", "Logo Design", "Style Guide"],
      completedDate: "Aug 2025",
      rating: 5,
      testimonial:
        "Ed captured our mission perfectly! The brand identity has helped us gain credibility.",
      partnerName: "David Thompson",
      partnerRole: "Executive Director",
      impact: "Successfully launched rebrand",
      badges: ["Creative Excellence"],
      thumbnail: "https://images.unsplash.com/photo-1682063631532-b865521538fa",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-[#14b8a6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-4">Ed</h1>
            <p className="text-xl mb-6">
              UI/UX Designer & Creative Problem Solver
            </p>

            {/* Dynamic Stats */}
            <div className="flex items-center gap-6">
              {stats.map((stat, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>}
                  <div className="px-3 text-center">
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className="text-sm">{stat.label}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="primary" className="bg-white text-[#14b8a6] hover:bg-white/90" onClick={() => alert("Portfolio shared!")}>
                <Share2 className="w-4 h-4 mr-2" aria-hidden="true"/>
                Share Portfolio
              </Button>
            </div>
          </div>

          <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
            <div className="text-6xl">
              👨‍🎨
            </div>
          </div>
        </div>
      </div>

      {/* Skills & Badges */}
      <div className="bg-card border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          {/* Skills */}
          <div className="p-6 border rounded-lg shadow-sm bg-background">
            <h3 className="font-semibold mb-4">Top Skills</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "UI/UX Design",
                "Figma",
                "User Research",
                "Branding",
                "Graphic Design",
                "Web Design",
              ].map((skill) => (
                <Badge key={skill} variant="secondary" className="px-4 py-2">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="p-6 border rounded-lg shadow-sm bg-background">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Recent Badges</h3>
              <button
                onClick={() => onNavigate("achievements")}
                className="text-sm text-[#14b8a6] hover:underline"
              >
                View All →
              </button>
            </div>

            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-[#f97316] rounded-full flex items-center justify-center mb-2">
                  <Award className="w-8 h-8" aria-label="Earned badge for completing First Project" role="img"/>
                </div>
                <p className="text-xs text-primary text-center">
                  First Project
                </p>
                {/* <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-[#14b8a6] rounded-full flex items-center justify-center mb-2">
                    <Star className="w-8 h-8 text-white" aria-label="Earned badge for gaining 5-star rating" />
                  </div>
                  <p className="text-xs text-center">5-Star Rating</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-[#10b981] rounded-full flex items-center justify-center mb-2">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-xs text-center">Impact Maker</p>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl text-gray-900 font-bold">Completed Projects</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">All Projects</Button>
            <Button variant="outline" size="sm">Featured</Button>
            <Button variant="outline" size="sm">Recent</Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              {/* Thumbnail */}
              <div className="h-48 bg-[#14b8a6]/10 flex items-center justify-center">
                <ImageWithFallback
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{project.organization}</p>
                  </div>

                  <div className="flex">
                    {[...Array(project.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#f97316] fill-[#f97316]" />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{project.description}</p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="text-xs">{skill}</Badge>
                  ))}
                </div>

                {/* Testimonial */}
                <div className="p-4 bg-[#14b8a6]/5 rounded-lg mb-4">
                  <p className="text-sm text-muted-foreground mb-2">Partner Testimonial</p>
                  <p className="text-sm italic mb-2">{`"${project.testimonial}"`}</p>
                  <p className="text-xs font-medium">{`— ${project.partnerName}, ${project.partnerRole}`}</p>
                </div>

                {/* Impact & Details */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Impact</p>
                    <p className="text-sm font-medium text-[#10b981]">{project.impact}</p>
                  </div>

                  <Button variant="ghost" size="sm">
                    <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true"/>
                    View Details
                  </Button>
                </div>

                {/* Badges */}
                {project.badges.length > 0 && (
                  <div className="flex gap-2 mt-4">
                    {project.badges.map((badge) => (
                      <Badge key={badge} className="bg-[#8b5cf6] text-primary-foreground text-xs">
                        <Award className="w-3 h-3 mr-1" />
                        {badge}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Share Portfolio */}
      <div className="bg-card border-t border-border py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Share Your Portfolio</h2>
          <p className="text-muted-foreground mb-6">
            Share your public portfolio link with recruiters, mentors, and collaborators.
          </p>

          <div className="flex gap-3 max-w-md mx-auto">
            <div className="flex-1 px-4 py-3 bg-muted rounded-lg text-sm font-mono text-left">
              civicsolvers.com/portfolio/ed
            </div>

            <Button className="bg-[#14b8a6] hover:bg-[#14b8a6]/90">
              <Share2 className="w-4 h-4 mr-2" aria-hidden="true"/>
              Copy Link
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
