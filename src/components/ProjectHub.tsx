import { useState, useMemo } from "react";
import { Search, Clock, MapPin, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface ProjectHubProps {
  onNavigate: (page: string, data?: any) => void;
}

export function ProjectHub({ onNavigate }: ProjectHubProps) {
  const [search, setSearch] = useState("");
  const [causeFilter, setCauseFilter] = useState("all");
  const [durationFilter, setDurationFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Community Garden Website Design",
      organization: "Green Future Initiative",
      description:
        "Create a welcoming website for our new community garden project to attract volunteers and share resources.",
      cause: "Environment",
      skills: ["UI/UX Design", "Figma", "Web Design"],
      duration: "2-3 weeks",
      location: "Remote",
      match: 95,
      applicants: 3,
    },
    {
      id: 2,
      title: "Social Media Content Calendar",
      organization: "Youth Mentorship Alliance",
      description:
        "Develop a 3-month content strategy and calendar for our youth mentorship programs.",
      cause: "Education",
      skills: ["Content Strategy", "Social Media", "Graphic Design"],
      duration: "1-2 weeks",
      location: "Remote",
      match: 92,
      applicants: 5,
    },
    {
      id: 3,
      title: "Donation Tracker App Prototype",
      organization: "Local Food Bank",
      description:
        "Design and prototype a mobile app to help donors track their contributions and impact.",
      cause: "Hunger Relief",
      skills: ["Web Development", "React", "UI Design"],
      duration: "3-4 weeks",
      location: "Hybrid",
      match: 88,
      applicants: 2,
    },
    {
      id: 8,
      title: "Environmental Education Workshop Materials",
      organization: "Eco Warriors Youth",
      description:
        "Create engaging presentation materials for middle school environmental workshops.",
      cause: "Environment",
      skills: ["Graphic Design", "Education", "PowerPoint"],
      duration: "1-2 weeks",
      location: "Remote",
      match: 85,
      applicants: 4,
    },
    {
      id: 9,
      title: "Senior Tech Support Guide",
      organization: "Senior Community Center",
      description:
        "Design an easy-to-follow illustrated guide for seniors learning to use smartphones.",
      cause: "Community",
      skills: ["Technical Writing", "Illustration", "User Education"],
      duration: "2-3 weeks",
      location: "Remote",
      match: 82,
      applicants: 1,
    },
    {
      id: 10,
      title: "Nonprofit Brand Identity",
      organization: "Hope Housing Initiative",
      description:
        "Develop a complete brand identity including logo, colors, and style guide for our housing nonprofit.",
      cause: "Housing",
      skills: ["Branding", "Graphic Design", "Illustrator"],
      duration: "3-4 weeks",
      location: "Remote",
      match: 79,
      applicants: 6,
    },
  ];

  // 🔍 FILTERING LOGIC
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.organization.toLowerCase().includes(search.toLowerCase()) ||
        project.skills.join(" ").toLowerCase().includes(search.toLowerCase());

      const matchesCause =
        causeFilter === "all" || project.cause.toLowerCase() === causeFilter;

      const matchesDuration =
        durationFilter === "all" || project.duration.includes(durationFilter);

      return matchesSearch && matchesCause && matchesDuration;
    });
  }, [search, causeFilter, durationFilter, projects]);

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Browse Projects</h1>
          <p className="text-muted-foreground">
            Find the perfect micro-internship to make an impact
          </p>
        </div>

        {/* Search & Filters */}
        <Card className="p-6 mb-8 bg-card text-card-foreground">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search Bar */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search projects, organizations, or skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-input text-foreground border-border"
              />
            </div>

            {/* Cause Filter */}
            <Select value={causeFilter} onValueChange={setCauseFilter}>
              <SelectTrigger className="bg-input text-foreground border-border">
                <SelectValue placeholder="Cause" />
              </SelectTrigger>
              <SelectContent className="bg-card text-card-foreground">
                <SelectItem value="all">All Causes</SelectItem>
                <SelectItem value="environment">Environment</SelectItem>
                <SelectItem value="education">Education</SelectItem>
                <SelectItem value="community">Community</SelectItem>
                <SelectItem value="hunger relief">Hunger Relief</SelectItem>
                <SelectItem value="housing">Housing</SelectItem>
              </SelectContent>
            </Select>

            {/* Duration Filter */}
            <Select value={durationFilter} onValueChange={setDurationFilter}>
              <SelectTrigger className="bg-input text-foreground border-border">
                <SelectValue placeholder="Duration" />
              </SelectTrigger>
              <SelectContent className="bg-card text-card-foreground">
                <SelectItem value="all">Any Duration</SelectItem>
                <SelectItem value="1-2">1-2 weeks</SelectItem>
                <SelectItem value="2-3">2-3 weeks</SelectItem>
                <SelectItem value="3-4">3-4 weeks</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Projects Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              {filteredProjects.length} projects available
            </p>
          </div>

          <div className="space-y-4">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="p-6 hover:shadow-lg transition-all cursor-pointer group bg-card text-card-foreground"
                onClick={() => onNavigate("project-detail", project)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg group-hover:text-[#14b8a6] transition-colors">
                            {project.title}
                          </h3>

                          {project.match >= 90 && (
                            <Badge className="bg-[#14b8a6] text-accent-foreground">
                              Recommended
                            </Badge>
                          )}
                        </div>

                        <p className="text-muted-foreground mb-3">
                          {project.organization}
                        </p>
                      </div>
                    </div>

                    <p className="text-foreground/80 mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {project.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {project.location}
                      </span>
                      <Badge variant="outline">{project.cause}</Badge>
                      <span>{project.applicants} applicants</span>
                    </div>
                  </div>

                  <Button
                    className="bg-[#14b8a6] hover:bg-[#14b8a6]/90 text-accent-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e: any) => {
                      e.stopPropagation();
                      onNavigate("project-detail", project);
                    }}
                  >
                    View Details
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More */}
          {/* <div className="mt-8 text-center">
            <Button variant="outline" size="lg">
              Load More Projects
            </Button>
          </div> */}
        </div>
      </div>
    </div>
  );
}
