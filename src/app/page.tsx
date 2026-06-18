import Image from "next/image";

const sections = [
  {
    title: "Music Center",
    description:
      "The Music Center at Holyfamily College is a vibrant hub of artistic expression and musical education. Featuring state-of-the-art practice rooms, performance halls, and recording studios, it nurtures talent across various genres. With dedicated faculty and diverse programs, students explore composition, performance, and music technology. The center hosts regular concerts, workshops, and collaborations, fostering a dynamic community of musicians and music lovers.",
    align: "right",
    img: "/music_centre.png",
  },
  {
    title: "Library",
    description:
      "The Holyfamily College Library is a vibrant hub of knowledge and learning. With its extensive collection of books, digital resources, and quiet study spaces, it caters to diverse academic needs. The library offers modern technology, expert librarians, and collaborative areas, fostering an environment of intellectual growth and research excellence. It stands as a cornerstone of the college's commitment to academic success and lifelong learning.",
    align: "left",
    img: "/Library.png",
  },
  {
    title: "Campus Life",
    description:
      "Holy Family College offers a vibrant campus experience, blending academic excellence with a close-knit community. Students enjoy a range of activities, from clubs and sports to cultural events. The picturesque campus fosters personal growth and lifelong friendships. With modern facilities, cozy dorms, and a supportive atmosphere, students find a perfect balance between study and social life, creating unforgettable memories throughout their college journey.",
    align: "right",
    img: "/campuslife.png",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <div className="w-full">
        <Image
          src="/campus_placeholder.jpg"
          alt="Holy Family College"
          width={1920}
          height={600}
          className="w-full h-auto"
          priority
        />
      </div>

      {/* Stats Bar — auto height, stacks on mobile */}
      <div className="flex flex-col md:flex-row justify-around items-center w-full px-5 py-6 md:py-0 md:h-[200px] bg-[rgb(20,50,150)]">
        {[
          { number: "1885", label: "Establishment" },
          { number: "100+", label: "Academic programmes" },
          { number: "300+", label: "Teachers" },
          { number: "4000+", label: "Global Students" },
        ].map((stat) => (
          <div key={stat.label} className="text-center px-5 py-4 md:py-0 text-white">
            <p className="text-4xl md:text-5xl font-bold mb-1.5 md:mb-2.5">{stat.number}</p>
            <p className="text-sm md:text-base opacity-80">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Campus Images — stack on mobile */}
      <div className="flex flex-col sm:flex-row flex-wrap justify-center mx-2 mt-5">
        {["/campus1.png", "/campus2.png", "/campus3.png"].map((src) => (
          <div key={src} className="w-full sm:w-1/3 px-2 mb-4">
            <Image
              src={src}
              alt="Holy Family College Campus"
              width={640}
              height={380}
              className="w-full h-auto rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            />
          </div>
        ))}
      </div>

      {/* Feature Sections */}
      {sections.map((section, index) => (
        <section key={index} className="py-8 sm:py-12">
          <div className="max-w-6xl mx-auto px-4">
            <div
              className={`flex flex-col ${
                section.align === "left"
                  ? "md:flex-row"
                  : "md:flex-row-reverse"
              } items-center gap-6 md:gap-8`}
            >
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="w-full max-w-[600px] rounded-[10px] p-3 md:p-5 text-center">
                  <Image
                    src={section.img}
                    alt={section.title}
                    width={600}
                    height={400}
                    className="w-full h-auto mb-3 md:mb-5 rounded-[10px]"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">{section.title}</h2>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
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
