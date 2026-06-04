"use client";

import { Course } from "@/types/course";
import { motion } from "framer-motion";

interface Props {
  course: Course;
}

export default function CourseCard({ course }: Props) {
  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
    >
      <h3 className="font-semibold mb-4">
        {course.title}
      </h3>

      <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: `${course.progress}%`
          }}
          className="h-full bg-emerald-500"
        />
      </div>

      <p className="mt-3 text-sm text-zinc-400">
        {course.progress}% Complete
      </p>
    </motion.article>
  );
}