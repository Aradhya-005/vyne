import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/logo.svg";

const NAV_LINKS = [
  { label: "Features", href: "#" },
  { label: "How it works", href: "#how-it-works" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const path = location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pages that have NO navbar at all
  const noNavbar = ["/login", "/signup"].includes(path);
  if (noNavbar) return null;

  return (
    <nav
      className={`fixed top-0 py-2 px-20 left-0 right-0 z-50 bg-[#6B3FA0] transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 shadow-[0_1px_0_rgba(255,255,255,0.04)]"
          : "border-b border-transparent"
      }`}
    >
      <div className="h-14 flex items-center justify-between">
        <Link to="/">
          <img src={Logo} alt="Vyne" className="w-20 h-20" />
        </Link>

        <ul className="hidden md:flex items-center gap-9 list-none m-0 p-0 font-geist">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="relative text-[18px] font-normal text-white/50 hover:text-white transition-colors duration-200 group"
              >
                {label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#C5F135] transition-all duration-200 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <Link
            to="/login"
            className="hidden md:block text-[18px] font-normal text-white/40 hover:text-white/80 transition-colors duration-200 whitespace-nowrap"
          >
            Sign In
          </Link>
          {/* <Link
            to="/signup"
            className="text-[18px] font-medium font-geist text-[#C5F135] border border-[#C5F135] rounded-full px-5 py-1.5 hover:bg-[#C5F135] hover:text-black transition-all duration-200 whitespace-nowrap"
          >
            Get started
          </Link> */}
        </div>
      </div>
    </nav>
  );
}
