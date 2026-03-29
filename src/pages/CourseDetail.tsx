import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeatIndicator from "@/components/SeatIndicator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockCourses } from "@/data/mock-data";
import { ArrowLeft, BookOpen, Calendar, Clock, MapPin, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CourseDetailPage() {
  const { id } = useParams();
  const course = mockCourses.find((c) => c.id === id);
  const { toast } = useToast();

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground">Course not found.</p>
          <Link to="/catalog"><Button variant="outline" className="mt-4">Back to Catalog</Button></Link>
        </div>
      </div>
    );
  }

  const isFull = course.enrolled_count >= course.max_capacity;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <Link to="/catalog" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Catalog
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="outline">{course.course_id}</Badge>
                <Badge variant="credits">{course.credits} Credits</Badge>
                <Badge variant="secondary">{course.department}</Badge>
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground">{course.title}</h1>
              <p className="mt-4 text-muted-foreground">{course.description}</p>
            </div>

            <Card>
              <CardHeader><CardTitle className="text-lg">Schedule & Location</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-emerald" />
                  <div>
                    <p className="font-medium">{course.schedule.days.join(", ")}</p>
                    <p className="text-sm text-muted-foreground">Days of the week</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-emerald" />
                  <div>
                    <p className="font-medium">{course.schedule.start_time} – {course.schedule.end_time}</p>
                    <p className="text-sm text-muted-foreground">Class time</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-emerald" />
                  <div>
                    <p className="font-medium">{course.location}</p>
                    <p className="text-sm text-muted-foreground">Location</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-emerald" />
                  <div>
                    <p className="font-medium">{course.instructor}</p>
                    <p className="text-sm text-muted-foreground">Instructor</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {course.prerequisites.length > 0 && (
              <Card>
                <CardHeader><CardTitle className="text-lg">Prerequisites</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {course.prerequisites.map((p) => (
                      <Badge key={p} variant="outline" className="gap-1">
                        <BookOpen className="h-3 w-3" /> {p}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6 space-y-6">
                <SeatIndicator enrolled={course.enrolled_count} max={course.max_capacity} waitlisted={course.waitlist_count} />
                <Button
                  variant={isFull ? "warning" : "success"}
                  className="w-full"
                  onClick={() => toast({ title: isFull ? "Added to Waitlist" : "Added to Cart", description: course.title })}
                >
                  {isFull ? "Join Waitlist" : "Add to Registration Cart"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
