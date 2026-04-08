import React, { useState, useEffect } from "react";
import "./App.css";
import CoursesPage from "./CoursesPage";
import CourseDetail from "./CourseDetail";
import AnalyticsPage from "./AnalyticsPage";
import SettingsPage from "./SettingsPage";
import { apiService } from "./services/api.js";

const Dashboard = ({ onLogout, selectedCourse, onCourseSelect, onCourseClose }) => {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [studentData, setStudentData] = useState(null);
  const [dashboardStats, setDashboardStats] = useState({ completed: 0, inProgress: 0, totalHours: 0 });
  const [recentActivity, setRecentActivity] = useState([]);
  
  useEffect(() => {
    const loadData = async () => {
      try {
        const dashboardData = await apiService.getDashboardData();
        setStudentData(dashboardData.student);
        setDashboardStats(dashboardData.stats || { completed: 0, inProgress: 0, totalHours: 0 });
        setRecentActivity(dashboardData.recentActivity || []);
      } catch(e){}
    };
    loadData();
  }, []);

  const studentName = studentData?.name || "Sanjay";

  // Menu items config
  const navItems = [
    { id: "dashboard", label: "Home", icon: "dashboard" },
    { id: "courses", label: "Courses", icon: "auto_stories" },
    { id: "mylearning", label: "My Learning", icon: "school" },
    { id: "settings", label: "Settings", icon: "settings" }
  ];

  const handleNavClick = (id) => {
    if (selectedCourse) onCourseClose();
    setCurrentPage(id);
  };

  const navClass = (id) => {
    const isActive = currentPage === id && !selectedCourse;
    if (isActive) {
      return `flex items-center space-x-3 px-4 py-3 bg-white text-[#4648d4] rounded-xl shadow-[0_4px_12px_rgba(70,72,212,0.08)] -translate-y-[2px] transition-all font-['Source_Sans_3'] text-sm tracking-wide w-full`;
    }
    return `flex items-center space-x-3 px-4 py-3 text-slate-500 hover:bg-slate-200/50 rounded-xl hover:translate-x-1 transition-transform duration-200 font-['Source_Sans_3'] text-sm tracking-wide w-full`;
  };

  const renderContent = () => {
    if (selectedCourse) {
      return <CourseDetail courseId={selectedCourse} onBack={onCourseClose} />;
    }
    switch (currentPage) {
      case "courses":
        return <CoursesPage onCourseSelect={onCourseSelect} />;
      case "mylearning":
        return <AnalyticsPage />;
      case "settings":
        return <SettingsPage />;
      case "dashboard":
        return (
          <div className="p-8">
            <h2 className="font-abel text-3xl mb-2 text-on-surface">Welcome back, {studentName}</h2>
            <p className="text-slate-500 mb-8 font-['Source_Sans_3']">Here is an overview of your learning progress.</p>
            {/* Minimal Dashboard stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                <div className="text-4xl font-abel text-primary mb-2">{dashboardStats.completed}</div>
                <div className="text-sm font-['Source_Sans_3'] text-slate-500">Courses Completed</div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                <div className="text-4xl font-abel text-warning mb-2">{dashboardStats.inProgress}</div>
                <div className="text-sm font-['Source_Sans_3'] text-slate-500">Courses In Progress</div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                <div className="text-4xl font-abel text-secondary mb-2">{dashboardStats.totalHours}</div>
                <div className="text-sm font-['Source_Sans_3'] text-slate-500">Hours Invested</div>
              </div>
            </div>
            
            <h3 className="font-abel text-2xl mt-12 mb-6">Recent Activity</h3>
            <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
               {recentActivity.length > 0 ? (
                <ul className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <li key={index} className="flex items-center gap-3 font-['Source_Sans_3'] text-slate-600">
                      <span className="material-symbols-outlined text-primary text-[18px]">task_alt</span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
               ) : (
                <p className="font-['Source_Sans_3'] text-slate-500">No recent activity available yet.</p>
               )}
            </div>
          </div>
        );
      default:
        return <div className="p-8 font-['Source_Sans_3'] text-slate-500">Page under construction...</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar based exactly on Stitch output */}
      <aside className="h-screen w-64 fixed left-0 top-0 border-none bg-[#f2f3ff] flex flex-col p-6 space-y-8 z-50 overflow-y-auto">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl primary-gradient flex items-center justify-center text-white">
            <span className="material-symbols-outlined">school</span>
          </div>
          <div>
            <h1 className="font-abel text-xl tracking-tighter text-primary">The Atelier</h1>
            <p className="font-['Source_Sans_3'] text-[10px] uppercase tracking-[0.2em] text-slate-500">Mastery Program</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map(item => (
            <button key={item.id} onClick={() => handleNavClick(item.id)} className={navClass(item.id)}>
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="pt-6 mt-6 border-t border-slate-200 space-y-2">
          <button className="flex items-center space-x-3 px-4 py-3 text-slate-500 hover:bg-slate-200/50 rounded-xl transition-transform duration-200 font-['Source_Sans_3'] text-sm tracking-wide w-full">
            <span className="material-symbols-outlined">contact_support</span>
            <span>Support</span>
          </button>
          <button onClick={onLogout} className="flex items-center space-x-3 px-4 py-3 text-slate-500 hover:bg-slate-200/50 rounded-xl hover:translate-x-1 transition-transform duration-200 font-['Source_Sans_3'] text-sm tracking-wide w-full">
            <span className="material-symbols-outlined">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 min-h-screen">
        <header className="w-full sticky top-0 z-40 bg-background/80 backdrop-blur-md flex justify-between items-center px-8 py-4">
          <div className="flex items-center space-x-8">
            <span className="font-['Abel'] text-2xl tracking-[0.1em] uppercase text-primary">Academic Atelier</span>
          </div>
          <div className="flex items-center space-x-6">
            <button className="relative text-slate-400 hover:text-[#4648d4] transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white overflow-hidden shadow-[0_4px_12px_rgba(70,72,212,0.3)]">
              <span className="material-symbols-outlined">person</span>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl animate-fade-in">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
