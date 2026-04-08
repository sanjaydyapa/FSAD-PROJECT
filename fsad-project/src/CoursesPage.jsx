import React, { useState, useEffect } from "react";
import { apiService } from './services/api.js';
import { DEMO_COURSES } from './data/demoData.js';

const CoursesPage = ({ onCourseSelect = () => {} }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await apiService.getCourses();
        setCourses(Array.isArray(data) && data.length > 0 ? data : DEMO_COURSES);
      } catch (err) {
        setCourses(DEMO_COURSES);
      } finally {
        setLoading(false);
      }
    };
    loadCourses();
  }, []);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (course.description?.toLowerCase() || '').includes(searchTerm.toLowerCase());

    if (filter === "enrolled") return course.progress > 0 && matchesSearch;     
    if (filter === "completed") return course.progress === 100 && matchesSearch;
    return matchesSearch;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="font-abel border-none text-4xl mb-3 text-on-surface">Program Catalog</h1>
          <p className="font-['Source_Sans_3'] text-slate-500 max-w-2xl leading-relaxed">
            Explore our curated selection of mastery tracks. Each program is designed to elevate your expertise through rigorous practice and guided implementation.
          </p>
        </div>
        <div className="text-right hidden md:block">
          <p className="font-abel text-2xl text-primary">{courses.length}</p>
          <p className="font-['Source_Sans_3'] text-xs uppercase tracking-widest text-slate-400">Available Tracks</p>
        </div>
      </div>

      {/* Controls & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
        <div className="flex w-full md:w-auto items-center space-x-2 md:space-x-6 overflow-x-auto whitespace-nowrap pb-2 md:pb-0">
          <button 
            onClick={() => setFilter("all")} 
            className={`font-['Source_Sans_3'] text-sm tracking-wide px-4 py-2 rounded-full transition-colors ${filter === 'all' ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-100'}`}>
            All Programs
          </button>
          <button 
            onClick={() => setFilter("enrolled")} 
            className={`font-['Source_Sans_3'] text-sm tracking-wide px-4 py-2 rounded-full transition-colors ${filter === 'enrolled' ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-100'}`}>
            My Programs
          </button>
          <button 
            onClick={() => setFilter("completed")} 
            className={`font-['Source_Sans_3'] text-sm tracking-wide px-4 py-2 rounded-full transition-colors ${filter === 'completed' ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-100'}`}>
            Completed
          </button>
        </div>
        
        <div className="relative w-full md:w-72">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
          <input 
            type="text" 
            placeholder="Search catalog..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-100 rounded-full py-3 pl-12 pr-4 font-['Source_Sans_3'] text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-slate-600 placeholder:text-slate-400 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-20 text-slate-400 font-['Source_Sans_3']">Loading catalog...</div>
      ) : filteredCourses.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-50">
          <span className="material-symbols-outlined text-4xl text-slate-300 mb-4 block">search_off</span>
          <p className="font-['Source_Sans_3'] text-slate-500">No programs found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div 
              key={course.id} 
              onClick={() => onCourseSelect(course.id)}
              className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(70,72,212,0.08)] transition-all duration-300 cursor-pointer flex flex-col h-full transform hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Category tag */}
              <div className="text-[10px] uppercase tracking-[0.2em] font-['Source_Sans_3'] text-primary font-semibold mb-4">
                {course.category || course.level || "Mastery Track"}
              </div>
              
              <h3 className="font-abel text-2xl mb-3 text-on-surface group-hover:text-primary transition-colors">{course.title}</h3>
              <p className="font-['Source_Sans_3'] text-slate-500 text-sm leading-relaxed mb-8 flex-grow">{course.description}</p>
              
              {course.progress > 0 && (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-['Source_Sans_3'] text-xs font-semibold text-slate-600">Progress</span>
                    <span className="font-['Source_Sans_3'] text-xs font-semibold text-primary">{course.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full primary-gradient rounded-full" style={{ width: course.progress + '%' }}></div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-6 border-t border-slate-50 mt-auto">
                <div className="flex space-x-4">
                  <div className="flex items-center text-slate-400 space-x-1.5">
                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                    <span className="font-['Source_Sans_3'] text-xs">{course.duration}</span>
                  </div>
                  <div className="flex items-center text-slate-400 space-x-1.5">
                    <span className="material-symbols-outlined text-[16px]">menu_book</span>
                    <span className="font-['Source_Sans_3'] text-xs">{course.lessons} Units</span>
                  </div>
                </div>
                
                <button className="w-10 h-10 rounded-full bg-[#f2f3ff] text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CoursesPage;
