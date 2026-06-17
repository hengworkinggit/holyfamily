import Image from "next/image";

const sections = [
  {
    title: "Music Center",
    description:
      "The Music Center at Holy Family College is a vibrant hub of artistic expression and musical education. Featuring state-of-the-art practice rooms, performance halls, and recording studios, it nurtures talent across various genres. With dedicated faculty and diverse programs, students explore composition, performance, and music technology. The center hosts regular concerts, workshops, and collaborations, fostering a dynamic community of musicians and music lovers.",
    img: "/music_centre.png",
    align: "right",
  },
  {
    title: "Library",
    description:
      "The Holy Family College Library is a vibrant hub of knowledge and learning. With its extensive collection of books, digital resources, and quiet study spaces, it caters to diverse academic needs. The library offers modern technology, expert librarians, and collaborative areas, fostering an environment of intellectual growth and research excellence. It stands as a cornerstone of the college's commitment to academic success and lifelong learning.",
    img: "/Library.png",
    align: "left",
  },
  {
    title: "Campus Life",
    description:
      "Holy Family College offers a vibrant campus experience, blending academic excellence with a close-knit community. Students enjoy modern residence halls, diverse dining options, and numerous student organizations. From athletics to the arts, there are endless opportunities for personal growth, leadership development, and making lifelong friendships in a supportive, faith-filled environment.",
    img: "/campuslife.png",
    align: "right",
  },
  {
    title: "Dining",
    description:
      "Our dining services provide a variety of nutritious and delicious meal options to suit every palate. From the main dining hall to cozy cafes across campus, students enjoy fresh, locally sourced ingredients and diverse cuisines. Meal plans are designed to be flexible and accommodating to various dietary needs and preferences.",
    img: "/dining.png",
    align: "left",
  },
  {
    title: "Student Dormitories",
    description:
      "Our residence halls offer a comfortable and supportive living environment that feels like home. With modern amenities, study lounges, and community spaces, students build lasting friendships and create memories that extend well beyond the classroom. Each hall is staffed with dedicated resident advisors who foster a safe and inclusive community.",
    img: "/student_dormitories.png",
    align: "right",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative w-full">
        <div className="flex flex-col sm:flex-row justify-center px-2 py-4 gap-2">
          <div className="w-full sm:w-1/3 px-2 mb-4">
            <Image
              src="/campus1.png"
              alt="Holy Family College Campus"
              width={640}
              height={380}
              className="w-full h-auto rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            />
          </div>
          <div className="w-full sm:w-1/3 px-2 mb-4">
            <Image
              src="/campus2.png"
              alt="Holy Family College Campus"
              width={640}
              height={380}
              className="w-full h-auto rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            />
          </div>
          <div className="w-full sm:w-1/3 px-2 mb-4">
            <Image
              src="/campus3.png"
              alt="Holy Family College Campus"
              width={640}
              height={380}
              className="w-full h-auto rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="w-full bg-[rgb(20,50,150)] py-5">
        <div className="flex justify-around items-center max-w-[1900px] mx-auto px-5 flex-col md:flex-row">
          {[
            { number: "1,200+", label: "Students" },
            { number: "85+", label: "Faculty" },
            { number: "30+", label: "Majors" },
            { number: "1935", label: "Founded" },
          ].map((stat) => (
            <div key={stat.label} className="text-center py-5 md:py-0 text-white">
              <p className="text-5xl font-bold mb-2.5">{stat.number}</p>
              <p className="text-base opacity-80">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Sections */}
      {sections.map((section, index) => (
        <section key={index} className="py-8 sm:py-12">
          <div className="max-w-6xl mx-auto px-4">
            <div
              className={`flex flex-col ${
                section.align === "left"
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              } items-center gap-8`}
            >
              <div className="md:w-1/2">
                <Image
                  src={section.img}
                  alt={section.title}
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <div className="md:w-1/2">
                <h2 className="text-3xl font-bold mb-4">{section.title}</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {section.description}
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
