import Link from "next/link";

export function AppFooter() {
  return (
    <footer>
      {/* Top Section */}
      <div className="bg-blue-900 py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-12">
            {/* Links */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">
                Resources
              </h3>
              <ul className="space-y-1.5">
                {[
                  { label: "Home", to: "/" },
                  { label: "Majors", to: "/major" },
                  { label: "Course Catalogs", to: "/course" },
                  { label: "About Us", to: "/aboutus" },
                  { label: "Inquery Degree", to: "/inquery" },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      href={link.to}
                      className="text-white/90 hover:text-white text-sm font-medium transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-5">
              <div>
                <label className="block font-bold text-white mb-1 text-sm">
                  Contact us via the email below
                </label>
                <a
                  href="mailto:communications@holyfamilycollege.org"
                  className="text-white/90 hover:text-white underline underline-offset-1 text-sm break-all transition-colors"
                >
                  communications@holyfamilycollege.org
                </a>
              </div>
              <div>
                <label className="block font-bold text-white mb-1 text-sm">
                  Our Location
                </label>
                <p className="text-white/90 underline underline-offset-1 text-sm">
                  2404 Silveridge Dr, Manitowoc, WI 54220
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 dark:border-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 dark:text-white text-xs md:text-sm">
            © {new Date().getFullYear()} Holy Family College.
          </p>
        </div>
      </div>
    </footer>
  );
}
