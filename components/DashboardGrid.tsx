import HeroCard from "./HeroCard";
import CourseCard from "./CourseCard";
import ActivityCard from "./ActivityCard";
import { Course } from "@/types/course";

interface Props {
  courses: Course[];
}

export default function DashboardGrid({
  courses
}: Props) {
  return (
    <main className="grid gap-6">
      <HeroCard />

      <section className="grid md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}
      </section>

      <ActivityCard />
    </main>
  );
}