import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { mockCourses } from "@/data/mock-data";
import { BookOpen, CalendarCheck, GraduationCap, Search, Shield, Users } from "lucide-react";

export default function LandingPage() {
  const [search, setSearch] = useState("");
  const filtered = mockCourses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.course_id.toLowerCase().includes(search.toLowerCase()) ||
      c.department.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 4);

  const features = [
    { icon: CalendarCheck, title: "Smart Scheduling", desc: "Automatic conflict detection prevents overlapping courses." },
    { icon: Shield, title: "Prerequisite Checks", desc: "System validates prerequisites before enrollment." },
    { icon: Users, title: "Live Seat Tracking", desc: "Real-time capacity tracking with automatic waitlist management." },
    { icon: BookOpen, title: "Registration Cart", desc: "Add multiple courses and submit enrollment in one go." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 lg:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-emerald blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-sky blur-[100px]" />
        </div>
        <div className="container relative mx-auto px-4 text-center">
          <Badge className="mb-6 border-emerald/30 bg-emerald/10 text-emerald">
            Spring 2026 Registration Open
          </Badge>
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl animate-fade-up">
            Course Registration,{" "}
            <span className="text-emerald">Simplified</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-primary-foreground/70 animate-fade-up stagger-1">
            Search courses, check prerequisites, and register — all in one seamless experience. Real-time seat availability and smart conflict detection.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-up stagger-2">
            <Link to="/catalog">
              <Button variant="hero" size="lg">Browse Courses</Button>
            </Link>
            <Link to="/student">
              <Button variant="heroOutline" size="lg">Student Portal</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-foreground">Why Choose UniReg?</h2>
            <p className="mt-3 text-muted-foreground">Built for modern academic institutions</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="group rounded-xl border border-border bg-card p-6 transition-all hover:shadow-elevated hover:border-emerald/30">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald/10 text-emerald transition-colors group-hover:bg-emerald group-hover:text-emerald-foreground">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Course Finder */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-foreground">Course Finder</h2>
            <p className="mt-3 text-muted-foreground">Search by course name, ID, department, or instructor</p>
          </div>
          <div className="mx-auto mt-8 max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Try 'CS101' or 'Data Structures'..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((course) => (
              <CourseCard key={course.id} course={course} showAddButton={false} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/catalog">
              <Button variant="outline">View Full Catalog →</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { value: "150+", label: "Courses Available" },
              { value: "4,200", label: "Students Enrolled" },
              { value: "98%", label: "Registration Success Rate" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-4xl font-bold text-navy">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
