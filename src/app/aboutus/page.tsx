import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutUsPage() {
  return (
    <div className="about-us-container">
      <div className="content-section">
        {/* Text Block */}
        <div className="text-block">
          <h1>Our History</h1>
          <p>
            Holy Family College traces its history to 1885 when the Franciscan
            Sisters of Christian Charity established Holy Family Academy and
            Normal School to prepare young women who entered the religious
            community for teaching. They founded Holy Family College in 1935.
            The college began admitting lay women in 1957 and became
            coeducational in 1969.
            <br /><br />
            The college was located in a wing of Holy Family Convent for 25
            years. In the late 1950s, a capital campaign was launched to build
            a new college building on 36 acres adjacent to Holy Family Convent.
            The new Holy Family College building opened in 1960. In 1972 the
            college became separately incorporated from the Franciscan order,
            and was renamed Silver Lake College of the Holy Family.
            <br /><br />
            During the late 1970s and early 1980s, Silver Lake College of the
            Holy Family expanded programs to nontraditional students. Beginning
            in the mid-1980s, the college also offered degree-completion
            programs and professional development coursework.
            <br /><br />
            George F. Arnold was appointed the college&apos;s first lay
            president and served from 2004 to 2013.
            <br /><br />
            Clare Hall was renovated to offer on-campus student housing in
            2009.
            <br /><br />
            Dr. Robert B. Callahan became Holy Family College&apos;s 11th
            president in 2018.
            <br /><br />
            In September 2019, Silver Lake College announced that it would be
            renamed Holy Family College, and established different branches, in
            a return to its Franciscan roots.
          </p>
        </div>

        {/* Image Divider - full width banner */}
        <div className="image-divider">
          <Image
            src="/history.jpg"
            alt="Historical photo of Holy Family College"
            width={1920}
            height={300}
            className="image-divider-img"
          />
        </div>
      </div>
    </div>
  );
}
