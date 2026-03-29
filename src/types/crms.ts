export type Department = {
  id: string;
  name: string;
  code: string;
};

export type Course = {
  id: string;
  course_id: string;
  title: string;
  department: string;
  department_code: string;
  instructor: string;
  credits: number;
  max_capacity: number;
  enrolled_count: number;
  waitlist_count: number;
  prerequisites: string[];
  schedule: {
    days: string[];
    start_time: string;
    end_time: string;
  };
  location: string;
  description: string;
};

export type EnrollmentStatus = 'registered' | 'waitlisted' | 'dropped' | 'pending';

export type Enrollment = {
  id: string;
  student_id: string;
  course_id: string;
  status: EnrollmentStatus;
  enrolled_at: string;
  course?: Course;
};

export type Student = {
  id: string;
  name: string;
  email: string;
  student_id: string;
  completed_courses: string[];
  role: 'student' | 'admin' | 'instructor';
};
