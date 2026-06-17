import Link from "next/link";
import Image from "next/image";

const links = [
  { label: "Home", to: "/" },
  { label: "Majors", to: "/major" },
  { label: "Course Catalogs", to: "/course" },
  { label: "About Us", to: "/aboutus" },
  { label: "Inquery Degree", to: "/inquery" },
];

export function AppHeader() {
  return (
    <header className="bg-background/75 backdrop-blur border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="flex items-center justify-between gap-3 h-20 max-w-7xl mx-auto px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/favicon.ico"
            alt="Holy Family College"
            width={32}
            height={32}
            className="w-8 h-8"
          />
          <span
            className="text-2xl md:text-3xl font-bold whitespace-nowrap"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Holy Family College
          </span>
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.to}
              href={link.to}
              className="text-base font-semibold px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile: simple links or hamburger — keeping it minimal for now */}
        <div className="md:hidden flex items-center gap-2">
          {links.map((link) => (
            <Link
              key={link.to}
              href={link.to}
              className="text-sm font-medium hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
