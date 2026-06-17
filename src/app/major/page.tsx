import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Majors",
};

interface Program {
  id: number;
  title: string;
  description: string;
  image: string;
}

const programs: Program[] = [
  {
    id: 1,
    title: "EDUCATION",
    description:
      "The Education program at Holy Family College is committed to developing compassionate, knowledgeable, and innovative educators who are prepared to make a positive impact in diverse educational settings. Our program emphasizes a holistic approach to teaching and learning, combining rigorous academic coursework with practical, real-world experience.",
    image: "/Education.png",
  },
  {
    id: 2,
    title: "NURSING",
    description:
      "The Nursing program at Holy Family College is dedicated to preparing compassionate and skilled nursing professionals who are ready to meet the healthcare needs of diverse populations. Our program combines rigorous academic coursework with hands-on clinical experience, ensuring that our graduates are well-equipped to excel in the dynamic and rapidly evolving field of healthcare.",
    image: "/Nursing.jpg",
  },
  {
    id: 3,
    title: "BUSINESS",
    description:
      "The Business program at Holy Family College provides students with a comprehensive understanding of business principles, management strategies, and entrepreneurial skills. Our curriculum emphasizes ethical leadership, critical thinking, and practical application through internships, case studies, and collaborative projects with industry partners.",
    image: "/Business.png",
  },
  {
    id: 4,
    title: "PSYCHOLOGY",
    description:
      "The Psychology program at Holy Family College explores the scientific study of human behavior and mental processes. Students gain a deep understanding of cognitive, developmental, social, and clinical psychology through research opportunities, fieldwork, and collaborative studies with faculty mentors.",
    image: "/Psychology.png",
  },
  {
    id: 5,
    title: "COMMUNICATION",
    description:
      "The Communication program at Holy Family College prepares students for dynamic careers in media, public relations, corporate communication, and digital content creation. Our curriculum blends theoretical knowledge with practical skills in writing, public speaking, and multimedia production.",
    image: "/Communication.png",
  },
  {
    id: 6,
    title: "ENGINEERING",
    description:
      "The Engineering program at Holy Family College offers a rigorous, hands-on education that prepares students for careers in various engineering disciplines. With a focus on innovation, problem-solving, and ethical practice, our graduates are ready to tackle complex engineering challenges in industry and research.",
    image: "/Engineer.png",
  },
  {
    id: 7,
    title: "ECONOMICS",
    description:
      "The Economics program at Holy Family College provides students with a strong foundation in economic theory, quantitative analysis, and policy evaluation. Our graduates are prepared for careers in finance, government, international organizations, and advanced graduate studies.",
    image: "/Economics.png",
  },
  {
    id: 8,
    title: "ART",
    description:
      "The Art program at Holy Family College nurtures creative expression and technical proficiency across various media including painting, sculpture, digital art, and photography. Students develop their artistic voice while building a professional portfolio under the guidance of accomplished faculty artists.",
    image: "/Art.png",
  },
  {
    id: 9,
    title: "LAW",
    description:
      "The pre-law and legal studies track at Holy Family College prepares students for law school and careers in the legal profession. The program emphasizes critical thinking, analytical reasoning, legal writing, and ethical understanding through a rigorous interdisciplinary curriculum.",
    image: "/Law.jpg",
  },
  {
    id: 10,
    title: "HUMANITIES",
    description:
      "The Humanities program at Holy Family College offers an interdisciplinary exploration of human culture, thought, and expression across history. Students engage with literature, philosophy, history, and the arts, developing critical thinking and cross-cultural understanding essential for today's interconnected world.",
    image: "/Humanities.jpg",
  },
  {
    id: 11,
    title: "INTERNATIONAL RELATIONS",
    description:
      "The International Relations program at Holy Family College prepares students to understand and engage with global political, economic, and social issues. Our curriculum combines theory with practical experience through Model UN, study abroad programs, and internships with international organizations.",
    image: "/InternationalRelations.jpg",
  },
  {
    id: 12,
    title: "FOREIGN LANGUAGES",
    description:
      "The Foreign Languages program at Holy Family College offers immersive instruction in multiple languages including Chinese, Russian, Spanish, French, Korean, Japanese, and German. Students develop linguistic proficiency and cultural competence essential for global careers and cross-cultural communication.",
    image: "/ForeignLanguages.jpg",
  },
];

export default function MajorPage() {
  return (
    <div>
      {/* Header Image with Overlay */}
      <div className="relative w-full">
        <Image
          src="/Library_i.png"
          alt="Holy Family College Library"
          width={1920}
          height={500}
          className="w-full h-auto max-h-[400px] object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-4">
          <p className="text-white text-center text-lg md:text-xl max-w-4xl leading-relaxed">
            Holy Family College has several colleges covering more than 60
            fields of study with a full range of Bachelor&apos;s,
            Master&apos;s and Doctoral degree programmes for students. For
            example, the College of Business and Management, the College of
            Education and Leadership, the College of Arts and Sciences, and the
            College of Nursing and Health Sciences, etc.
          </p>
        </div>
      </div>

      {/* Program Cards */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Our Programs
        </h1>
        <p className="text-muted-foreground text-center mb-10 text-lg">
          Discover the right program for your academic and career goals.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {programs.map((program) => (
            <div
              key={program.id}
              className="bg-white dark:bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              <div className="relative w-full h-[200px]">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h2 className="font-bold text-lg mb-2">{program.title}</h2>
                <p className="text-sm text-muted-foreground flex-1 line-clamp-5">
                  {program.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-muted/30 py-10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-muted-foreground leading-relaxed">
            Holy Family College also offers accelerated evening classes at the
            main campus in Manitowoc and at outreach locations in Wisconsin for
            students who are pursuing advanced degrees while working. Our
            college has a highly qualified and experienced administrative and
            teaching staff in a variety of professional fields, with more than
            40,000 alumni globally recognised for their leadership roles in
            business, healthcare organisations, corporations, educational
            institutions, entrepreneurial ventures, and non-profit
            organisations.
          </p>
        </div>
      </div>
    </div>
  );
}
