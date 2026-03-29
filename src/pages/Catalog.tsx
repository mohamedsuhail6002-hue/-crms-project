import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { mockCourses, departments } from "@/data/mock-data";
import { Course } from "@/types/crms";
import { Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CatalogPage() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("all");
  const { toast } = useToast();

  const filtered = mockCourses.filter((c) => {
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.course_id.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase());
    const matchDept = dept === "all" || c.department_code === dept;
    return matchSearch && matchDept;
  });

  const handleAddToCart = (course: Course) => {
    toast({
      title: `${course.course_id} added to cart`,
      description: course.title,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">Course Catalog</h1>
          <p className="mt-2 text-muted-foreground">
            Browse all available courses for Spring 2026 · <Badge variant="enrolled">{mockCourses.length} courses</Badge>
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search courses..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>
          <Select value={dept} onValueChange={setDept}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map((d) => (
                <SelectItem key={d.code} value={d.code}>{d.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center text-muted-foreground">No courses found matching your criteria.</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((course) => (
              <CourseCard key={course.id} course={course} onAddToCart={handleAddToCart} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
