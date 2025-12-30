import {
  Award,
  Target,
  TrendingUp,
  Clock,
  ChevronRight,
  Sparkles,
  Heart,
  Code,
  Globe,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useState, useMemo } from "react";
import { useAuth } from "../contexts/AuthContext";

interface StudentDashboardProps {
  onNavigate: (page: string, data?: any) => void;
  activeProjects: any[];
}

export function StudentDashboard({
  onNavigate,
  activeProjects,
}: StudentDashboardProps) {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedCauses, setSelectedCauses] = useState<string[]>([]);
  const [timeCommitment, setTimeCommitment] = useState<string | null>(null);

  const recommendedProjects = [
    {
      id: 1,
      title: "Community Garden Website Design",
      organization: "Green Future Initiative",
      cause: "Environment",
      skills: ["UI/UX Design", "Figma"],
      duration: "2-3 weeks",
      match: 95,
    },
    {
      id: 2,
      title: "Social Media Content Calendar",
      organization: "Youth Mentorship Alliance",
      cause: "Education",
      skills: ["Content Strategy", "Graphic Design"],
      duration: "1-2 weeks",
      match: 92,
    },
    {
      id: 3,
      title: "Donation Tracker App Prototype",
      organization: "Local Food Bank",
      cause: "Hunger Relief",
      skills: ["Web Development", "React"],
      duration: "3-4 weeks",
      match: 88,
    },
  ];

  const completedProjects = [
    {
      id: 6,
      title: "Volunteer Portal Redesign",
      organization: "Community Center",
      completedDate: "Sep 28, 2025",
      rating: 5,
      testimonial: "Outstanding work! Ed exceeded expectations.",
    },
    {
      id: 7,
      title: "Newsletter Template Design",
      organization: "Senior Services",
      completedDate: "Sep 15, 2025",
      rating: 5,
      testimonial: "Professional and timely delivery.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.firstName || 'Guest'}!</h1>
          <p className="text-muted-foreground">
            You're making great progress this month
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-[#14b8a6] text-accent-foreground">
            <div className="flex items-center justify-between mb-4">
              <Award className="w-8 h-8" aria-hidden="true" />
              <span className="text-3xl font-bold">Level 1</span>
            </div>
            <p className="text-sm text-accent-foreground/80 mb-2">
              Current Level
            </p>
            <Progress
              value={65}
              className="h-2"
              aria-label="65 percent to Level 2"
            />
            <p className="text-xs text-accent-foreground/80 mt-2">
              350 / 500 XP to Level 2
            </p>
          </Card>

          <Card className="p-6 bg-card text-card-foreground">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#3b82f6]/10 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-[#3b82f6]" />
              </div>
              <div>
                <p className="text-2xl font-bold">450</p>
                <p className="text-sm text-muted-foreground">Total Points</p>
              </div>
            </div>
            <p className="text-xs text-[#10b981] text-success flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +180 this week
            </p>
          </Card>

          <Card className="p-6 bg-card text-card-foreground">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#f97316]/10 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-[#f97316]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl font-bold">1</p>
                <p className="text-sm text-muted-foreground">Badge Earned</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate("achievements")}
              className="text-xs text-[#14b8a6] hover:underline"
            >
              View all badges →
            </button>
          </Card>

          <Card className="p-6 bg-card text-card-foreground">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#8b5cf6]/10 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#8b5cf6]" />
              </div>
              <div>
                <p className="text-2xl font-bold">2</p>
                <p className="text-sm text-muted-foreground">Projects Done</p>
              </div>
            </div>
            <p className="text-xs text-success">2 in progress</p>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-card text-card-foreground">
              <h3 className="font-semibold mb-4">Quick Filters</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      className="cursor-pointer hover:bg-[#14b8a6] hover:text-accent-foreground transition-colors"
                    >
                      Design
                    </Badge>
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-[#14b8a6] hover:text-accent-foreground transition-colors"
                    >
                      Development
                    </Badge>
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-[#14b8a6] hover:text-accent-foreground transition-colors"
                    >
                      Writing
                    </Badge>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Causes</p>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <Heart className="w-4 h-4 text-red-500" />
                      <span>Community</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <Globe className="w-4 h-4 text-[#14b8a6]" />
                      <span>Environment</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <Code className="w-4 h-4 text-[#3b82f6]" />
                      <span>Education</span>
                    </label>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium mb-2">Time Commitment</p>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input
                        type="radio"
                        name="time"
                        className="rounded-full"
                      />
                      <span>1-2 weeks</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input
                        type="radio"
                        name="time"
                        className="rounded-full"
                      />
                      <span>2-4 weeks</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input
                        type="radio"
                        name="time"
                        className="rounded-full"
                      />
                      <span>1+ month</span>
                    </label>
                  </div>
                </div>
              </div>

              <Button
                className="w-full mt-6 bg-[#14b8a6] hover:bg-[#14b8a6]/90"
                onClick={() => onNavigate("projects")}
              >
                Browse All Projects
              </Button>
            </Card>
          </div>

          {/* Projects Tabs */}
          <div className="lg:col-span-3">
            <Tabs
              defaultValue="recommended"
              className="w-full"
              aria-label="Student project tabs"
            >
              <TabsList className="w-full justify-start mb-6">
                <TabsTrigger
                  value="recommended"
                  className="flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" /> Recommended For You
                </TabsTrigger>
                <TabsTrigger value="active">
                  Active Projects ({activeProjects.length})
                </TabsTrigger>
                <TabsTrigger value="completed">
                  Completed ({completedProjects.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="recommended">
                <div className="space-y-4">
                  {recommendedProjects.map((project) => (
                    <Card
                      key={project.id}
                      className="p-6 hover:shadow-lg transition-shadow bg-card text-card-foreground"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg">
                              {project.title}
                            </h3>
                            <Badge className="bg-[#14b8a6] text-accent-foreground">
                              {project.match}% Match
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-3">
                            {project.organization}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {project.skills.map((skill) => (
                              <Badge key={skill} variant="secondary">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" /> {project.duration}
                            </span>
                            <Badge variant="outline">{project.cause}</Badge>
                          </div>
                        </div>
                        <Button
                          className="bg-[#14b8a6] hover:bg-[#14b8a6]/90"
                          onClick={() => onNavigate("project-detail", project)}
                        >
                          View Details <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="active">
                <div className="space-y-4">
                  {activeProjects.map((project) => (
                    <Card
                      key={project.id}
                      className="p-6 hover:shadow-lg transition-shadow bg-card text-card-foreground"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">
                            {project.title}
                          </h3>
                          <p className="text-primary mb-3">
                            {project.organization}
                          </p>

                          <div className="mb-3">
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-muted-foreground">
                                Progress
                              </span>
                              <span className="font-medium text-foreground">
                                {project.progress}%
                              </span>
                            </div>
                            <Progress
                              value={project.progress}
                              className="h-2"
                            />
                          </div>

                          <div className="flex items-center gap-4 text-sm">
                            <span className="text-muted-foreground">
                              Due:{" "}
                              <span className="font-medium text-foreground">
                                {project.dueDate}
                              </span>
                            </span>
                            <span className="text-muted-foreground">
                              Next:{" "}
                              <span className="font-medium text-[#14b8a6]">
                                {project.nextTask}
                              </span>
                            </span>
                          </div>
                        </div>
                        <Button
                          onClick={() => onNavigate("workspace", project)}
                          className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-primary-foreground"
                        >
                          Open Workspace
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="completed">
                <div className="space-y-4">
                  {completedProjects.map((project) => (
                    <Card
                      key={project.id}
                      className="p-6 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">
                            {project.title}
                          </h3>
                          <p className="text-secondary mb-3">
                            {project.organization}
                          </p>

                          <div className="flex items-center gap-2 mb-3">
                            <div className="flex">
                              {[...Array(project.rating)].map((_, i) => (
                                <Award
                                  key={i}
                                  className="w-4 h-4 text-[#f97316] fill-[#f97316]"
                                  aria-hidden="true"
                                />
                              ))}
                            </div>
                            <span className="text-sm text-foreground">
                              Completed {project.completedDate}
                            </span>
                          </div>

                          <p className="text-sm text-foreground italic">
                            "{project.testimonial}"
                          </p>
                        </div>
                        <Button
                          onClick={() => onNavigate("portfolio")}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                          View in Portfolio
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
