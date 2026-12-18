import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { categories, coursesByCategory } from "@/courses.js";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about-us.html" },
  { label: "Our Placements", to: "/placement.html" },
    { label: "Blog", to: "/blog" },
  { label: "Contact Us", to: "/contact-us.html" },
];

const PHONE = "tel:+919977723584";

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
    <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
  </svg>
);

function EnrollButton({ className = "" }) {
  return (
    <a
      href={PHONE}
      className={`tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-[#F57627] tw-px-5 tw-py-3 tw-text-base tw-text-white tw-no-underline tw-transition-colors hover:tw-bg-gradient-to-b hover:tw-from-[#d3e7e8] hover:tw-via-[#d8d8e8] hover:tw-to-[#e3d8d8] hover:tw-text-black ${className}`}
    >
      <PhoneIcon />
      Enroll Now
    </a>
  );
}

export default function Header() {
  const location = useLocation();

  // Desktop dropdown
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);

  // Mobile menu
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobileCategory, setMobileCategory] = useState(null);

  // Close everything on route change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
    setMobileCoursesOpen(false);
    setMobileCategory(null);
  }, [location.pathname]);

  // Close desktop dropdown on outside click / Escape
  useEffect(() => {
    if (!dropdownOpen) return;
    const onClick = (e) => {
      if (dropdownRef.current?.contains(e.target) || triggerRef.current?.contains(e.target)) return;
      setDropdownOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setDropdownOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdownOpen]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const linkClass = "tw-whitespace-nowrap tw-text-[15px] tw-text-white tw-no-underline tw-transition-colors hover:tw-text-blue-500 lg:tw-text-[17px]";

  return (
    <>
      <header className="tw-fixed tw-left-0 tw-top-0 tw-z-[1000] tw-flex tw-h-[60px] tw-w-full tw-items-center tw-bg-black tw-px-3 sm:tw-h-[70px] md:tw-h-20 md:tw-px-4 lg:tw-h-[100px] lg:tw-px-12">
        <nav className="tw-flex tw-w-full tw-items-center tw-justify-between">
          {/* Logo */}
          <Link to="/" className="tw-flex tw-shrink-0 tw-items-center">
            <img
              src="/img/g2.png"
              alt="Code Of School"
              width="220"
              height="70"
              className="tw-h-10 tw-w-[130px] tw-object-contain tw-object-left sm:tw-h-[45px] sm:tw-w-[150px] md:tw-h-[50px] md:tw-w-[180px] lg:tw-h-[70px] lg:tw-w-[220px]"
            />
          </Link>

          {/* Desktop links */}
          <ul className="tw-m-0 tw-hidden tw-w-1/2 tw-list-none tw-items-center tw-justify-evenly tw-p-0 md:tw-flex md:tw-w-[55%] lg:tw-w-1/2">
            <li><Link to="/" className={linkClass}>Home</Link></li>
            <li><Link to="/about-us.html" className={linkClass}>About Us</Link></li>
            <li>
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={dropdownOpen}
                aria-controls="courses-dropdown"
                onClick={() => setDropdownOpen((v) => !v)}
                className={`${linkClass} tw-cursor-pointer tw-border-0 tw-bg-transparent tw-p-0 ${dropdownOpen ? "tw-text-blue-500" : ""}`}
              >
                Courses ▼
              </button>
            </li>
            <li><Link to="/placement.html" className={linkClass}>Our Placements</Link></li>
            <li><Link to="/contact-us.html" className={linkClass}>Contact Us</Link></li>
          </ul>

          {/* Desktop CTA */}
          <div className="tw-hidden tw-shrink-0 tw-items-center tw-justify-end tw-gap-2 md:tw-flex">
            <Link
              to="/login"
              className="tw-inline-flex tw-items-center tw-justify-center tw-rounded-full tw-border tw-border-[#F57627] tw-bg-[#F57627] tw-px-4 tw-py-2.5 tw-text-sm tw-text-white tw-no-underline tw-transition-colors hover:tw-border-white hover:tw-bg-white/10 lg:tw-px-5 lg:tw-py-3.5 lg:tw-text-[17px]"
            >
              Login
            </Link>
            <EnrollButton className="!tw-px-4 !tw-py-2.5 !tw-text-sm lg:!tw-px-5 lg:!tw-py-3.5 lg:!tw-text-[17px]" />
          </div>

          {/* Hamburger */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="tw-ml-5 tw-mr-2 tw-cursor-pointer tw-border-0 tw-bg-transparent tw-text-3xl tw-leading-none tw-text-white md:tw-hidden"
          >
            ☰
          </button>
        </nav>
      </header>

      {/* Spacer so page content doesn't hide under the fixed header */}
      {/* <div aria-hidden="true" className="tw-h-[1px] sm:tw-h-[70px] md:tw-h-20 lg:tw-h-[100px]" /> */}

      {/* Desktop courses dropdown */}
      {dropdownOpen && (
        <div
          id="courses-dropdown"
          ref={dropdownRef}
          className="tw-fixed tw-left-[35%] tw-top-20 tw-z-[999] tw-hidden tw-w-[60%] tw-overflow-hidden tw-rounded-b-[10px] tw-border tw-border-white/60 tw-shadow-[0_8px_16px_rgba(0,0,0,0.2)] md:tw-flex lg:tw-left-[500px] lg:tw-top-[100px] lg:tw-w-1/2"
        >
          <ul className="tw-m-0 tw-w-[30%] tw-list-none tw-border-r tw-border-gray-300 tw-bg-black tw-py-2.5 tw-text-white">
            {categories.map((cat) => (
              <li
                key={cat.key}
                onMouseEnter={() => setActiveCategory(cat.key)}
                onClick={() => setActiveCategory(cat.key)}
                className={`tw-cursor-pointer tw-whitespace-nowrap tw-px-5 tw-py-2.5 tw-transition-colors ${
                  activeCategory === cat.key ? "tw-bg-white/20" : "hover:tw-bg-white/20"
                }`}
              >
                {cat.label}
              </li>
            ))}
          </ul>

          <ul className="tw-m-0 tw-flex tw-w-[70%] tw-list-none tw-flex-wrap tw-content-start tw-gap-2.5 tw-bg-black tw-p-4">
            {coursesByCategory[activeCategory].map((course) => (
              <li key={course.to + course.name} className="tw-w-[calc(50%-5px)]">
                <Link
                  to={course.to}
                  className="tw-flex tw-h-10 tw-items-center tw-rounded-[5px] tw-border tw-border-white/20 tw-bg-white/20 tw-px-2.5 tw-text-white tw-no-underline tw-transition-colors hover:tw-border-white/50 hover:tw-bg-white/40 hover:tw-shadow-[4px_4px_10px_rgba(255,255,255,0.2)]"
                >
                  {course.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Mobile overlay */}
      <div
        onClick={(e) => e.target === e.currentTarget && setMobileOpen(false)}
        className={`tw-fixed tw-inset-0 tw-z-[9999] tw-flex tw-h-screen tw-w-full tw-flex-col tw-items-center tw-overflow-y-auto tw-bg-black/90 tw-pt-12 tw-transition-all tw-duration-300 md:tw-hidden ${
          mobileOpen ? "tw-visible tw-translate-x-0 tw-opacity-100" : "tw-invisible tw-translate-x-full tw-opacity-0"
        }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
          className="tw-absolute tw-right-4 tw-top-3 tw-cursor-pointer tw-border-0 tw-bg-transparent tw-text-4xl tw-leading-none tw-text-white"
        >
          ×
        </button>

        <ul className="tw-mb-5 tw-mt-6 tw-flex tw-w-4/5 tw-list-none tw-flex-col tw-items-center tw-p-0">
          {NAV_LINKS.slice(0, 2).map((l) => (
            <li key={l.to} className="tw-my-2 tw-w-full tw-text-center">
              <Link to={l.to} className="tw-block tw-px-4 tw-py-2 tw-text-xl tw-text-white tw-no-underline hover:tw-text-blue-500">{l.label}</Link>
            </li>
          ))}

          <li className="tw-my-2 tw-w-full tw-text-center">
            <button
              type="button"
              aria-expanded={mobileCoursesOpen}
              onClick={() => {
                setMobileCoursesOpen((v) => !v);
                setMobileCategory(null);
              }}
              className="tw-block tw-w-full tw-cursor-pointer tw-border-0 tw-bg-transparent tw-px-4 tw-py-2 tw-text-xl tw-text-white hover:tw-text-blue-500"
            >
              Courses ▼
            </button>

            {mobileCoursesOpen && (
              <div className="tw-mt-2 tw-max-h-[70vh] tw-overflow-y-auto tw-rounded tw-bg-black">
                {mobileCategory === null ? (
                  <ul className="tw-m-0 tw-list-none tw-p-0">
                    {categories.map((cat) => (
                      <li key={cat.key}>
                        <button
                          type="button"
                          onClick={() => setMobileCategory(cat.key)}
                          className="tw-block tw-w-full tw-cursor-pointer tw-border-0 tw-bg-transparent tw-px-4 tw-py-2 tw-text-lg tw-text-gray-300 hover:tw-text-sky-400"
                        >
                          {cat.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setMobileCategory(null)}
                      className="tw-mb-2 tw-cursor-pointer tw-rounded-lg tw-border-0 tw-bg-transparent tw-px-3.5 tw-py-2 tw-text-base tw-text-white hover:tw-bg-[#87a6c7] hover:tw-text-[#2a2929]"
                    >
                      ← Back to Categories
                    </button>
                    <ul className="tw-m-0 tw-list-none tw-p-0">
                      {coursesByCategory[mobileCategory].map((course) => (
                        <li key={course.to + course.name}>
                          <Link to={course.to} className="tw-block tw-px-4 tw-py-2 tw-text-lg tw-text-gray-300 tw-no-underline hover:tw-text-sky-400">
                            {course.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            )}
          </li>

          {NAV_LINKS.slice(2).map((l) => (
            <li key={l.to} className="tw-my-2 tw-w-full tw-text-center">
              <Link to={l.to} className="tw-block tw-px-4 tw-py-2 tw-text-xl tw-text-white tw-no-underline hover:tw-text-blue-500">{l.label}</Link>
            </li>
          ))}
        </ul>

        <div className="tw-flex tw-flex-col tw-items-center tw-gap-3">
          <Link
            to="/login"
            className="tw-inline-flex tw-items-center tw-justify-center tw-rounded-full tw-border tw-border-[#F57627] tw-bg-[#F57627] tw-px-5 tw-py-3 tw-text-base tw-text-white tw-no-underline hover:tw-border-white hover:tw-bg-white/10"
          >
            Login
          </Link>
          <EnrollButton />
        </div>
      </div>
    </>
  );
}