import { ThemeToggle } from "./ThemeToggle";
import { Bell, User } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useAuth } from "../contexts/AuthContext";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  userType?: "student" | "partner";
}

export function Navigation({
  currentPage,
  onNavigate,
  userType = "student",
}: NavigationProps) {
  const { user, signOut } = useAuth();
  
  const handleSignOut = () => {
    signOut();
    onNavigate("landing");
  };
  
  const displayName = user 
    ? `${user.firstName}${user.lastName ? ` ${user.lastName}` : ''}`
    : userType === "student" ? "Ed" : "Green Future Org";

  return (
    <nav className="border-b border-border bg-card sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate("landing")}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 rounded-lg bg-[#14b8a6] flex items-center justify-center">
                <span className="text-white font-semibold">CS</span>
              </div>
              <span className="font-semibold text-foreground">Civic Solvers</span>
            </button>

            {/* Nav Links */}
            {currentPage !== "landing" && (
              <div className="hidden md:flex items-center gap-6">
                {userType === "student" ? (
                  <>
                    <button
                      onClick={() => onNavigate("dashboard")}
                      className={`transition-colors ${
                        currentPage === "dashboard"
                          ? "text-[#14b8a6]"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Dashboard
                    </button>

                    <button
                      onClick={() => onNavigate("projects")}
                      className={`transition-colors ${
                        currentPage === "projects"
                          ? "text-[#14b8a6]"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Browse Projects
                    </button>

                    <button
                      onClick={() => onNavigate("portfolio")}
                      className={`transition-colors ${
                        currentPage === "portfolio"
                          ? "text-[#14b8a6]"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Portfolio
                    </button>

                    <button
                      onClick={() => onNavigate("achievements")}
                      className={`transition-colors ${
                        currentPage === "achievements"
                          ? "text-[#14b8a6]"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Achievements
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => onNavigate("partner-dashboard")}
                      className={`transition-colors ${
                        currentPage === "partner-dashboard"
                          ? "text-[#14b8a6]"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Dashboard
                    </button>

                    <button
                      onClick={() => onNavigate("projects")}
                      className={`transition-colors ${
                        currentPage === "projects"
                          ? "text-[#14b8a6]"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Projects
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {currentPage !== "landing" && (
              <>
                <ThemeToggle />

                {/* Notifications */}
                <button className="relative p-2 hover:bg-foreground/10 rounded-lg transition-colors">
                  <Bell className="w-5 h-5 text-foreground" aria-label="Notifications" role="img"/>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#f97316] rounded-full" aria-hidden="true"></span>
                </button>

                {/* User Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 p-2 hover:bg-muted rounded-lg transition-colors">
                      <div className="w-8 h-8 bg-[#14b8a6] rounded-full flex items-center justify-center">
                        <User className="w-4 h-4" aria-label="User menu" role="img"/>
                      </div>
                    </button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-56 bg-card">
                    <DropdownMenuLabel className="text-foreground">
                      {displayName}
                    </DropdownMenuLabel>
                    {user?.email && (
                      <p className="text-xs text-muted-foreground px-2 py-1">
                        {user.email}
                      </p>
                    )}

                    <DropdownMenuSeparator />

                    <DropdownMenuItem className="text-foreground">
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-foreground">
                      Settings
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                      onClick={handleSignOut}
                      className="text-foreground"
                    >
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}

            {/* Landing Page CTA */}
            {currentPage === "landing" && (
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <Button variant="ghost" onClick={() => onNavigate("signin")}>
                  Sign In
                </Button>
                <Button
                  onClick={() => onNavigate("signup")}
                  className="bg-[#14b8a6] hover:bg-[#14b8a6]/90 text-primary-foreground px-8"
                >
                  Get Started
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}