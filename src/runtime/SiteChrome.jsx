import { Fragment, useState } from "react";
import { Link } from "react-router-dom";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/course.html", label: "Courses" },
  { to: "/placement", label: "Our Placements" },
  { to: "/blogs", label: "Blog" },
  { to: "/contact-us", label: "Contact Us" },
];

const offlineCourses = [
  { to: "/digital_marketing.html", label: "Digital Marketing Course" },
  { to: "/ui_ux_design.html", label: "UI UX Design Course" },
  { to: "/data_science.html", label: "Data Science Course" },
  { to: "/video_editing.html", label: "Video Editing Course" },
  { to: "/python_full_stack.html", label: "Python Full Stack Course" },
  { to: "/python.html", label: "Python Programming Course" },
  { to: "/frontend_with_react.html", label: "Frontend Development With React & Angular Course" },
  { to: "/wordpress_development.html", label: "WordPress Development Course" },
  { to: "/django.html", label: "Python With Django Course" },
  { to: "/mern_stack.html", label: "MERN Stack Course" },
  { to: "/reactnative.html", label: "Mobile App Development Course" },
  { to: "/business_development_executive.html", label: "Business Development & Sales Training Course" },
  { to: "/dsa.html", label: "Data Structures & Algorithms Course" },
  { to: "/machine_learning.html", label: "Machine Learning Course" },
  { to: "/php.html", label: "PHP Core & Advanced Course" },
];

