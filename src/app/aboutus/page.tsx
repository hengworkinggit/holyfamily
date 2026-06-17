import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutUsPage() {
  return (
    <div className="about-us-container">
      {/* Header Image */}
      <div className="relative w-full">
        <Image
          src="/history.jpg"
          alt="Holy Family College History"
          width={1920}
          height={600}
          className="w-full h-auto max-h-[400px] object-cover"
          priority
        />
      </div>

      {/* History Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="md:w-2/3">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">Our History</h1>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Holy Family College traces its history to 1885 when the
                Franciscan Sisters of Christian Charity established Holy Family
                Academy and Normal School to prepare young women who entered the
                religious community for teaching. They founded Holy Family
                College in 1935. The college began admitting lay women in 1957
                and became coeducational in 1969.
              </p>
              <p>
                The college was located in a wing of Holy Family Convent for 25
                years. In the late 1950s, a capital campaign was launched to
                build a new college building on 36 acres adjacent to Holy Family
                Convent. The new Holy Family College building opened in 1960. In
                1972 the college became separately incorporated from the
                Franciscan order, and was renamed Silver Lake College of the
                Holy Family.
              </p>
              <p>
                During the late 1970s and early 1980s, Silver Lake College of
                the Holy Family expanded programs to nontraditional students.
                Beginning in the mid-1980s, the college also offered
                degree-completion programs and professional development
                coursework.
              </p>
              <p>
                George F. Arnold was appointed the college&apos;s first lay
                president and served from 2004 to 2013.
              </p>
              <p>
                Clare Hall was renovated to offer on-campus student housing in
                2014, marking a new chapter in the college&apos;s commitment to
                providing a complete residential educational experience.
              </p>
            </div>
          </div>
          <div className="md:w-1/3 shrink-0">
            <Image
              src="/campus_placeholder.jpg"
              alt="Holy Family College Campus"
              width={400}
              height={500}
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="bg-muted/30 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-4">Our Location</h2>
              <p className="text-muted-foreground leading-relaxed">
                Holy Family College is located at 2406 S Alverno Rd, Manitowoc,
                Wisconsin, on the beautiful shores of Lake Michigan. Our serene
                36-acre campus provides an ideal setting for academic pursuits
                and personal reflection.
              </p>
            </div>
            <div className="md:w-1/2">
              <Image
                src="/location.png"
                alt="Holy Family College Location"
                width={500}
                height={350}
                className="w-full h-auto rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
