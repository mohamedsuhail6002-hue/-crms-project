import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SeatIndicator from "@/components/SeatIndicator";
import { mockCourses, departments } from "@/data/mock-data";
import { BarChart3, BookOpen, Edit, GraduationCap, Plus, Search, Trash2, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const mockStudents = [
  { id: "1", name: "Alex Johnson", student_id: "STU-2024-001", email: "alex.j@university.edu", status: "Active", courses: 3 },
  { id: "2", name: "Maria Garcia", student_id: "STU-2024-015", email: "maria.g@university.edu", status: "Active", courses: 4 },
  { id: "3", name: "James Lee", student_id: "STU-2024-032", email: "james.l@university.edu", status: "Waitlisted", courses: 2 },
  { id: "4", name: "Sarah Kim", student_id: "STU-2024-048", email: "sarah.k@university.edu", status: "Dropped", courses: 0 },
  { id: "5", name: "David Chen", student_id: "STU-2024-055", email: "david.c@university.edu", status: "Active", courses: 3 },
];

export default function AdminDashboard() {
  const [searchCourse, setSearchCourse] = useState("");
  const [searchStudent, setSearchStudent] = useState("");
  const { toast } = useToast();

  const totalEnrolled = mockCourses.reduce((sum, c) => sum + c.enrolled_count, 0);
  const totalWaitlisted = mockCourses.reduce((sum, c) => sum + c.waitlist_count, 0);
  const mostPopular = [...mockCourses].sort((a, b) => b.enrolled_count - a.enrolled_count).slice(0, 3);

  const filteredCourses = mockCourses.filter(
    (c) => c.title.toLowerCase().includes(searchCourse.toLowerCase()) || c.course_id.toLowerCase().includes(searchCourse.toLowerCase())
  );

  const filteredStudents = mockStudents.filter(
    (s) => s.name.toLowerCase().includes(searchStudent.toLowerCase()) || s.student_id.toLowerCase().includes(searchStudent.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Registrar tools for managing courses and students</p>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Courses", value: mockCourses.length, icon: BookOpen, color: "text-emerald" },
            { label: "Total Enrollments", value: totalEnrolled, icon: Users, color: "text-sky" },
            { label: "Waitlisted", value: totalWaitlisted, icon: BarChart3, color: "text-amber" },
            { label: "Students", value: mockStudents.length, icon: GraduationCap, color: "text-navy" },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="flex items-center gap-4 pt-6">
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-muted ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Most Popular */}
        <div className="mt-8">
          <h2 className="font-display text-xl font-semibold text-foreground mb-4">Most Popular Courses</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {mostPopular.map((course, i) => (
              <Card key={course.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="outline">#{i + 1}</Badge>
                    <Badge variant="credits">{course.credits} CR</Badge>
                  </div>
                  <p className="text-xs font-semibold text-muted-foreground">{course.course_id}</p>
                  <p className="mt-1 font-medium text-foreground">{course.title}</p>
                  <div className="mt-4">
                    <SeatIndicator enrolled={course.enrolled_count} max={course.max_capacity} waitlisted={course.waitlist_count} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Tabs defaultValue="courses" className="mt-8">
          <TabsList>
            <TabsTrigger value="courses">Course Manager</TabsTrigger>
            <TabsTrigger value="students">Student Records</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="mt-6">
            <div className="mb-4 flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search courses..." value={searchCourse} onChange={(e) => setSearchCourse(e.target.value)} className="pl-10" />
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="navy"><Plus className="mr-2 h-4 w-4" />Add Course</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Create New Course</DialogTitle></DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div><Label>Course ID</Label><Input placeholder="CS101" /></div>
                      <div><Label>Credits</Label><Input type="number" placeholder="3" /></div>
                    </div>
                    <div><Label>Title</Label><Input placeholder="Course title" /></div>
                    <div><Label>Department</Label>
                      <Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>{departments.map((d) => <SelectItem key={d.code} value={d.code}>{d.name}</SelectItem>)}</SelectContent>
                      </Select>
                    </div>
                    <div><Label>Instructor</Label><Input placeholder="Dr. Name" /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><Label>Max Capacity</Label><Input type="number" placeholder="30" /></div>
                      <div><Label>Location</Label><Input placeholder="Room #" /></div>
                    </div>
                    <Button variant="navy" className="w-full" onClick={() => toast({ title: "Course created (demo)" })}>Create Course</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Instructor</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Enrolled</TableHead>
                    <TableHead>Waitlist</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCourses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell className="font-medium">{course.course_id}</TableCell>
                      <TableCell>{course.title}</TableCell>
                      <TableCell>{course.instructor}</TableCell>
                      <TableCell><Badge variant="secondary">{course.department_code}</Badge></TableCell>
                      <TableCell>
                        <span className={course.enrolled_count >= course.max_capacity ? "text-destructive font-medium" : ""}>
                          {course.enrolled_count}/{course.max_capacity}
                        </span>
                      </TableCell>
                      <TableCell>
                        {course.waitlist_count > 0 ? <Badge variant="waitlisted">{course.waitlist_count}</Badge> : "—"}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="students" className="mt-6">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search students..." value={searchStudent} onChange={(e) => setSearchStudent(e.target.value)} className="pl-10" />
              </div>
            </div>
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Courses</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.student_id}</TableCell>
                      <TableCell>{student.name}</TableCell>
                      <TableCell className="text-muted-foreground">{student.email}</TableCell>
                      <TableCell>
                        <Badge variant={
                          student.status === "Active" ? "enrolled" :
                          student.status === "Waitlisted" ? "waitlisted" : "dropped"
                        }>
                          {student.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{student.courses}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </div>
  );
}