const courseCities = [
  { to: "/citys/courses_in_delhi.html", label: "Delhi" },
  { to: "/citys/courses_in_bhopal.html", label: "Bhopal" },
  { to: "/citys/courses_in_pune.html", label: "Pune" },
  { to: "/citys/courses_in_mumbai.html", label: "Mumbai" },
  { to: "/citys/courses_in_lucknow.html", label: "Lucknow" },
  { to: "/citys/courses_in_ahmedabad.html", label: "Ahmedabad" },
  { to: "/citys/courses_in_dewas.html", label: "Dewas" },
  { to: "/citys/courses_in_indore.html", label: "Indore" },
  { to: "/citys/courses_in_ujjain.html", label: "Ujjain" },
  { to: "/citys/courses_in_harda.html", label: "Harda" },
  { to: "/citys/courses_in_mhow.html", label: "Mhow" },
  { to: "/citys/courses_in_hoshangabad.html", label: "Hoshangabad" },
  { to: "/citys/courses_in_seoni_malwa.html", label: "Seoni Malwa" },
  { to: "/citys/courses_in_sehore.html", label: "Sehore" },
  { to: "/citys/courses_in_sagar.html", label: "Sagar" },
  { to: "/citys/courses_in_dhar.html", label: "Dhar" },
  { to: "/citys/courses_in_jabalpur.html", label: "Jabalpur" },
  { to: "/citys/courses_in_satna.html", label: "Satna" },
  { to: "/citys/courses_in_gwalior.html", label: "Gwalior" },
  { to: "/citys/courses_in_chennai.html", label: "Chennai" },
  { to: "/citys/courses_in_udaipur.html", label: "Udaipur" },
  { to: "/citys/courses_in_surat.html", label: "Surat" },
  { to: "/citys/courses_in_jaipur.html", label: "Jaipur" },
  { to: "/citys/courses_in_chandigarh.html", label: "Chandigarh" },
  { to: "/citys/courses_in_nagpur.html", label: "Nagpur" },
  { to: "/citys/courses_in_noida.html", label: "Noida" },
  { to: "/citys/courses_in_kanpur.html", label: "Kanpur" },
  { to: "/citys/courses_in_kota.html", label: "Kota" },
  { to: "/citys/courses_in_varanasi.html", label: "Varanasi" },
  { to: "/citys/courses_in_gurgaon.html", label: "Gurgaon" },
  { to: "/citys/courses_in_patna.html", label: "Patna" },
  { to: "/citys/courses_in_amritsar.html", label: "Amritsar" },
  { to: "/citys/courses_in_thane.html", label: "Thane" },
  { to: "/citys/courses_in_agra.html", label: "Agra" },
  { to: "/citys/courses_in_srinagar.html", label: "Srinagar" },
  { to: "/citys/courses_in_navi_mumbai.html", label: "Navi Mumbai" },
  { to: "/citys/courses_in_vadodara.html", label: "Vadodara" },
  { to: "/citys/courses_in_nashik.html", label: "Nashik" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header>
        <nav>
          <div className="nav-image">
            <Link to="/">
              <img src="/img/g2.png" alt="Code Of School" />
            </Link>
          </div>
          <div className="nav-pg">
            <ul className="nav-page">
              {navigation.map(({ to, label }) => (
                <li key={label}>
                  <Link to={to}>{label === "Courses" ? "Courses ▼" : label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="nav-but has-sitewide-login">
          
            <a href="tel:+919977723584" className="call-btn">Enroll Now</a>
              <Link to="/login" className="call-btn sitewide-login-button">Login</Link>
          </div>
          <button
            aria-label="Open navigation"
            className="hamburger-menu"
            onClick={() => setMobileOpen(true)}
            type="button"
          >
            ☰
          </button>
        </nav>
      </header>
      <div className={`mobile-nav-overlay${mobileOpen ? " active" : ""}`}>
        <button
          aria-label="Close navigation"
          className="close-btn"
          onClick={() => setMobileOpen(false)}
          type="button"
        >
          ×
        </button>
        <ul className="mobile-nav-page">
          {navigation.map(({ to, label }) => (
            <li key={label}>
              <Link onClick={() => setMobileOpen(false)} to={to}>{label}</Link>
            </li>
          ))}
        </ul>
        <div className="mobile-nav-button">
          <Link className="call-btn sitewide-login-button" onClick={() => setMobileOpen(false)} to="/login">
            Login
          </Link>
          <a className="call-btn" href="tel:+919977723584" onClick={() => setMobileOpen(false)}>
            Enroll Now
          </a>
          
        </div>
      </div>
    </>
  );
}

export function SiteFooter({ className = "" }) {
  return (
    <footer className={className}>
      <div className="footer-partone">
        <div className="footer-inforag">
          <div className="footer-image">
            <Link to="/">
              <img src="/img/g2.png" alt="Code Of School Logo" />
            </Link>
          </div>
          <div className="footer-dis">
            <p>
              Code of School by Inforag Technology empowers future tech innovators
              through practical training, real-world projects, and career-focused guidance.
            </p>
          </div>
          <div className="footer-log">
            <div className="logo-box"><img src="/img/course_img/cmmi-removebg-preview-3.png" alt="CMMI" /></div>
            <div className="logo-box"><img src="/img/course_img/iso-final-removebg-preview-1.png" alt="ISO" /></div>
            <div className="logo-box"><img src="/img/course_img/iso-removebg-preview-1.png" alt="ISO" /></div>
            <div className="logo-box"><img src="/img/course_img/msme-removebg-preview.png" alt="MSME" /></div>
          </div>
        </div>

        <div className="footer-quicklink">
          <ul>
            <h3 id="heading">Quick Links</h3>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about-us">About Us</Link></li>
            <li><Link to="/course">Courses</Link></li>
            <li><Link to="/placement">Our Placement</Link></li>
            <li><Link to="/blogs">Blog</Link></li>
            <li><Link to="/contact-us">Contact Us</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3 id="heading-three">Connect With Us</h3>
          <div className="footer-contact-loc">
            <div className="footer-contact-logo" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
              </svg>
            </div>
            <div className="footer-contact-location">
              <a href="https://maps.google.com/?q=Code+Of+School+Indore" target="_blank" rel="noreferrer">
                <b>Head Office (Indore):</b> Office No. 421, Shagun Tower, Vijay Nagar, Indore, MP
              </a>
            </div>
          </div>
          <div className="footer-contact-phoneno">
            <div className="footer-contact-logo" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                <path d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
              </svg>
            </div>
            <div className="contact-no">
              <ul className="phone-list">
                <li><a href="tel:+919977723584">+91 9977-723-584</a></li>
                <li><a href="tel:+919165234695">+91 9165-234-695</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-contact">
          <h3 id="heading-two">Get in Touch</h3>
          <div className="footer-contact-mail">
            <div className="footer-contact-logo" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v.217l-8 4.8-8-4.8zm0 1.383V12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V5.383l-7.486 4.492a1 1 0 0 1-1.028 0z" />
              </svg>
            </div>
            <div className="mail-add">
              <ul>
                <li><a href="mailto:thecodeofschool@gmail.com">thecodeofschool@gmail.com</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-contact-time">
            <div className="footer-contact-logo" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.5-12a.5.5 0 0 0-1 0v4.25c0 .166.083.321.222.416l3 2a.5.5 0 0 0 .555-.832L8.5 8.016z" />
              </svg>
            </div>
            <div className="contact-time">
              <ul>
                <li>Mon–Sat 10:00 AM – 8:00 PM</li>
                <li>Sunday Closed</li>
              </ul>
            </div>
          </div>
          <div className="footer-logo">
            <a aria-label="Instagram" href="https://www.instagram.com/codeofschool/" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.205-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
              </svg>
            </a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/company/code-of-school" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
              </svg>
            </a>
            <a aria-label="Facebook" href="https://www.facebook.com/codeofschool" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58-.001-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-offer">
        <div className="footer-courses">
          <div className="footer-left">
            <h4>Courses We Offer Offline</h4>
            <div className="footer-coures">
              {offlineCourses.map(({ to, label }, index) => (
                <Link key={to} to={to} style={{ textDecoration: "none" }}>
                  <p>{label}{index < offlineCourses.length - 1 ? " |" : ""}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="coures-location">
        <h4>JOIN OUR COURSES ONLINE, DESIGNED FOR YOUR CITY</h4>
        <p>
          {courseCities.map(({ to, label }, index) => (
            <Fragment key={to}>
              <Link to={to}>{label}</Link>
              {index < courseCities.length - 1 ? " | " : ""}
            </Fragment>
          ))}
        </p>
      </div>

      <div className="footer-parttwo">
        <h3>
          Copyright © 2025 Code of School
          {" "}All rights reserved
        </h3>
      </div>
    </footer>
  );
}
