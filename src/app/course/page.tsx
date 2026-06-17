import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Course Catalogs",
};

interface CourseCategory {
  name: string;
  majors: string[];
}

const undergraduate: CourseCategory[] = [
  { name: "Business", majors: ["Business administration", "finance", "Human resource management", "Enterprise management", "marketing"] },
  { name: "Education", majors: ["Early Childhood Education", "Educational Administration", "Pedagogy"] },
  { name: "Engineering", majors: ["Mechanical engineering", "Electrical engineering", "Computer engineering", "Civil engineering", "Chemical engineering"] },
  { name: "Economics", majors: ["economics", "finance", "statistics"] },
  { name: "Science", majors: ["biology", "environmental science", "mathematics", "physics"] },
  { name: "Humanities", majors: ["philosophy", "psychology", "sociology"] },
  { name: "Art", majors: ["graphic design", "Industrial design", "Visual communication design", "Interior design"] },
  { name: "Foreign Languages", majors: ["Chinese", "Russian", "Spanish", "French", "Korean", "Japanese", "German"] },
  { name: "International Relations", majors: ["International political economy", "International environmental development", "International development"] },
];

const graduate: CourseCategory[] = [
  { name: "Business", majors: ["Business administration", "Human resource management", "Enterprise management", "marketing"] },
  { name: "Law", majors: ["Law Practice", "International Law"] },
  { name: "Engineering", majors: ["Mechanical engineering", "Electrical engineering", "Computer engineering"] },
  { name: "Economics", majors: ["economics", "finance"] },
  { name: "Science", majors: ["biology", "mathematics"] },
  { name: "Humanities", majors: ["philosophy", "sociology"] },
  { name: "Art", majors: ["graphic design", "Industrial design", "Visual communication design"] },
  { name: "Foreign Languages", majors: ["Chinese", "Russian", "Spanish", "French", "Korean", "Japanese", "German"] },
  { name: "International Relations", majors: ["International environmental development"] },
];

const doctoral: CourseCategory[] = [
  { name: "Business", majors: ["Business administration"] },
  { name: "Law", majors: ["Law Practice"] },
  { name: "International Relations", majors: ["International environmental development"] },
  { name: "Foreign Languages", majors: ["Chinese", "Russian"] },
];

function CourseSection({ title, categories }: { title: string; categories: CourseCategory[] }) {
  return (
    <div className="max-w-[1200px] mx-auto px-5 py-5 font-sans leading-relaxed text-[#333]">
      <h1 className="text-center text-[#2c3e50] text-3xl font-bold mb-3">
        {title}
      </h1>
      <div className="flex flex-wrap justify-between gap-y-8">
        {categories.map((cat) => (
          <div key={cat.name} className="w-full sm:w-[48%] lg:w-[30%] mb-8">
            <h2 className="text-[#2980b9] border-b-2 border-[#3498db] pb-1.5 mb-2">
              {cat.name}
            </h2>
            <ul className="list-none pl-0">
              {cat.majors.map((m) => (
                <li key={m} className="mb-1.5">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CoursePage() {
  return (
    <div>
      {/* Header Image */}
      <div className="w-full">
        <Image
          src="/Class_c.jpg"
          alt="Course Catalogs"
          width={1920}
          height={500}
          className="w-full h-auto"
          priority
        />
      </div>

      <CourseSection title="Undergraduate major" categories={undergraduate} />
      <CourseSection title="Graduate major" categories={graduate} />
      <CourseSection title="Doctoral major" categories={doctoral} />
    </div>
  );
}
