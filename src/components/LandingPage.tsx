import {
  ArrowRight,
  Search,
  Users,
  Award,
  Sparkles,
  Target,
  Rocket,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./fallback/ImageWithFallback";

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const steps = [
    {
      icon: <Search className="w-8 h-8" aria-label="Discover step icon" role="img"/>,
      title: "Discover",
      description: "Browse micro-internships matched to your skills and interests.",
      bg: "bg-[#14b8a6]",
      hoverBorder: "hover:border-[#14b8a6]",
    },
    {
      icon: <Rocket className="w-8 h-8" aria-label="Collaborate step icon" role="img" />,
      title: "Collaborate",
      description: "Work with community partners in our smart workspace.",
      bg: "bg-[#3b82f6]",
      hoverBorder: "hover:border-[#3b82f6]",
    },
    {
      icon: <Award className="w-8 h-8" aria-label="Collaborate step icon" role="img"/>,
      title: "Showcase",
      description: "Build your portfolio with real work.",
      bg: "bg-[#f97316]",
      hoverBorder: "hover:border-[#f97316]",
    },
  ];

  const impactStats = [
    ["2,847", "Active Students"],
    ["356", "Community Partners"],
    ["1,204", "Projects Completed"],
    ["94%", "Satisfaction Rate"],
  ];

  const features = [
    {
      title: "Personalized recommendations based on your profile",
      subtitle: "Matching improves as you complete more projects",
    },
    {
      title: "Filter by skills, causes, and time commitment",
      subtitle: "Find exactly what you're looking for",
    },
    {
      title: "Real-time project availability updates",
      subtitle: "See new opportunities the moment they are posted",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0fdfa] to-[#f0fdfa]">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-6 text-gray-900">
            Connect Student Talent with Real Community Needs
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Make short-term projects between students and community partners
            simple, structured, and rewarding.
          </p>
          <div className="flex gap-4">
            <Button
              size="lg"
              onClick={() => onNavigate("signup")}
              className="bg-[#14b8a6] hover:bg-[#14b8a6]/90 text-primary-foreground px-8"
            >
              Find a Project
              <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true"/>
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1543295523-78c9bbdba65c"
              alt="Students collaborating"
              className="w-full h-[400px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#14b8a6]/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-[#14b8a6]" aria-label="Active students icon" role="img"/>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Students</p>
                <p className="text-2xl font-bold text-foreground">2,847</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-card py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">
              Three simple steps to make an impact
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <Card
                key={idx}
                className={`p-8 border-2 transition-colors ${step.hoverBorder}`}
              >
                <div className={`w-16 h-16 ${step.bg} rounded-2xl flex items-center justify-center mb-6`}>
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{`${idx + 1}. ${step.title}`}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-b from-[#f0fdfa] to-[#f0fdfa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Project Recommender</h2>
            <p className="text-xl text-gray-600 mb-8">
              Our intelligent matching system analyzes your skills, interests, and availability to recommend projects where you'll make the biggest impact.
            </p>
            <ul className="space-y-4">
              {features.map((text, i) => (
                <li className="flex items-start gap-3" key={i}>
                  <div className="w-6 h-6 bg-[#14b8a6] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-4 h-4"
                      aria-hidden="true"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{features[i].title}</p>
                    <p className="text-sm text-gray-600">{features[i].subtitle}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1682063631532-b865521538fa"
                alt="Students working"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-[#14b8a6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8 text-center">
          {impactStats.map(([num, label]) => (
            <div key={label}>
              <div className="text-5xl font-bold mb-2">{num}</div>
              <p className="text-accent-foreground/70">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Make an Impact?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of students gaining real-world experience.
          </p>
          <div className="flex justify-center gap-4">
            <Button
              size="lg"
              onClick={() => onNavigate("signup")}
              className="bg-[#14b8a6] hover:bg-[#14b8a6]/90 text-primary-foreground px-8"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true"/>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
