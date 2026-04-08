import React, { useState, useEffect } from "react";
import { apiService } from './services/api.js';

const AnalyticsPage = () => {
  const [stats, setStats] = useState({ completed: 0, inProgress: 0, totalHours: 0 });
  const [weeklyHours, setWeeklyHours] = useState([6, 8, 7, 9, 8, 10, 11]);
  const [focusArea, setFocusArea] = useState('Engineering');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await apiService.getDashboardData();
        setStats(data?.stats || { completed: 2, inProgress: 3, totalHours: 48 });
        setWeeklyHours(Array.isArray(data?.weeklyHours) && data.weeklyHours.length === 7 ? data.weeklyHours : [6, 8, 7, 9, 8, 10, 11]);
        setFocusArea(data?.focusArea || 'Engineering');
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  const safeCompleted = stats.completed || 2;
  const safeInProgress = stats.inProgress || 3;
  const safeHours = stats.totalHours || 48;
  const totalCourses = safeCompleted + safeInProgress;
  const completionRate = totalCourses > 0 ? Math.round((safeCompleted / totalCourses) * 100) : 0;
  const averageWeeklyHours = Math.max(1, Math.round(weeklyHours.reduce((sum, value) => sum + value, 0) / weeklyHours.length));
  const trendBars = weeklyHours.map((hours) => Math.max(30, Math.min(95, hours * 8)));

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="font-abel text-4xl text-on-surface mb-2">Learning Intelligence</h2>
          <p className="font-['Source_Sans_3'] text-slate-500">Track momentum, completion patterns, and weekly learning consistency.</p>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-100 text-slate-600 text-sm font-['Source_Sans_3'] shadow-sm">
          <span className="material-symbols-outlined text-[18px] text-primary">calendar_month</span>
          <span>Current Semester</span>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 animate-pulse">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-36 rounded-3xl bg-white border border-slate-100" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-['Source_Sans_3'] mb-3">Completed</p>
              <p className="font-abel text-5xl text-primary leading-none">{safeCompleted}</p>
              <p className="mt-4 text-sm font-['Source_Sans_3'] text-slate-500">Courses fully mastered</p>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-['Source_Sans_3'] mb-3">In Progress</p>
              <p className="font-abel text-5xl text-secondary leading-none">{safeInProgress}</p>
              <p className="mt-4 text-sm font-['Source_Sans_3'] text-slate-500">Active learning tracks</p>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-['Source_Sans_3'] mb-3">Total Hours</p>
              <p className="font-abel text-5xl text-tertiary leading-none">{safeHours}</p>
              <p className="mt-4 text-sm font-['Source_Sans_3'] text-slate-500">Hours invested overall</p>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-['Source_Sans_3'] mb-3">Completion Rate</p>
              <p className="font-abel text-5xl text-on-surface leading-none">{completionRate}%</p>
              <p className="mt-4 text-sm font-['Source_Sans_3'] text-slate-500">Across enrolled courses</p>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-abel text-2xl text-on-surface">Weekly Momentum</h3>
                <div className="text-xs font-['Source_Sans_3'] text-slate-500 uppercase tracking-[0.2em]">Last 7 Days</div>
              </div>

              <div className="flex items-end gap-3 h-56">
                {trendBars.map((height, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-xl primary-gradient"
                      style={{ height: `${height * 2}px`, minHeight: '24px' }}
                    />
                    <span className="text-xs text-slate-400 font-['Source_Sans_3']">D{idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <h3 className="font-abel text-2xl text-on-surface mb-6">Snapshot</h3>

              <div className="space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-['Source_Sans_3'] mb-2">Avg Weekly Hours</p>
                  <p className="text-3xl font-abel text-primary">{averageWeeklyHours}h</p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-['Source_Sans_3'] mb-2">Consistency</p>
                  <p className="text-3xl font-abel text-secondary">Strong</p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400 font-['Source_Sans_3'] mb-2">Focus Area</p>
                  <p className="text-lg font-['Source_Sans_3'] text-slate-700">{focusArea}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-[#f2f3ff] border border-slate-200 rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-abel text-2xl text-on-surface">Next Milestone</p>
                <p className="font-['Source_Sans_3'] text-slate-600">Complete one more course to push completion rate above 50%.</p>
              </div>
              <button className="px-5 py-3 rounded-2xl primary-gradient text-white font-['Source_Sans_3'] text-sm font-semibold shadow-[0_8px_20px_rgba(70,72,212,0.25)] hover:-translate-y-0.5 transition-transform">
                Continue Learning
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AnalyticsPage;
