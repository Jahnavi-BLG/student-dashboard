import Sidebar from "@/components/Sidebar";
import DashboardGrid from "@/components/DashboardGrid";
import { getCourses } from "@/lib/getCourses";

export default async function Home() {
  const courses = await getCourses();

  return (
    <div className="min-h-screen bg-black text-white flex">
      <aside className="w-64 hidden md:block">
        <Sidebar />
      </aside>

      <div className="flex-1 p-6">
        <DashboardGrid courses={courses} />
      </div>
    </div>
  );
}