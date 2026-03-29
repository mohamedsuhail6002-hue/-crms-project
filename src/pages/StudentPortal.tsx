import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockCourses, currentStudentEnrollments } from "@/data/mock-data";
import { Course } from "@/types/crms";
import { CalendarDays, ShoppingCart, Trash2, AlertTriangle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const HOURS = Array.from({ length: 10 }, (_, i) => i + 8); // 8am to 5pm

function getTimeSlot(time: string) {
  const [h] = time.split(":").map(Number);
  return h;
}

export default function StudentPortal() {
  const [cart, setCart] = useState<Course[]>([mockCourses[2]]);
  const [enrollments] = useState(currentStudentEnrollments);
  const { toast } = useToast();

  const removeFromCart = (id: string) => {
    setCart(cart.filter((c) => c.id !== id));
    toast({ title: "Removed from cart" });
  };

  const hasConflict = (newCourse: Course, existing: { course: Course }[]) => {
    for (const { course } of existing) {
      const overlap = newCourse.schedule.days.some((d) => course.schedule.days.includes(d));
      if (overlap) {
        const newStart = getTimeSlot(newCourse.schedule.start_time);
        const newEnd = getTimeSlot(newCourse.schedule.end_time);
        const existStart = getTimeSlot(course.schedule.start_time);
        const existEnd = getTimeSlot(course.schedule.end_time);
        if (newStart < existEnd && newEnd > existStart) return course;
      }
    }
    return null;
  };

  const submitRegistration = () => {
    const conflicts: string[] = [];
    for (const c of cart) {
      const conflict = hasConflict(c, enrollments);
      if (conflict) conflicts.push(`${c.course_id} conflicts with ${conflict.course_id}`);
    }
    if (conflicts.length > 0) {
      toast({ title: "Schedule Conflict", description: conflicts.join("; "), variant: "destructive" });
      return;
    }
    toast({ title: "Registration Submitted!", description: `${cart.length} course(s) submitted for registration.` });
    setCart([]);
  };

  const allCourses = [...enrollments.map((e) => e.course), ...cart];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Student Portal</h1>
        <p className="mt-2 text-muted-foreground">Manage your course registrations and schedule</p>

        <Tabs defaultValue="schedule" className="mt-8">
          <TabsList>
            <TabsTrigger value="schedule"><CalendarDays className="mr-2 h-4 w-4" />My Schedule</TabsTrigger>
            <TabsTrigger value="cart">
              <ShoppingCart className="mr-2 h-4 w-4" />Cart
              {cart.length > 0 && <Badge className="ml-2" variant="enrolled">{cart.length}</Badge>}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="schedule" className="mt-6">
            <Card>
              <CardHeader><CardTitle>Weekly Schedule — Spring 2026</CardTitle></CardHeader>
              <CardContent className="overflow-x-auto">
                <div className="min-w-[700px]">
                  <div className="grid grid-cols-6 gap-px bg-border">
                    <div className="bg-card p-2 text-xs font-semibold text-muted-foreground">Time</div>
                    {DAYS.map((day) => (
                      <div key={day} className="bg-card p-2 text-center text-xs font-semibold text-foreground">{day}</div>
                    ))}
                  </div>
                  {HOURS.map((hour) => (
                    <div key={hour} className="grid grid-cols-6 gap-px bg-border">
                      <div className="bg-card p-2 text-xs text-muted-foreground">{`${hour}:00`}</div>
                      {DAYS.map((day) => {
                        const course = allCourses.find(
                          (c) => c.schedule.days.includes(day) && getTimeSlot(c.schedule.start_time) === hour
                        );
                        const isCartItem = course && cart.some((ci) => ci.id === course.id);
                        if (course) {
                          return (
                            <div key={day} className={`p-2 text-xs ${isCartItem ? "bg-amber-light border-l-2 border-amber" : "bg-emerald-light border-l-2 border-emerald"}`}>
                              <p className="font-semibold text-foreground">{course.course_id}</p>
                              <p className="text-muted-foreground">{course.schedule.start_time}–{course.schedule.end_time}</p>
                              <p className="text-muted-foreground">{course.location}</p>
                            </div>
                          );
                        }
                        return <div key={day} className="bg-card p-2" />;
                      })}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {enrollments.map(({ id, course, status }) => (
                <Card key={id}>
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground">{course.course_id}</p>
                        <p className="font-medium text-foreground">{course.title}</p>
                        <p className="text-sm text-muted-foreground">{course.instructor}</p>
                      </div>
                      <Badge variant="enrolled">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        {status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="cart" className="mt-6">
            {cart.length === 0 ? (
              <Card>
                <CardContent className="py-16 text-center text-muted-foreground">
                  <ShoppingCart className="mx-auto mb-4 h-10 w-10 opacity-30" />
                  <p>Your registration cart is empty.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {cart.map((course) => {
                  const conflict = hasConflict(course, enrollments);
                  return (
                    <Card key={course.id} className={conflict ? "border-destructive/50" : ""}>
                      <CardContent className="flex items-center justify-between py-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="text-xs font-semibold text-muted-foreground">{course.course_id}</p>
                            <Badge variant="credits">{course.credits} CR</Badge>
                            {course.prerequisites.length > 0 && (
                              <Badge variant="outline" className="text-xs">{course.prerequisites.join(", ")} required</Badge>
                            )}
                          </div>
                          <p className="mt-1 font-medium text-foreground">{course.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {course.schedule.days.join(", ")} · {course.schedule.start_time}–{course.schedule.end_time} · {course.location}
                          </p>
                          {conflict && (
                            <div className="mt-2 flex items-center gap-1 text-sm text-destructive">
                              <AlertTriangle className="h-4 w-4" />
                              Conflicts with {conflict.course_id}
                            </div>
                          )}
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => removeFromCart(course.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setCart([])}>Clear Cart</Button>
                  <Button variant="success" onClick={submitRegistration}>Submit Registration ({cart.length})</Button>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </div>
  );
}
