import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Majors",
};

const programs = [
  { id: 1, title: "EDUCATION", image: "/Education.png" },
  { id: 2, title: "NURSING", image: "/Nursing.jpg" },
  { id: 3, title: "BUSINESS", image: "/Business.png" },
  { id: 4, title: "PSYCHOLOGY", image: "/Psychology.png" },
  { id: 5, title: "COMMUNICATION", image: "/Communication.png" },
  { id: 6, title: "ENGINEERING", image: "/Engineer.png" },
  { id: 7, title: "ECONOMICS", image: "/Economics.png" },
  { id: 8, title: "ART", image: "/Art.png" },
  { id: 9, title: "LAW", image: "/Law.jpg" },
  { id: 10, title: "HUMANITIES", image: "/Humanities.jpg" },
  { id: 11, title: "INTERNATIONAL RELATIONS", image: "/InternationalRelations.jpg" },
  { id: 12, title: "FOREIGN LANGUAGES", image: "/ForeignLanguages.jpg" },
];

export default function MajorPage() {
  return (
    <div>
      {/* Header Image */}
      <div className="w-full">
        <Image
          src="/Library_i.png"
          alt="Holy Family College Library"
          width={1920}
          height={500}
          className="w-full h-auto"
          priority
        />
      </div>

      {/* Description Block */}
      <div className="college-description">
        <p>
          Holy Family College has several colleges covering more than 60
          fields of study with a full range of Bachelor&apos;s,
          Master&apos;s and Doctoral degree programmes for students. For
          example, the College of Business and Management, the College of
          Education and Leadership, the College of Arts and Sciences, and the
          College of Nursing and Health Sciences, etc.
        </p>
      </div>

      {/* Program Cards Grid */}
      <div className="program-grid">
        {programs.map((program) => (
          <div key={program.id} className="program-card">
            <div className="program-image-container">
              <Image
                src={program.image}
                alt={program.title}
                width={300}
                height={450}
                className="program-image"
              />
            </div>
            <div className="program-content">
              <h2 className="program-title">{program.title}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* College Info Footer */}
      <div className="college-info">
        <p>
          Holy Family College also accelerated evening classes are offered at the
          main campus in Manitowoc and at outreach locations in Wisconsin for
          students who are pursuing advanced degrees while working. Our college
          has a highly qualified and experienced administrative and teaching
          staff in a variety of professional fields, with more than 40,000 alumni
          globally recognised for their leadership roles in business, healthcare
          organisations, corporations, educational institutions, entrepreneurial
          ventures, and non-profit organisations.
        </p>
      </div>
    </div>
  );
}
