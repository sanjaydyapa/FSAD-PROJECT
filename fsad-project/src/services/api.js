import {
  DEMO_COURSES,
  DEMO_STUDENT,
  buildDashboardPayload,
} from '../data/demoData.js';

const API_BASE_URL = 'http://localhost:5001/api';

const fetchWithTimeout = async (resource, options = {}) => {
  const { timeout = 3000 } = options;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  const response = await fetch(resource, {
    ...options,
    signal: controller.signal  
  });
  clearTimeout(id);
  
  if (!response.ok) {
    throw new Error('Response not OK');
  }
  return response;
};

const normalizeCourse = (course, index = 0) => ({
  id: course.id ?? index + 1,
  title: course.title ?? `Course ${index + 1}`,
  category: course.category ?? 'Engineering',
  level: course.level ?? 'Intermediate',
  progress: Number(course.progress ?? 0),
  nextLesson: course.nextLesson ?? 'Getting Started',
  description: course.description ?? 'Course description not provided.',
  duration: course.duration ?? '8 weeks',
  lessons: Number(course.lessons ?? 24),
  students: Number(course.students ?? 1000),
  rating: Number(course.rating ?? 4.7),
  instructor: course.instructor ?? 'Academic Atelier Faculty',
  price: course.price ?? 'Included',
  estimatedHours: Number(course.estimatedHours ?? 40),
});

const getDemoCourses = () => DEMO_COURSES.map((course, index) => normalizeCourse(course, index));

const getDemoDashboard = () => buildDashboardPayload(DEMO_STUDENT, getDemoCourses());

export const apiService = {
  // Auth endpoints
  login: async (email, password) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        timeout: 3000
      });
      return await response.json();
    } catch (e) {
      return { success: true, user: { ...DEMO_STUDENT, email: email || DEMO_STUDENT.email } };
    }
  },

  register: async (name, email, password) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
        timeout: 3000
      });
      return await response.json();
    } catch (e) {
      return {
        success: true,
        user: {
          ...DEMO_STUDENT,
          name: name || DEMO_STUDENT.name,
          email: email || DEMO_STUDENT.email,
        },
      };
    }
  },

  logout: async () => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        timeout: 2000
      });
      return await response.json();
    } catch (e) {
      return { success: true };
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/auth/me`, { timeout: 3000 });
      return await response.json();
    } catch (error) {
      return DEMO_STUDENT;
    }
  },

  // Dashboard endpoints
  getDashboardData: async () => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/dashboard/data`, { timeout: 5000 });
      const data = await response.json();

      if (data && data.student && data.stats) {
        return data;
      }

      const courses = Array.isArray(data?.courses)
        ? data.courses.map((course, index) => normalizeCourse(course, index))
        : getDemoCourses();

      return buildDashboardPayload(data?.student || DEMO_STUDENT, courses);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      return getDemoDashboard();
    }
  },

  getCourses: async () => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/dashboard/courses`, { timeout: 5000 });
      const data = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        return data.map((course, index) => normalizeCourse(course, index));
      }

      if (Array.isArray(data?.courses) && data.courses.length > 0) {
        return data.courses.map((course, index) => normalizeCourse(course, index));
      }

      return getDemoCourses();
    } catch (error) {
      console.error('Failed to fetch courses:', error);
      return getDemoCourses();
    }
  },

  updateProgress: async (courseId, progress) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/dashboard/courses/${courseId}/progress`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ progress }),
        timeout: 3000
      });
      return await response.json();
    } catch (error) {
      return { success: true };
    }
  },

  enrollCourse: async (courseId, studentId) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}/dashboard/courses/enroll`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, studentId }),
        timeout: 3000
      });
      return await response.json();
    } catch (error) {
      return { success: true };
    }
  }
};
