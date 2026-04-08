export const DEMO_STUDENT = {
  id: 1,
  name: "Sanjay Kumar",
  email: "sanjay@example.com",
  track: "Full Stack Engineering",
};

export const DEMO_COURSES = [
  {
    id: 1,
    title: "Full Stack Web Development",
    category: "Engineering",
    level: "Intermediate",
    progress: 100,
    nextLesson: "Capstone Review",
    description: "Build production-grade apps with React, Node.js, and RESTful APIs.",
    duration: "12 weeks",
    lessons: 48,
    students: 5420,
    rating: 4.8,
    instructor: "Aarav Mehta",
    price: "Included",
    estimatedHours: 60,
  },
  {
    id: 2,
    title: "Database Management Systems",
    category: "Data",
    level: "Beginner",
    progress: 100,
    nextLesson: "Final Assessment",
    description: "Master relational modeling, SQL optimization, and indexing strategies.",
    duration: "8 weeks",
    lessons: 32,
    students: 3210,
    rating: 4.7,
    instructor: "Nisha Reddy",
    price: "Included",
    estimatedHours: 40,
  },
  {
    id: 3,
    title: "Java Spring Boot Security",
    category: "Engineering",
    level: "Advanced",
    progress: 68,
    nextLesson: "OAuth2 Resource Server",
    description: "Implement secure authentication and authorization in enterprise Spring apps.",
    duration: "10 weeks",
    lessons: 40,
    students: 2890,
    rating: 4.9,
    instructor: "Rahul Jain",
    price: "Included",
    estimatedHours: 50,
  },
  {
    id: 4,
    title: "Cloud Architecture with AWS",
    category: "Cloud",
    level: "Intermediate",
    progress: 42,
    nextLesson: "Auto Scaling + Load Balancing",
    description: "Design resilient cloud infrastructure using core AWS architectural patterns.",
    duration: "10 weeks",
    lessons: 42,
    students: 4560,
    rating: 4.7,
    instructor: "Priya Nair",
    price: "Included",
    estimatedHours: 46,
  },
  {
    id: 5,
    title: "System Design for Engineers",
    category: "Architecture",
    level: "Advanced",
    progress: 24,
    nextLesson: "Caching at Scale",
    description: "Learn to design scalable, reliable systems used by high-growth products.",
    duration: "9 weeks",
    lessons: 36,
    students: 3780,
    rating: 4.8,
    instructor: "Karthik Iyer",
    price: "Included",
    estimatedHours: 44,
  },
  {
    id: 6,
    title: "Data Engineering Fundamentals",
    category: "Data",
    level: "Intermediate",
    progress: 0,
    nextLesson: "Pipeline Basics",
    description: "Build modern batch and streaming data pipelines using practical workflows.",
    duration: "11 weeks",
    lessons: 38,
    students: 2640,
    rating: 4.6,
    instructor: "Divya Sharma",
    price: "Included",
    estimatedHours: 42,
  },
];

export const calculateDashboardStats = (courses) => {
  const completed = courses.filter((course) => course.progress >= 100).length;
  const inProgress = courses.filter((course) => course.progress > 0 && course.progress < 100).length;
  const totalHours = Math.round(
    courses.reduce((sum, course) => {
      const hours = course.estimatedHours || 0;
      return sum + (hours * (course.progress || 0)) / 100;
    }, 0)
  );

  return {
    completed,
    inProgress,
    totalHours,
  };
};

export const calculateWeeklyHours = (courses) => {
  const inProgressWeight = courses
    .filter((course) => course.progress > 0 && course.progress < 100)
    .reduce((sum, course) => sum + course.progress, 0);

  const baseline = Math.max(6, Math.round(inProgressWeight / 20));
  return [
    baseline,
    baseline + 2,
    baseline + 1,
    baseline + 3,
    baseline + 2,
    baseline + 4,
    baseline + 5,
  ];
};

export const buildDashboardPayload = (student = DEMO_STUDENT, courses = DEMO_COURSES) => {
  const stats = calculateDashboardStats(courses);
  const weeklyHours = calculateWeeklyHours(courses);

  const activeCourses = courses
    .filter((course) => course.progress > 0 && course.progress < 100)
    .sort((a, b) => b.progress - a.progress);

  return {
    student,
    stats,
    weeklyHours,
    focusArea: activeCourses[0]?.category || "Engineering",
    recentActivity: [
      `${activeCourses[0]?.title || "Spring Security"}: ${activeCourses[0]?.progress || 68}% completed`,
      `Completed module in ${courses[0]?.title || "Full Stack Web Development"}`,
      `Maintained ${weeklyHours[weeklyHours.length - 1]}h learning streak this week`,
    ],
  };
};
