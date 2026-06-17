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
  { name: "Business", majors: ["Business Administration", "Accounting", "Finance", "Marketing"] },
  { name: "Nursing", majors: ["Nursing Science", "Healthcare Management"] },
  { name: "Education", majors: ["Elementary Education", "Secondary Education", "Special Education"] },
  { name: "Liberal Arts", majors: ["English", "History", "Theology", "Philosophy"] },
  { name: "Psychology", majors: ["General Psychology", "Counseling Psychology"] },
  { name: "Communication", majors: ["Communication Studies", "Digital Media"] },
  { name: "International Relations", majors: ["International environmental development"] },
  { name: "Foreign Languages", majors: ["Chinese", "Russian", "Spanish", "French", "Korean", "Japanese", "German"] },
];

const graduate: CourseCategory[] = [
  { name: "Business", majors: ["Business Administration (MBA)"] },
  { name: "Nursing", majors: ["Nursing (MSN)"] },
  { name: "Education", majors: ["Educational Leadership", "Curriculum and Instruction"] },
  { name: "Law", majors: ["Law Practice"] },
  { name: "International Relations", majors: ["International environmental development"] },
  { name: "Foreign Languages", majors: ["Chinese", "Russian", "Spanish", "French"] },
];

const doctoral: CourseCategory[] = [
  { name: "Business", majors: ["Business Administration"] },
  { name: "Law", majors: ["Law Practice"] },
  { name: "International Relations", majors: ["International environmental development"] },
  { name: "Foreign Languages", majors: ["Chinese", "Russian"] },
];

export default function CoursePage() {
  return (
    <div>
      {/* Header Image */}
      <div className="relative w-full">
        <Image
          src="/Class_c.jpg"
          alt="Course Catalogs"
          width={1920}
          height={500}
          className="w-full h-auto max-h-[400px] object-cover"
          priority
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 font-sans leading-relaxed text-[#333]">
        {/* Undergraduate */}
        <section className="mb-12">
          <h1 className="text-3xl font-bold mb-6">Undergraduate Major</h1>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {undergraduate.map((cat) => (
              <div key={cat.name} className="bg-card border rounded-lg p-4">
                <h2 className="font-bold text-lg mb-2">{cat.name}</h2>
                <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                  {cat.majors.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Graduate */}
        <section className="mb-12">
          <h1 className="text-3xl font-bold mb-6">Master&apos;s Degree Major</h1>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {graduate.map((cat) => (
              <div key={cat.name} className="bg-card border rounded-lg p-4">
                <h2 className="font-bold text-lg mb-2">{cat.name}</h2>
                <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                  {cat.majors.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Doctoral */}
        <section>
          <h1 className="text-3xl font-bold mb-6">Doctoral Major</h1>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {doctoral.map((cat) => (
              <div key={cat.name} className="bg-card border rounded-lg p-4">
                <h2 className="font-bold text-lg mb-2">{cat.name}</h2>
                <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                  {cat.majors.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
