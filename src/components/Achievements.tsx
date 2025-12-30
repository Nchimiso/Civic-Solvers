import {
  Award,
  TrendingUp,
  Target,
  Zap,
  Heart,
  Rocket,
  Star,
  Trophy,
  Crown,
  Sparkles,
} from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

interface AchievementsProps {
  onNavigate: (page: string) => void;
}

export function Achievements({ onNavigate }: AchievementsProps) {
  const earnedBadges = [
    {
      id: 1,
      name: "First Project",
      description: "Completed your first community project",
      icon: Rocket,
      color: "bg-[#f97316]",
      earnedDate: "Sep 2025",
      rarity: "Common",
    },
  ];

  const lockedBadges = [
    {
      id: 2,
      name: "Quick Delivery",
      description: "Completed a project ahead of schedule",
      icon: Zap,
      color: "bg-[#eab308]",
      earnedDate: "Sep 2025",
      rarity: "Uncommon",
    },
    {
      id: 3,
      name: "5-Star Rating",
      description: "Received a perfect rating from a partner",
      icon: Star,
      color: "bg-[#14b8a6]",
      earnedDate: "Sep 2025",
      rarity: "Rare",
    },
    {
      id: 4,
      name: "Community Impact",
      description: "Made a measurable impact on community",
      icon: Heart,
      color: "bg-[#eab308]",
      earnedDate: "Sep 2025",
      rarity: "Uncommon",
    },
    {
      id: 5,
      name: "Environment Champion",
      description: "Completed 3 environmental projects",
      icon: Target,
      color: "bg-[#10b981]",
      earnedDate: "Aug 2025",
      rarity: "Rare",
    },
    {
      id: 6,
      name: "Creative Excellence",
      description: "Outstanding creative work recognized",
      icon: Sparkles,
      color: "bg-[#8b5cf6]",
      earnedDate: "Aug 2025",
      rarity: "Epic",
    },
    {
      id: 7,
      name: "Team Player",
      description: "Successfully collaborated with mentors",
      icon: Award,
      color:  "bg-[#3b82f6]",
      earnedDate: "Aug 2025",
      rarity: "Common",
    },
    {
      id: 8,
      name: "Rising Star",
      description: "Earned 2000+ points in one month",
      icon: TrendingUp,
      color: "bg-[#f97316]",
      earnedDate: "Oct 2025",
      rarity: "Rare",
    },
    {
      id: 9,
      name: "Streak Master",
      description: "5 weeks of consistent activity",
      icon: Trophy,
      color: "bg-[#eab308]",
      earnedDate: "Oct 2025",
      rarity: "Uncommon",
    },
    {
      id: 10,
      name: "Impact Leader",
      description: "Projects reached 1000+ people",
      icon: Crown,
      color: "bg-[#8b5cf6]",
      earnedDate: "Sep 2025",
      rarity: "Epic",
    },
    {
      id: 11,
      name: "Mentor",
      description: "Guide another student through a project",
      icon: Award,
      requirement: "Help 1 student",
    },
    {
      id: 12,
      name: "Portfolio Pro",
      description: "Complete 10 projects",
      icon: Target,
      requirement: "2 more projects needed",
    },
    {
      id: 13,
      name: "Community Legend",
      description: "Reach Level 10",
      icon: Crown,
      requirement: "Reach Level 10",
    },
  ];

  const milestones = [
    {
      level: 1,
      name: "Newcomer",
      completed: true,
      xp: 100,
    },
    {
      level: 2,
      name: "Explorer",
      completed: false,
      xp: 200,
    },
    {
      level: 3,
      name: "Contributor",
      completed: false,
      xp: 300,
    },
    {
      level: 4,
      name: "Achiever",
      completed: false,
      xp: 400,
    },
    {
      level: 5,
      name: "Impact Maker",
      completed: false,
      xp: 500,
    },
    {
      level: 6,
      name: "Champion",
      completed: false,
      xp: 600,
    },
    {
      level: 7,
      name: "Leader",
      completed: false,
      xp: 700,
    },
    {
      level: 8,
      name: "Expert",
      completed: false,
      xp: 800,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-foreground">
            Achievements & Rewards
          </h1>
          <p className="text-muted-foreground">
            Track your progress and celebrate your impact
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 bg-[#14b8a6] text-primary-foreground">
            <div className="flex items-center justify-between mb-4">
              <Trophy className="w-10 h-10" aria-label="Current level trophy icon" role="img" />
              <div className="text-right">
                <p className="text-4xl font-bold">Level 1</p>
                <p className="text-sm opacity-80">Current Level</p>
              </div>
            </div>
            <div className="mt-4">
              <Progress value={65} className="h-2" />
              <p className="text-xs opacity-80 mt-2">350 / 500 XP to Level 2</p>
            </div>
          </Card>

          {/* CARD 2 */}
          <Card className="p-6 bg-card text-card-foreground">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-[#f97316]/10 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-[#f97316]" aria-label="Badges earned icon" role="img" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">1</p>
                <p className="text-sm text-muted-foreground">Badges Earned</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Out of 25 total badges
            </p>
          </Card>

          {/* CARD 3 */}
          <Card className="p-6 bg-card text-card-foreground">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-[#3b82f6]/10 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-[#3b82f6]" aria-label="Total points earned icon" role="img"/>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">450</p>
                <p className="text-sm text-muted-foreground">Total Points</p>
              </div>
            </div>
            <p className="text-xs text-[#10b981] flex items-center gap-1 mt-2">
              <TrendingUp className="w-3 h-3" />
              +180 this week
            </p>
          </Card>

          {/* CARD 4 */}
          <Card className="p-6 bg-card text-card-foreground">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-[#10b981]/10 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-[#10b981]" aria-label="Number of people impacted icon" role="img"/>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">1.2K</p>
                <p className="text-sm text-muted-foreground">People Impacted</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Across all projects
            </p>
          </Card>
        </div>

        {/* Level Progress */}
        <Card className="p-8 mb-12 bg-[#14b8a6]/5 text-foreground">
          <h2 className="text-2xl font-bold mb-6">Your Journey</h2>
          <div className="relative">
            <div className="flex justify-between items-center mb-4">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.level}
                  className="flex flex-col items-center relative"
                >
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center border-4 ${
                      milestone.completed
                        ? "bg-[#14b8a6] border-card-foreground shadow-lg"
                        : "bg-foreground border-border"
                    }`}
                  >
                    {milestone.completed ? (
                      <Trophy className="w-8 h-8" />
                    ) : (
                      <span className="font-bold">
                        {milestone.level}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs mt-2 ${
                      milestone.completed
                        ? "text-foreground font-medium"
                        : "text-muted-foreground"
                    }`}
                  >
                    {milestone.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Lvl {milestone.level}
                  </p>

                  {index < milestones.length - 1 && (
                    <div
                      className={`absolute top-8 left-16 w-20 h-1 ${
                        milestone.completed &&
                        milestones[index + 1].completed
                          ? "bg-[#14b8a6]"
                          : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Earned Badges */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Earned Badges
          </h2>
          <div className="grid md:grid-cols-5 gap-6">
            {earnedBadges.map((badge) => {
              const IconComponent = badge.icon;
              return (
                <Card
                  key={badge.id}
                  className="p-6 hover:scale-105 transition-transform cursor-pointer group"
                >
                  <div className="text-center">
                    <div
                      className={`w-20 h-20 ${badge.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <IconComponent className="w-10 h-10" aria-label={`${badge.name} badge icon`} role="img"/>
                    </div>
                    <h3 className="font-semibold mb-2">{badge.name}</h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      {badge.description}
                    </p>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        badge.rarity === "Epic"
                          ? "border-[#8b5cf6] text-[#8b5cf6]"
                          : badge.rarity === "Rare"
                          ? "border-[#14b8a6] text-[#14b8a6]"
                          : badge.rarity === "Uncommon"
                          ? "border-[#3b82f6] text-[#3b82f6]"
                          : "border-border text-foreground"
                      }`}
                    >
                      {badge.rarity}
                    </Badge>
                    <p className="text-xs text-foreground mt-2">
                      Earned {badge.earnedDate}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Locked Badges */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Available Badges
          </h2>
          <div className="grid md:grid-cols-5 gap-6">
            {lockedBadges.map((badge) => {
              const IconComponent = badge.icon;
              return (
                <Card className="p-6 bg-foreground border-2 border-dashed border-foreground">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 opacity-50">
                      <IconComponent className="w-10 h-10"  aria-label={`${badge.name} locked badge icon`} role="img"/>
                    </div>
                    <h3 className="font-semibold mb-2 text-foreground">
                      {badge.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-3">
                      {badge.description}
                    </p>
                    <Badge
                      variant="outline"
                      className="text-xs border-border text-muted-foreground"
                    >
                      Locked
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-2">
                      {badge.requirement}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Leaderboard */}
        <Card className="p-8 mt-12 bg-[#f97316]/5 text-foreground">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">This Week's Top Contributors</h2>
            <Badge className="bg-[#f97316] text-primary-foreground">
              You're #3
            </Badge>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
              <div className="w-10 h-10 bg-[#eab308] rounded-full flex items-center justify-center">
                <Crown className="w-5 h-5" aria-label="Top contributor ranked first" role="img"/>
              </div>
              <div className="flex-1">
                <p className="font-medium">Nur</p>
                <p className="text-sm text-muted-foreground">
                  Level 1 • 700 points
                </p>
              </div>
              <Badge className="bg-[#eab308] text-primary-foreground">#1</Badge>
            </div>

            <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
              <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                <Trophy className="w-5 h-5" aria-label="Top contributor ranked second" role="img" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Farhan</p>
                <p className="text-sm text-muted-foreground">
                  Level 1 • 620 points
                </p>
              </div>
              <Badge className="bg-primary text-primary-foreground">#2</Badge>
            </div>

            <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
              <div className="w-10 h-10 bg-[#f97316] rounded-full flex items-center justify-center">
                <Award className="w-5 h-5" aria-label="Top contributor ranked third" role="img" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Ed</p>
                <p className="text-sm text-muted-foreground">
                  Level 1 • 450 points
                </p>
              </div>
              <Badge className="bg-[#f97316] text-primary-foreground">#3</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
