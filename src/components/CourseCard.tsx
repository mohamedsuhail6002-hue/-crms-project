import { Course } from "@/types/crms";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Clock, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";

interface CourseCardProps {
  course: Course;
  onAddToCart?: (course: Course) => void;
  showAddButton?: boolean;
}

export default function CourseCard({ course, onAddToCart, showAddButton = true }: CourseCardProps) {
  const seatsLeft = course.max_capacity - course.enrolled_count;
  const isFull = seatsLeft <= 0;

  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-elevated">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {course.course_id}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold leading-tight text-foreground">
              {course.title}
            </h3>
          </div>
          <Badge variant="credits">{course.credits} CR</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 space-y-3 pb-3">
        <p className="text-sm text-muted-foreground">{course.instructor}</p>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5" />
            <span>{course.schedule.days.join(", ")} · {course.schedule.start_time}–{course.schedule.end_time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" />
            <span>{course.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5" />
            <span className={isFull ? "font-medium text-destructive" : ""}>
              {isFull ? "Full" : `${seatsLeft}/${course.max_capacity} seats left`}
            </span>
            {course.waitlist_count > 0 && (
              <Badge variant="waitlisted" className="ml-auto text-[10px]">
                {course.waitlist_count} waitlisted
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2 border-t border-border bg-muted/30 pt-3">
        <Link to={`/course/${course.id}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full">Details</Button>
        </Link>
        {showAddButton && (
          <Button
            variant={isFull ? "warning" : "success"}
            size="sm"
            className="flex-1"
            onClick={() => onAddToCart?.(course)}
          >
            {isFull ? "Join Waitlist" : "Add to Cart"}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
