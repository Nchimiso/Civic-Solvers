import { ArrowLeft, Clock, MapPin, Users, Target, CheckCircle2, Building2, Calendar, Share2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./fallback/ImageWithFallback";

interface ProjectDetailProps {
  project: any;
  onNavigate: (page: string, data?: any) => void;
  onBack: () => void;
  onApply: (project: any) => void;
}

export function ProjectDetail({ project, onNavigate, onBack, onApply }: ProjectDetailProps) {
  const relatedProjects = [
    { id: 11, title: "Park Cleanup Campaign Graphics", organization: "City Parks Alliance", match: 88 },
    { id: 12, title: "Recycling Program Website", organization: "Eco Action Group", match: 85 },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </button>

        {/* Project Header */}
        <Card className="p-8 mb-6 bg-card text-card-foreground">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-3xl font-bold">{project.title}</h1>
                {project.match >= 90 && (
                  <Badge className="bg-[#14b8a6] text-accent-foreground">
                    {project.match}% Match
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-[#14b8a6] rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-medium">{project.organization}</p>
                  <p className="text-sm text-muted-foreground">Verified Partner</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" aria-label="Duration" role="img"/>
                  {project.duration}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" aria-label="Location" role="img"/>
                  {project.location}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" aria-label="Number of applicants" role="img"/>
                  {project.applicants} applicants
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" aria-label="Posted date" role="img"/>
                  Posted 3 days ago
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button 
                size="lg"
                className="bg-[#14b8a6] hover:bg-[#14b8a6]/90 text-accent-foreground"
                onClick={() => {
                  onApply(project);
                  alert('Application submitted! Check your dashboard to see the project in Active Projects.');
                }}
              >
                Apply Now
              </Button>
              <Button size="lg" variant="outline" aria-label={`Share ${project.title}`}>
                <Share2 className="w-4 h-4 mr-2"/>
                Share
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.skills.map((skill: string) => (
              <Badge key={skill} variant="secondary">{skill}</Badge>
            ))}
            <Badge variant="outline">{project.cause}</Badge>
          </div>
        </Card>

        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            {/* Overview */}
            <Card className="p-6 bg-card text-card-foreground">
              <h2 className="text-xl font-bold mb-4">Project Overview</h2>
              <p className="text-foreground/80 mb-4">{project.description}</p>
              <p className="text-foreground/80 mb-4">
                Our organization is looking for a talented student to help us create a modern, engaging website that will serve as the digital hub for our community garden initiative. This project is perfect for someone passionate about sustainability and community engagement.
              </p>
              <p className="text-foreground/80">
                You'll work directly with our team to understand our vision, target audience, and goals. The final deliverable will include wireframes, high-fidelity mockups, and a design system that we can hand off to developers.
              </p>
            </Card>

            {/* Goals & Deliverables */}
            <Card className="p-6 bg-card text-card-foreground">
              <h2 className="text-xl font-bold mb-4">Goals & Deliverables</h2>
              <div className="space-y-3">
                {["User Research & Analysis","Wireframes & Prototypes","Design System","Final Presentation"].map((goal, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#14b8a6] flex-shrink-0 mt-0.5" aria-hidden="true"/>
                    <div>
                      <p className="font-medium">{goal}</p>
                      <p className="text-sm text-muted-foreground">
                        {goal === "User Research & Analysis" && "Understand our audience and their needs"}
                        {goal === "Wireframes & Prototypes" && "Low and high-fidelity designs in Figma"}
                        {goal === "Design System" && "Colors, typography, and component library"}
                        {goal === "Final Presentation" && "Walk through your design decisions"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Timeline */}
            <Card className="p-6 bg-card text-card-foreground">
              <h2 className="text-xl font-bold mb-4">Project Timeline</h2>
              <div className="space-y-4">
                {[1,2,3].map((week) => (
                  <div key={week} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-[#14b8a6] rounded-full flex items-center justify-center text-accent-foreground">
                        {week}
                      </div>
                      {week < 3 && <div className="w-0.5 h-full bg-border mt-2"></div>}
                    </div>
                    <div className="pb-4">
                      <p className="font-medium">
                        {week === 1 && "Week 1: Discovery & Research"}
                        {week === 2 && "Week 2: Design & Iteration"}
                        {week === 3 && "Week 3: Finalization & Handoff"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {week === 1 && "Kick-off meeting, user research, competitive analysis"}
                        {week === 2 && "Wireframes, mockups, and feedback rounds"}
                        {week === 3 && "Final designs, design system, presentation"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* What You'll Learn */}
            <Card className="p-6 bg-[#14b8a6]/5 text-card-foreground">
              <h2 className="text-xl font-bold mb-4">What You'll Learn</h2>
              <ul className="space-y-2">
                {[
                  "Real-world UX design process from research to delivery",
                  "Working with stakeholders and incorporating feedback",
                  "Creating accessible, user-centered designs",
                  "Building design systems and documentation",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Target className="w-5 h-5 text-[#14b8a6] flex-shrink-0 mt-0.5" aria-hidden="true"/>
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Partner Info */}
            <Card className="p-6 bg-card text-card-foreground">
              <h3 className="font-semibold mb-4">About the Organization</h3>
              <div className="mb-4">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1640721415395-fadf0f069bc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub25wcm9maXQlMjBjb21tdW5pdHklMjBzZXJ2aWNlfGVufDF8fHx8MTc2MDI4NzU2Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Organization"
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Green Future Initiative is a community-led nonprofit dedicated to creating sustainable urban green spaces and promoting environmental education.
              </p>
              <Separator className="my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Founded</span>
                  <span className="font-medium">2018</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Projects Posted</span>
                  <span className="font-medium">24</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Student Rating</span>
                  <span className="font-medium">4.9 / 5.0</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                View Profile
              </Button>
            </Card>
             {/* Partner Contacts */}
            <Card className="p-6 bg-[#14b8a6]/5 border border-border text-card-foreground">
              <h3 className="font-semibold mb-3">Contact Partners</h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                {[
                  "Mobile: (321) 456 798",
                  "Email: companyorg@gmail.com",
                ].map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#14b8a6] font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Related Projects */}
            <Card className="p-6 bg-card text-card-foreground">
              <h3 className="font-semibold mb-4">Similar Projects</h3>
              <div className="space-y-3">
                {relatedProjects.map((relProject) => (
                  <div 
                    key={relProject.id}
                    className="p-3 border border-border rounded-lg hover:border-[#14b8a6] transition-colors cursor-pointer"
                    onClick={() => onNavigate('project-detail', relProject)}
                  >
                    <p className="font-medium text-sm mb-1">{relProject.title}</p>
                    <p className="text-xs text-muted-foreground mb-2">{relProject.organization}</p>
                    <Badge className="bg-[#14b8a6] text-accent-foreground text-xs">
                      {relProject.match}% Match
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Application Tips */}
            <Card className="p-6 bg-[#14b8a6]/5 border border-border text-card-foreground">
              <h3 className="font-semibold mb-3">Application Tips</h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                {[
                  "Highlight relevant design portfolio pieces",
                  "Explain your interest in environmental causes",
                  "Show your availability for the project timeline",
                ].map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#14b8a6] font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
