import { Course, Department } from "@/types/crms";

export const departments: Department[] = [
  { id: "1", name: "Computer Science", code: "CS" },
  { id: "2", name: "Mathematics", code: "MATH" },
  { id: "3", name: "Physics", code: "PHYS" },
  { id: "4", name: "English", code: "ENG" },
  { id: "5", name: "Business Administration", code: "BUS" },
];

export const mockCourses: Course[] = [
  {
    id: "1", course_id: "CS101", title: "Introduction to Computer Science",
    department: "Computer Science", department_code: "CS", instructor: "Dr. Sarah Chen",
    credits: 3, max_capacity: 30, enrolled_count: 26, waitlist_count: 2,
    prerequisites: [], schedule: { days: ["Mon", "Wed", "Fri"], start_time: "09:00", end_time: "09:50" },
    location: "Science Hall 201", description: "Fundamental concepts of programming, algorithms, and data structures."
  },
  {
    id: "2", course_id: "CS201", title: "Data Structures & Algorithms",
    department: "Computer Science", department_code: "CS", instructor: "Dr. James Park",
    credits: 4, max_capacity: 25, enrolled_count: 25, waitlist_count: 5,
    prerequisites: ["CS101"], schedule: { days: ["Tue", "Thu"], start_time: "10:30", end_time: "11:50" },
    location: "Science Hall 305", description: "Advanced data structures, algorithm design, and complexity analysis."
  },
  {
    id: "3", course_id: "MATH201", title: "Linear Algebra",
    department: "Mathematics", department_code: "MATH", instructor: "Prof. Elena Vasquez",
    credits: 3, max_capacity: 35, enrolled_count: 20, waitlist_count: 0,
    prerequisites: ["MATH101"], schedule: { days: ["Mon", "Wed"], start_time: "14:00", end_time: "15:20" },
    location: "Math Building 110", description: "Vector spaces, linear transformations, matrices, and eigenvalues."
  },
  {
    id: "4", course_id: "MATH101", title: "Calculus I",
    department: "Mathematics", department_code: "MATH", instructor: "Dr. Robert Kim",
    credits: 4, max_capacity: 40, enrolled_count: 38, waitlist_count: 3,
    prerequisites: [], schedule: { days: ["Mon", "Wed", "Fri"], start_time: "11:00", end_time: "11:50" },
    location: "Math Building 200", description: "Limits, derivatives, and integrals of single-variable functions."
  },
  {
    id: "5", course_id: "PHYS101", title: "General Physics I",
    department: "Physics", department_code: "PHYS", instructor: "Dr. Maria Santos",
    credits: 4, max_capacity: 30, enrolled_count: 14, waitlist_count: 0,
    prerequisites: ["MATH101"], schedule: { days: ["Tue", "Thu"], start_time: "13:00", end_time: "14:20" },
    location: "Physics Lab 101", description: "Mechanics, thermodynamics, and waves."
  },
  {
    id: "6", course_id: "ENG101", title: "English Composition",
    department: "English", department_code: "ENG", instructor: "Prof. David Mitchell",
    credits: 3, max_capacity: 25, enrolled_count: 18, waitlist_count: 0,
    prerequisites: [], schedule: { days: ["Tue", "Thu"], start_time: "09:00", end_time: "10:20" },
    location: "Humanities 302", description: "Fundamentals of academic writing and critical analysis."
  },
  {
    id: "7", course_id: "BUS101", title: "Introduction to Business",
    department: "Business Administration", department_code: "BUS", instructor: "Dr. Lisa Tran",
    credits: 3, max_capacity: 50, enrolled_count: 42, waitlist_count: 0,
    prerequisites: [], schedule: { days: ["Mon", "Wed", "Fri"], start_time: "13:00", end_time: "13:50" },
    location: "Business Center 100", description: "Overview of business concepts, management, and entrepreneurship."
  },
  {
    id: "8", course_id: "CS301", title: "Database Systems",
    department: "Computer Science", department_code: "CS", instructor: "Dr. Sarah Chen",
    credits: 3, max_capacity: 30, enrolled_count: 22, waitlist_count: 1,
    prerequisites: ["CS201"], schedule: { days: ["Mon", "Wed"], start_time: "15:30", end_time: "16:50" },
    location: "Science Hall 201", description: "Relational databases, SQL, normalization, and query optimization."
  },
];

export const currentStudentEnrollments = [
  { id: "e1", course: mockCourses[0], status: "registered" as const },
  { id: "e2", course: mockCourses[3], status: "registered" as const },
  { id: "e3", course: mockCourses[5], status: "registered" as const },
];

export const currentStudentCompletedCourses = ["MATH101", "ENG101"];
