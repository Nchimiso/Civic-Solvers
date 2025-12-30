import { useState } from "react";
import { useAuth } from "./contexts/AuthContext";
import { Navigation } from "./components/Navigation";
import { LandingPage } from "./components/LandingPage";
import { StudentDashboard } from "./components/StudentDashboard";
import { ProjectHub } from "./components/ProjectHub";
import { ProjectDetail } from "./components/ProjectDetail";
import { SmartWorkspace } from "./components/SmartWorkspace";
import { Portfolio } from "./components/Portfolio";
import { Achievements } from "./components/Achievements";
import { SignIn } from "./components/SignIn";
import { SignUp } from "./components/SignUp";

export default function App() {
  const { isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [previousPage, setPreviousPage] = useState<string>('landing');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [userType, setUserType] = useState<'student' | 'partner'>('student');
  const [activeProjects, setActiveProjects] = useState<any[]>([
    {
      id: 4,
      title: "Youth Program Branding",
      organization: "City Recreation Center",
      progress: 65,
      dueDate: "Oct 20, 2025",
      nextTask: "Submit logo variations",
    },
    {
      id: 5,
      title: "Environmental Impact Report",
      organization: "Clean Water Coalition",
      progress: 30,
      dueDate: "Oct 25, 2025",
      nextTask: "Research data collection",
    },
  ]);

  const handleNavigation = (page: string, data?: any) => {
    setPreviousPage(currentPage);
    setCurrentPage(page);
    
    if (data) {
      setSelectedProject(data);
    }
    
    // Set user type based on page
    if (page === 'partner-dashboard') {
      setUserType('partner');
    } else if (page === 'dashboard' || page === 'projects' || page === 'portfolio' || page === 'achievements') {
      setUserType('student');
    }
  };

  const handleBack = () => {
    setCurrentPage(previousPage);
  };

  const handleApplyProject = (project: any) => {
    const isAlreadyActive = activeProjects.some(p => p.id === project.id);
    
    if (!isAlreadyActive) {
      const newActiveProject = {
        ...project,
        progress: 0,
        dueDate: calculateDueDate(project.duration),
        nextTask: "Start initial research",
      };
      setActiveProjects([...activeProjects, newActiveProject]);
    }
    
    handleNavigation('dashboard');
  };

  const calculateDueDate = (duration: string): string => {
    const today = new Date();
    let daysToAdd = 14; // default 2 weeks
    
    if (duration.includes('1-2')) daysToAdd = 14;
    else if (duration.includes('2-3')) daysToAdd = 21;
    else if (duration.includes('3-4')) daysToAdd = 28;
    else if (duration.includes('4+')) daysToAdd = 35;
    
    const dueDate = new Date(today.getTime() + daysToAdd * 24 * 60 * 60 * 1000);
    return dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Handle navigation with authentication check
  const handleNavigationWithAuth = (page: string, data?: any) => {
    // Pages that require authentication
    const protectedPages = ['dashboard', 'projects', 'portfolio', 'achievements', 'workspace'];
    
    if (protectedPages.includes(page) && !isAuthenticated) {
      setCurrentPage('signin');
      return;
    }
    
    handleNavigation(page, data);
  };

  // Handle switching between sign in and sign up
  const handleSwitchToSignUp = () => {
    setCurrentPage('signup');
  };

  const handleSwitchToSignIn = () => {
    setCurrentPage('signin');
  };

  return (
    <div className="min-h-screen bg-white">
      {currentPage !== 'signin' && currentPage !== 'signup' && (
        <Navigation 
          currentPage={currentPage} 
          onNavigate={handleNavigationWithAuth}
          userType={userType}
        />
      )}
      
      {currentPage === 'landing' && (
        <LandingPage onNavigate={handleNavigationWithAuth} />
      )}
      
      {currentPage === 'signin' && (
        <SignIn 
          onNavigate={handleNavigationWithAuth}
          onSwitchToSignUp={handleSwitchToSignUp}
        />
      )}
      
      {currentPage === 'signup' && (
        <SignUp 
          onNavigate={handleNavigationWithAuth}
          onSwitchToSignIn={handleSwitchToSignIn}
        />
      )}
      
      {currentPage === 'dashboard' && isAuthenticated && (
        <StudentDashboard 
          onNavigate={handleNavigationWithAuth} 
          activeProjects={activeProjects}
        />
      )}
      
      {currentPage === 'projects' && isAuthenticated && (
        <ProjectHub onNavigate={handleNavigationWithAuth} />
      )}
      
      {currentPage === 'project-detail' && selectedProject && isAuthenticated && (
        <ProjectDetail 
          project={selectedProject}
          onNavigate={handleNavigationWithAuth}
          onBack={handleBack}
          onApply={handleApplyProject}
        />
      )}
      
      {currentPage === 'workspace' && isAuthenticated && (
        <SmartWorkspace 
          project={selectedProject || { title: "Youth Program Branding", organization: "City Recreation Center" }}
          onBack={handleBack}
        />
      )}
      
      {currentPage === 'portfolio' && isAuthenticated && (
        <Portfolio onNavigate={handleNavigationWithAuth} />
      )}
      
      {currentPage === 'achievements' && isAuthenticated && (
        <Achievements onNavigate={handleNavigationWithAuth} />
      )}
      
    </div>
  );
}
