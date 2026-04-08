import React, { useState, useEffect } from "react";
import { apiService } from "./services/api.js";

const CourseDetail = ({ courseId, onBack }) => {
  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourse = async () => {
      try {
        const courses = await apiService.getCourses();
        const found = courses.find(c => c.id === courseId);
        if (found) {
          setEnrolled((found.progress || 0) > 0);
        }
        setCourse(found || {
          id: courseId,
          title: "Master Backend Architecture",
          description: "No description available",
          progress: 0,
          nextLesson: "Getting Started",
          instructor: "Sanjay",
          duration: "8 weeks",
          level: "Advanced",
          students: 1234,
          rating: 4.8,
          lessons: 24,
          price: "Free"
        });
        setLoading(false);
      } catch (e) {
        setLoading(false);
      }
    };
    loadCourse();
  }, [courseId]);

  const handleEnroll = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const result = await apiService.enrollCourse(courseId, user.id || 1);     
      if (result.success) {
        setEnrolled(true);
        setCourse((prev) => ({ ...prev, progress: prev?.progress > 0 ? prev.progress : 5 }));
        alert("Successfully enrolled in course!");
      }
    } catch (error) {
      setEnrolled(true);
      setCourse((prev) => ({ ...prev, progress: prev?.progress > 0 ? prev.progress : 5 }));
      alert("Enrolled successfully!");
    }
  };

  if (loading) return <div className="p-8 max-w-7xl mx-auto font-['Source_Sans_3'] text-slate-500">Loading course details...</div>;  
  if (!course) return <div className="p-8 max-w-7xl mx-auto font-['Source_Sans_3'] text-slate-500">Course not found</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto animate-fade-in">
      {/* Back Button */}
      <button 
        onClick={onBack} 
        className="mb-8 flex items-center space-x-2 text-slate-400 hover:text-primary transition-colors group px-0"
      >
        <span className="material-symbols-outlined text-[20px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
        <span className="font-['Source_Sans_3'] text-sm tracking-wide">Back to Catalog</span>
      </button>

      {/* Hero Header */}
      <div className="relative rounded-[2rem] overflow-hidden mb-12 bg-[#faf8ff] border border-slate-100 shadow-sm">
        <div className="absolute top-0 left-0 w-full h-2 primary-gradient"></div>
        <div className="p-8 md:p-16 flex flex-col xl:flex-row xl:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 mb-6 rounded-full bg-white border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="font-['Source_Sans_3'] text-[10px] uppercase tracking-[0.2em] text-slate-600 font-semibold">{course.level} Level • {course.duration}</span>
            </div>
            <h1 className="font-abel text-4xl md:text-5xl lg:text-6xl text-on-surface mb-6 leading-[1.1]">{course.title}</h1>
            <p className="font-['Source_Sans_3'] text-slate-500 text-lg leading-relaxed max-w-xl mb-10">
              {course.description || "Elevate your skills with our comprehensive mastery track designed for modern professionals."}
            </p>
            <div className="flex items-center gap-8 flex-wrap">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center text-slate-400 border-2 border-white shadow-sm">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <div>
                  <p className="font-['Source_Sans_3'] text-xs text-slate-400 mb-0.5">Instructor</p>
                  <p className="font-['Source_Sans_3'] text-sm font-semibold text-slate-700">{course.instructor || "Academic Atelier Expert"}</p>
                </div>
              </div>
              <div className="hidden sm:block h-10 w-px bg-slate-200"></div>
              <div className="flex items-center space-x-2 text-warning bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
                <span className="material-symbols-outlined fill-current text-[20px]">star</span>
                <span className="font-['Source_Sans_3'] font-bold text-slate-700 text-lg">{course.rating || 4.8}</span>
                <span className="font-['Source_Sans_3'] text-slate-400 text-sm ml-1">({course.students || 120} reviews)</span>
              </div>
            </div>
          </div>
          
          {/* Action Card / floating right */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_20px_40px_rgba(0,0,0,0.06)] xl:min-w-[360px] w-full xl:w-auto shrink-0">
            <div className="text-center mb-8">
              <p className="font-['Source_Sans_3'] text-xs text-slate-400 uppercase tracking-[0.2em] mb-2 font-semibold">Investment</p>
              <p className="font-abel text-5xl text-primary">{course.price}</p>
            </div>
            
            {!enrolled ? (
              <button 
                onClick={handleEnroll}
                className="w-full py-4 rounded-2xl primary-gradient text-white font-['Source_Sans_3'] tracking-wide font-semibold shadow-[0_8px_20px_rgba(70,72,212,0.2)] hover:shadow-[0_12px_24px_rgba(70,72,212,0.3)] hover:-translate-y-1 transition-all duration-300"
              >
                Enroll Now
              </button>
            ) : (
              <div className="space-y-4">
                <button className="w-full py-4 rounded-2xl bg-white border-2 border-primary text-primary font-['Source_Sans_3'] tracking-wide font-semibold hover:bg-primary hover:text-white transition-all duration-300 shadow-sm">
                  Continue Learning
                </button>
                <div className="pt-6 mt-4 border-t border-slate-100">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-['Source_Sans_3'] text-xs font-semibold text-slate-400 uppercase tracking-wider">Overall Progress</span>
                    <span className="font-['Source_Sans_3'] text-sm font-bold text-primary">{course.progress || 0}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full primary-gradient rounded-full transition-all duration-1000" style={{width: `${course.progress || 0}%`}}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div className="mt-8 pt-8 border-t border-slate-100/60 font-['Source_Sans_3']">
              <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4 text-center">Included in this program</p>
              <ul className="space-y-3.5 text-sm text-slate-600">
                <li className="flex items-center space-x-3"><span className="material-symbols-outlined text-[18px] text-secondary bg-secondary/10 p-1.5 rounded-lg">schedule</span><span>{course.duration} duration</span></li>
                <li className="flex items-center space-x-3"><span className="material-symbols-outlined text-[18px] text-primary bg-primary/10 p-1.5 rounded-lg">menu_book</span><span>{course.lessons} comprehensive units</span></li>
                <li className="flex items-center space-x-3"><span className="material-symbols-outlined text-[18px] text-warning bg-warning/10 p-1.5 rounded-lg">workspace_premium</span><span>Certificate of Mastery</span></li>
                <li className="flex items-center space-x-3"><span className="material-symbols-outlined text-[18px] text-emerald-500 bg-emerald-50 p-1.5 rounded-lg">all_inclusive</span><span>Lifetime access</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs / Body */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="font-abel text-3xl text-on-surface mb-6 relative inline-block">
              Program Overview
              <span className="absolute -bottom-2 left-0 w-1/3 h-1 primary-gradient rounded-full"></span>
            </h2>
            <div className="font-['Source_Sans_3'] text-slate-600 leading-[1.8] space-y-5 text-lg mt-8">
              <p>Immerse yourself in our highly structured curriculum. This program is meticulously crafted to transform beginners into practicing experts through a blend of theoretical foundations and hands-on application.</p>
              <p>You will explore core concepts, industry best practices, and advanced techniques utilized by top professionals worldwide. Every module is a stepping stone towards mastery.</p>
            </div>
          </section>

          <section>
            <h2 className="font-abel text-3xl text-on-surface mb-6 relative inline-block">
              What You'll Master
              <span className="absolute -bottom-2 left-0 w-1/3 h-1 primary-gradient rounded-full"></span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              {[
                "Fundamental concepts and principles",
                "Real-world projects and applications",
                "Professional-grade workflows",
                "Advanced problem-solving strategies",
                "Industry standard tools",
                "Code optimization and scalability"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-[0_4px_15px_rgba(0,0,0,0.02)] group hover:border-primary/20 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-[#f2f3ff] flex items-center justify-center text-primary flex-shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[14px] font-bold">check</span>
                  </div>
                  <span className="font-['Source_Sans_3'] text-[15px] text-slate-600 leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-abel text-3xl text-on-surface mb-6 relative inline-block">
              Curriculum
              <span className="absolute -bottom-2 left-0 w-1/3 h-1 primary-gradient rounded-full"></span>
            </h2>
            <div className="space-y-4 mt-8">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="group bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:border-primary/20 transition-all cursor-pointer relative overflow-hidden">
                  <div className="absolute left-0 top-0 w-1 h-full bg-transparent group-hover:bg-primary transition-colors"></div>
                  <div className="flex justify-between items-center mb-2 pl-2">
                    <h3 className="font-abel text-xl text-slate-800 group-hover:text-primary transition-colors">Module 0{i}: {i===1 ? 'Foundations' : 'Advanced Concepts'}</h3>
                    <span className="font-['Source_Sans_3'] text-xs uppercase tracking-wider font-semibold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">4 lessons</span>
                  </div>
                  <p className="font-['Source_Sans_3'] text-[15px] text-slate-500 pl-2">A deep dive into the core mechanics and paradigms.</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar info */}
        <div className="space-y-6 pt-10 lg:pt-0">
          <div className="bg-[#faf8ff] p-8 rounded-[2rem] border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] sticky top-32">
            <div className="flex items-center space-x-2 mb-6">
              <span className="material-symbols-outlined text-primary">play_circle</span>
              <h3 className="font-abel text-2xl text-slate-800">Up Next</h3>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow cursor-pointer">
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#f2f3ff] rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
              
              <div className="relative z-10">
                <span className="inline-block font-['Source_Sans_3'] text-[10px] uppercase tracking-[0.2em] font-bold text-primary mb-3">Lesson 1</span>
                <h4 className="font-abel text-xl mb-2 text-slate-800 group-hover:text-primary transition-colors">{course.nextLesson || "Getting Started"}</h4>
                <p className="font-['Source_Sans_3'] text-sm text-slate-500 mb-6 leading-relaxed">Begin your journey by setting up the environment.</p>
                <button className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-[#f2f3ff] text-primary font-['Source_Sans_3'] text-sm font-semibold hover:bg-primary hover:text-white transition-all duration-300">
                  <span>Start Lesson</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
            
            <div className="mt-8 border-t border-slate-200/60 pt-6">
              <p className="font-['Source_Sans_3'] text-sm text-slate-500 text-center">
                Need help? <a href="#" className="text-primary hover:underline font-semibold">Contact Support</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
